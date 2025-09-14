import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

// Test version of QR scanner
export default function QRScannerTestScreen() {
  const router = useRouter();
  const [scanned, setScanned] = useState(false);

  const handleBarcodeScanned = () => {
    if (scanned) return;
    
    setScanned(true);
    console.log('QR Code test scanned (placeholder)');
    
    Alert.alert(
      'QR Code Test',
      'Test mode: QR Code functionality is ready for testing!',
      [
        {
          text: 'Test Again',
          onPress: () => setScanned(false),
        },
        {
          text: 'Done',
          onPress: () => router.back(),
        },
      ]
    );
  };

  const handleGoBack = () => {
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>QR Scanner Test</Text>
        <View style={styles.placeholder} />
      </View>
      
      <View style={styles.scannerContainer}>
        <View style={styles.placeholderScanner}>
          <Text style={styles.centerText}>
            QR Scanner Test Mode
          </Text>
          <Text style={styles.subText}>
            Test the QR scanner functionality
          </Text>
          <TouchableOpacity 
            style={styles.testButton} 
            onPress={handleBarcodeScanned}
          >
            <Text style={styles.testButtonText}>Test Scanner</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#800000',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 60,
  },
  scannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  placeholderScanner: {
    alignItems: 'center',
    padding: 40,
  },
  centerText: {
    fontSize: 24,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
    fontWeight: 'bold',
  },
  subText: {
    fontSize: 16,
    color: '#CCCCCC',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  testButton: {
    backgroundColor: '#800000',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
  },
  testButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
