import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import QRCode from 'react-native-qrcode-svg';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SvgXml } from 'react-native-svg';

interface UserData {
  id: number;
  firstname: string;
  email: string;
}

const URL = "http://172.16.61.39/user-data/fetch.php";

// QR Code icon
const qrCodeIconSvg = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.333313 10.3333H10.3333V0.333252H0.333313V10.3333ZM3.66665 3.66659H6.99998V6.99992H3.66665V3.66659ZM0.333313 23.6666H10.3333V13.6666H0.333313V23.6666ZM3.66665 16.9999H6.99998V20.3333H3.66665V16.9999ZM23.6666 0.333252H13.6666V10.3333H23.6666V0.333252ZM20.3333 6.99992H17V3.66659H20.3333V6.99992ZM13.6833 13.6666H17.0166V16.9999H13.6833V13.6666ZM17.0166 16.9999H20.35V20.3333H17.0166V16.9999ZM20.35 20.3333H23.6833V23.6666H20.35V20.3333ZM20.35 13.6666H23.6833V16.9999H20.35V13.6666Z" fill="currentColor"/>
</svg>`;

const QRGeneratorScreen: React.FC = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  const fetchUserData = async (showRefreshIndicator = false) => {
    if (showRefreshIndicator) setRefreshing(true);
    
    try {
      const response = await fetch(URL, {
        method: 'GET', 
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch user data');
      }

      const data = await response.json();
      console.log("Fetched user data =>", data);
      
      if (data.success && data.data) {
        setUserData(data.data); 
      } else {
        Alert.alert("Error", data.message || "No user found");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      Alert.alert("Error", error instanceof Error ? error.message : "Unknown error");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  const handleRefresh = () => {
    fetchUserData(true);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#8B0000" />
          <ThemedText type="body" color="secondary" style={styles.loadingText}>
            Loading user data...
          </ThemedText>
        </ThemedView>
      </SafeAreaView>
    );
  }

  if (!userData) {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <ThemedView style={styles.header}>
            <ThemedText type="display" color="primary" style={styles.title}>
              QR Generator
            </ThemedText>
            <ThemedText type="body" color="secondary" style={styles.subtitle}>
              Generate QR codes from database users
            </ThemedText>
          </ThemedView>

          <Card variant="elevated" padding="lg" style={styles.errorCard}>
            <View style={styles.errorContent}>
              <ThemedText type="title" style={styles.errorIcon}>
                ⚠️
              </ThemedText>
              <ThemedText type="heading" style={styles.errorTitle}>
                No User Data Found
              </ThemedText>
              <ThemedText type="body" color="secondary" style={styles.errorMessage}>
                Unable to fetch user data from the database. Please check your connection and try again.
              </ThemedText>
              <Button
                title="Retry"
                variant="primary"
                onPress={handleRefresh}
                loading={refreshing}
                style={styles.retryButton}
              />
            </View>
          </Card>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const jsonString = JSON.stringify(userData);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <ThemedView style={styles.header}>
          <View style={styles.headerContent}>
            <SvgXml 
              xml={qrCodeIconSvg}
              width={32}
              height={32}
              style={styles.headerIcon}
            />
            <View style={styles.titleContainer}>
              <ThemedText type="display" color="primary" style={styles.title}>
                QR Generator
              </ThemedText>
              <ThemedText type="body" color="secondary" style={styles.subtitle}>
                Generate QR codes from database users
              </ThemedText>
            </View>
          </View>
        </ThemedView>

        {/* User Info Card */}
        <Card variant="elevated" padding="lg" style={styles.userCard}>
          <View style={styles.userHeader}>
            <ThemedText type="heading" style={styles.userTitle}>
              User Information
            </ThemedText>
            <Badge text={`ID: ${userData.id}`} variant="outline" size="sm" />
          </View>
          
          <View style={styles.userInfo}>
            <View style={styles.userField}>
              <ThemedText type="caption" color="secondary" style={styles.fieldLabel}>
                Name
              </ThemedText>
              <ThemedText type="subtitle" style={styles.fieldValue}>
                {userData.firstname}
              </ThemedText>
            </View>
            
            <View style={styles.userField}>
              <ThemedText type="caption" color="secondary" style={styles.fieldLabel}>
                Email
              </ThemedText>
              <ThemedText type="body" style={styles.fieldValue}>
                {userData.email}
              </ThemedText>
            </View>
          </View>
        </Card>

        {/* QR Code Card */}
        <Card variant="elevated" padding="lg" style={styles.qrCard}>
          <ThemedText type="heading" style={styles.qrTitle}>
            Generated QR Code
          </ThemedText>
          <ThemedText type="caption" color="secondary" style={styles.qrSubtitle}>
            Scan this code to access user information
          </ThemedText>
          
          <View style={styles.qrContainer}>
            <View style={styles.qrWrapper}>
              <QRCode
                value={jsonString}
                size={280}
                backgroundColor="white"
                color="black"
                logoSize={40}
                logoMargin={8}
                logoBorderRadius={20}
              />
            </View>
          </View>
          
          <View style={styles.qrInfo}>
            <ThemedText type="caption" color="muted" style={styles.qrInfoText}>
              Contains: {jsonString.length} characters
            </ThemedText>
          </View>
        </Card>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Button
            title="Scan QR Code"
            variant="primary"
            size="lg"
            fullWidth
            onPress={() => router.push("/qrscanner/qrscanner")}
            style={styles.primaryAction}
          />
          
          <View style={styles.secondaryActions}>
            <Button
              title="Refresh Data"
              variant="outline"
              size="md"
              onPress={handleRefresh}
              loading={refreshing}
              style={styles.secondaryAction}
            />
            <Button
              title="Back to Home"
              variant="ghost"
              size="md"
              onPress={() => router.push("/")}
              style={styles.secondaryAction}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
    paddingBottom: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    marginTop: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    paddingVertical: 16,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 12,
  },
  titleContainer: {
    alignItems: 'flex-start',
  },
  title: {
    marginBottom: 4,
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 22,
  },
  errorCard: {
    marginBottom: 24,
  },
  errorContent: {
    alignItems: 'center',
    textAlign: 'center',
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorTitle: {
    marginBottom: 8,
    textAlign: 'center',
  },
  errorMessage: {
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },
  retryButton: {
    marginTop: 8,
  },
  userCard: {
    marginBottom: 24,
  },
  userHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  userTitle: {
    flex: 1,
  },
  userInfo: {
    gap: 16,
  },
  userField: {
    gap: 4,
  },
  fieldLabel: {
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  fieldValue: {
    fontSize: 16,
  },
  qrCard: {
    marginBottom: 24,
    alignItems: 'center',
  },
  qrTitle: {
    marginBottom: 4,
    textAlign: 'center',
  },
  qrSubtitle: {
    marginBottom: 24,
    textAlign: 'center',
  },
  qrContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  qrWrapper: {
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  qrInfo: {
    alignItems: 'center',
  },
  qrInfoText: {
    fontSize: 12,
    fontFamily: 'monospace',
  },
  actionButtons: {
    gap: 16,
  },
  primaryAction: {
    marginBottom: 8,
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryAction: {
    flex: 1,
  },
});

export default QRGeneratorScreen;
