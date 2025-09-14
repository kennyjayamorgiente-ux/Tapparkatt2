import { MaterialIcons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Alert, Animated, Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const API_URL = "http://172.16.61.39/user-data/insert.php";

type ScanResult = {
  data: string;
  type: string;
};

export default function QRScanner() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [isProcessing, setIsProcessing] = useState(false);
  const [cooldown, setCooldown] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const lastScanned = useRef<string | null>(null);
  const processingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cooldownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scanLineAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (permission && !permission.granted) {
      requestPermission();
    }

    // Start the scanning animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanLineAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(scanLineAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    return () => {
      if (processingTimeout.current) {
        clearTimeout(processingTimeout.current);
      }
      if (cooldownTimeout.current) {
        clearTimeout(cooldownTimeout.current);
      }
    };
  }, []);

  const handleBarcodeScanned = async (scanResult: ScanResult) => {
    if (!isScanning || cooldown || isProcessing || scanResult.data === lastScanned.current) return;

    lastScanned.current = scanResult.data;
    setIsProcessing(true);

    try {
      const parsed = JSON.parse(scanResult.data);
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(parsed),
      });

      if (!response.ok) throw new Error(`Server error: ${response.status}`);

      const result = await response.json();
      if (result.success) {
        Alert.alert("Success", "User inserted successfully!", [
          { text: "OK", onPress: () => {
            setIsScanning(false);
            setCooldown(true);
            cooldownTimeout.current = setTimeout(() => {
              setCooldown(false);
              lastScanned.current = null;
            }, 3000);
            router.push("/");
          }},
        ]);
      } else {
        throw new Error(result.message || "Insert failed");
      }
    } catch (err: any) {
      Alert.alert("Error", err.message, [
        { text: "Try Again", onPress: () => {
          lastScanned.current = null;
          setIsProcessing(false);
        }},
      ]);
    }

    processingTimeout.current = setTimeout(() => setIsProcessing(false), 1000);
  };

  const handleScanButton = () => {
    setIsScanning(true);
    lastScanned.current = null; // Reset to allow scanning the same code again
  };

  if (!permission) {
    return <View style={styles.container}><Text>Requesting camera permission...</Text></View>;
  }
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ color: '#fff', textAlign: 'center', margin: 20 }}>
          Camera permission is required to scan QR codes
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={[StyleSheet.absoluteFillObject, { height: Dimensions.get('window').height }]}
        facing="back"
        onBarcodeScanned={handleBarcodeScanned}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
      />

      <View style={styles.overlay}>
        <View style={styles.unfocusedContainer}/>
        <View style={styles.middleContainer}>
          <View style={styles.unfocusedContainer}/>
          <View style={styles.focusedContainer}>
            <View style={styles.scannerFrame}>
              <View style={styles.cornerTL} />
              <View style={styles.cornerTR} />
              <View style={styles.cornerBL} />
              <View style={styles.cornerBR} />
              <Animated.View
                style={[
                  styles.scanLine,
                  {
                    transform: [{
                      translateY: scanLineAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, FRAME_SIZE - 2]
                      })
                    }]
                  }
                ]}
              />
            </View>
          </View>
          <View style={styles.unfocusedContainer}/>
        </View>
        <View style={styles.unfocusedContainer}/>
      </View>

      <View style={styles.headerOverlay}>
        <View style={styles.placeholder} />
        <View style={styles.titleContainer}>
          <MaterialIcons name="qr-code-scanner" size={24} color="#fff" />
          <Text style={styles.title}>Scan QR Code</Text>
        </View>
        <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
          <MaterialIcons name="close" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={styles.statusContainer}>
        <View style={styles.statusTextContainer}>
          <Text style={styles.statusText}>
            {cooldown ? 'Please wait...' : 
             isProcessing ? 'Processing...' : 
             isScanning ? 'Scanning...' :
             'Position QR code within frame'}
          </Text>
        </View>
        {!isScanning && !isProcessing && !cooldown && (
          <TouchableOpacity style={styles.scanButton} onPress={handleScanButton}>
            <Text style={styles.scanButtonText}>Scan The QR</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const FRAME_SIZE = 480;
const CORNER_SIZE = 20;
const styles = StyleSheet.create({
  container: { 
    flex: 1
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'transparent',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 60
  },
  titleContainer: {
    backgroundColor: '#800000',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15
  },
  title: { 
    fontSize: 24, 
    color: '#fff'
  },
  closeButton: {
    backgroundColor: '#fff',
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  placeholder: {
    width: 40,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingTop: -60
  },
  unfocusedContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)'
  },
  middleContainer: {
    flexDirection: 'row',
    height: FRAME_SIZE
  },
  focusedContainer: {
    width: FRAME_SIZE,
    height: FRAME_SIZE
  },
  scannerFrame: {
    width: FRAME_SIZE,
    height: FRAME_SIZE,
    borderRadius: 12,
    backgroundColor: 'transparent',
    position: 'relative'
  },
  cornerTL: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: CORNER_SIZE,
    height: CORNER_SIZE,
    borderLeftWidth: 3,
    borderTopWidth: 3,
    borderColor: '#FF0000'
  },
  cornerTR: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: CORNER_SIZE,
    height: CORNER_SIZE,
    borderRightWidth: 3,
    borderTopWidth: 3,
    borderColor: '#FF0000'
  },
  cornerBL: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: CORNER_SIZE,
    height: CORNER_SIZE,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderColor: '#FF0000'
  },
  cornerBR: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: CORNER_SIZE,
    height: CORNER_SIZE,
    borderRightWidth: 3,
    borderBottomWidth: 3,
    borderColor: '#FF0000'
  },
  scanLine: {
    height: 2,
    width: FRAME_SIZE - 2,
    backgroundColor: '#FF0000',
    opacity: 0.7
  },
  statusContainer: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: 'center',
    backgroundColor: 'transparent',
    padding: 15
  },
  statusTextContainer: {
    backgroundColor: '#800000',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center'
  },
  statusText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center'
  },
  scanButton: {
    backgroundColor: '#FF0000',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  scanButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  }
});
