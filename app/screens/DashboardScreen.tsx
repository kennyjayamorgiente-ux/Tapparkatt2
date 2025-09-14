import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';
import { 
  arrowUpSvg, 
  arrowDownSvg, 
  carIconSvg, 
  darkBikeIconSvg, 
  darkGridIconSvg,
  tapParkLogoSvg
} from '../assets/icons/index';
import { dashboardScreenStyles } from '../styles/dashboardStyles';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '@/constants/theme';
import { useResponsive, useResponsiveDimensions } from '@/hooks/use-responsive';


interface VehicleType {
  id: string;
  name: string;
  icon: string;
  totalCapacity: number;
  occupied: number;
  available: number;
}

interface ParkingSlot {
  id: string;
  slotId: string;
  vehicleType: string;
  status: 'available' | 'occupied' | 'reserved';
  section: string;
  occupantName?: string;
  plateNumber?: string;
}

interface ActivityRecord {
  id: string;
  timeStamp: string;
  action: string;
  actor: string;
  affectedEntity: string;
  userType: string;
  activityType: string;
}

const DashboardScreen: React.FC = () => {
  const router = useRouter();
  const navigation = useNavigation();
  const responsive = useResponsive();
  const responsiveDimensions = useResponsiveDimensions();
  
  // State variables
  const [selectedVehicleType, setSelectedVehicleType] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [notificationAlerts, setNotificationAlerts] = useState(true);
  
  const handleScanPress = () => {
    console.log('FAB pressed - attempting navigation to QR scanner');
    try {
      router.push('/qrscanner/qrscanner');
      console.log('Navigation command sent successfully');
    } catch (error) {
      console.error('Navigation error:', error);
      Alert.alert('Navigation Error', 'Unable to open QR scanner. Please try again.');
    }
  };

  const handleSettingsPress = () => {
    console.log('Settings button pressed');
    setShowSettingsModal(true);
  };

  const handleSlotPress = (slot: ParkingSlot) => {
    setSelectedSlot(slot);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedSlot(null);
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => {
            console.log('User logged out');
            // Add logout logic here
            setShowSettingsModal(false);
          },
        },
      ]
    );
  };

  const handleAdminButton = () => {
    Alert.alert(
      'Admin Access Required',
      'This feature requires administrator privileges. Please contact your system administrator.',
      [{ text: 'OK' }]
    );
  };

  const vehicleTypes: VehicleType[] = [
    {
      id: 'car',
      name: 'Car Type',
      icon: 'car',
      totalCapacity: 50,
      occupied: 10,
      available: 40,
    },
    {
      id: 'motorcycle',
      name: 'Motorcycle Type',
      icon: 'motorcycle',
      totalCapacity: 50,
      occupied: 10,
      available: 40,
    },
    {
      id: 'ebike',
      name: 'e-bike/bike Type',
      icon: 'bicycle',
      totalCapacity: 50,
      occupied: 10,
      available: 40,
    },
  ];

  const parkingSlots: ParkingSlot[] = [
    // Section A
    { id: '1', slotId: 'F1-A101', vehicleType: 'Car', status: 'available', section: 'A' },
    { id: '2', slotId: 'F1-A102', vehicleType: 'Car', status: 'occupied', section: 'A', occupantName: 'John Smith', plateNumber: 'ABC-1234' },
    { id: '3', slotId: 'F1-A103', vehicleType: 'Car', status: 'reserved', section: 'A', occupantName: 'Sarah Johnson', plateNumber: 'XYZ-5678' },
    { id: '4', slotId: 'F1-A104', vehicleType: 'Car', status: 'available', section: 'A' },
    { id: '5', slotId: 'F1-A105', vehicleType: 'Car', status: 'occupied', section: 'A', occupantName: 'Mike Davis', plateNumber: 'DEF-9012' },
    { id: '6', slotId: 'F1-A106', vehicleType: 'Motorcycle', status: 'occupied', section: 'A', occupantName: 'Tom Wilson', plateNumber: 'MC-1234' },
    { id: '7', slotId: 'F1-A107', vehicleType: 'Bike', status: 'occupied', section: 'A', occupantName: 'Alex Chen', plateNumber: 'BIKE-001' },
    { id: '31', slotId: 'F1-A111', vehicleType: 'Motorcycle', status: 'available', section: 'A' },
    { id: '32', slotId: 'F1-A112', vehicleType: 'Motorcycle', status: 'occupied', section: 'A', occupantName: 'Jane Doe', plateNumber: 'MC-5678' },
    { id: '33', slotId: 'F1-A113', vehicleType: 'Bike', status: 'available', section: 'A' },
    { id: '34', slotId: 'F1-A114', vehicleType: 'Bike', status: 'reserved', section: 'A', occupantName: 'Bob Smith', plateNumber: 'BIKE-002' },
    { id: '35', slotId: 'F1-A115', vehicleType: 'Motorcycle', status: 'available', section: 'A' },
    { id: '36', slotId: 'F1-A116', vehicleType: 'Bike', status: 'occupied', section: 'A', occupantName: 'Sarah Lee', plateNumber: 'BIKE-003' },
    { id: '37', slotId: 'F1-A117', vehicleType: 'Motorcycle', status: 'occupied', section: 'A', occupantName: 'Mike Johnson', plateNumber: 'MC-9999' },
    { id: '38', slotId: 'F1-A118', vehicleType: 'Bike', status: 'available', section: 'A' },
    { id: '39', slotId: 'F1-A119', vehicleType: 'Motorcycle', status: 'reserved', section: 'A', occupantName: 'Lisa Brown', plateNumber: 'MC-8888' },
    { id: '40', slotId: 'F1-A120', vehicleType: 'Bike', status: 'occupied', section: 'A', occupantName: 'Chris Davis', plateNumber: 'BIKE-004' },
    { id: '8', slotId: 'F1-A108', vehicleType: 'Car', status: 'occupied', section: 'A', occupantName: 'Lisa Wilson', plateNumber: 'GHI-3456' },
    { id: '9', slotId: 'F1-A109', vehicleType: 'Car', status: 'available', section: 'A' },
    { id: '10', slotId: 'F1-A110', vehicleType: 'Car', status: 'available', section: 'A' },
    { id: '41', slotId: 'F1-A121', vehicleType: 'Car', status: 'available', section: 'A' },
    { id: '42', slotId: 'F1-A122', vehicleType: 'Car', status: 'available', section: 'A' },
    
    // Section B
    { id: '11', slotId: 'F1-B101', vehicleType: 'Car', status: 'available', section: 'B' },
    { id: '12', slotId: 'F1-B102', vehicleType: 'Car', status: 'occupied', section: 'B', occupantName: 'Robert Brown', plateNumber: 'JKL-7890' },
    { id: '13', slotId: 'F1-B103', vehicleType: 'Car', status: 'reserved', section: 'B', occupantName: 'Emily Taylor', plateNumber: 'MNO-1234' },
    { id: '14', slotId: 'F1-B104', vehicleType: 'Car', status: 'available', section: 'B' },
    { id: '15', slotId: 'F1-B105', vehicleType: 'Car', status: 'occupied', section: 'B', occupantName: 'David Miller', plateNumber: 'PQR-5678' },
    { id: '16', slotId: 'F1-B106', vehicleType: 'Car', status: 'available', section: 'B' },
    { id: '17', slotId: 'F1-B107', vehicleType: 'Car', status: 'available', section: 'B' },
    { id: '18', slotId: 'F1-B108', vehicleType: 'Car', status: 'occupied', section: 'B', occupantName: 'Jennifer Garcia', plateNumber: 'STU-9012' },
    { id: '19', slotId: 'F1-B109', vehicleType: 'Car', status: 'available', section: 'B' },
    { id: '20', slotId: 'F1-B110', vehicleType: 'Car', status: 'available', section: 'B' },
    { id: '41', slotId: 'F1-B111', vehicleType: 'Motorcycle', status: 'available', section: 'B' },
    { id: '42', slotId: 'F1-B112', vehicleType: 'Motorcycle', status: 'occupied', section: 'B', occupantName: 'Sam Johnson', plateNumber: 'MC-7777' },
    { id: '43', slotId: 'F1-B113', vehicleType: 'Bike', status: 'available', section: 'B' },
    { id: '44', slotId: 'F1-B114', vehicleType: 'Bike', status: 'occupied', section: 'B', occupantName: 'Emma Wilson', plateNumber: 'BIKE-005' },
    { id: '45', slotId: 'F1-B115', vehicleType: 'Motorcycle', status: 'reserved', section: 'B', occupantName: 'Mike Brown', plateNumber: 'MC-6666' },
    { id: '46', slotId: 'F1-B116', vehicleType: 'Bike', status: 'available', section: 'B' },
    { id: '47', slotId: 'F1-B117', vehicleType: 'Motorcycle', status: 'available', section: 'B' },
    { id: '48', slotId: 'F1-B118', vehicleType: 'Bike', status: 'occupied', section: 'B', occupantName: 'Chris Lee', plateNumber: 'BIKE-006' },
    { id: '49', slotId: 'F1-B119', vehicleType: 'Motorcycle', status: 'occupied', section: 'B', occupantName: 'Anna Taylor', plateNumber: 'MC-5555' },
    { id: '50', slotId: 'F1-B120', vehicleType: 'Bike', status: 'reserved', section: 'B', occupantName: 'Tom Anderson', plateNumber: 'BIKE-007' },
    
    
    // Section C
    { id: '21', slotId: 'F1-C101', vehicleType: 'Car', status: 'available', section: 'C' },
    { id: '22', slotId: 'F1-C102', vehicleType: 'Car', status: 'occupied', section: 'C', occupantName: 'Christopher Lee', plateNumber: 'VWX-3456' },
    { id: '23', slotId: 'F1-C103', vehicleType: 'Car', status: 'reserved', section: 'C', occupantName: 'Amanda White', plateNumber: 'YZA-7890' },
    { id: '24', slotId: 'F1-C104', vehicleType: 'Car', status: 'occupied', section: 'C', occupantName: 'Kevin Martinez', plateNumber: 'BCD-1234' },
    { id: '25', slotId: 'F1-C105', vehicleType: 'Car', status: 'available', section: 'C' },
    { id: '26', slotId: 'F1-C106', vehicleType: 'Car', status: 'available', section: 'C' },
    { id: '27', slotId: 'F1-C107', vehicleType: 'Car', status: 'occupied', section: 'C', occupantName: 'Rachel Thompson', plateNumber: 'EFG-5678' },
    { id: '28', slotId: 'F1-C108', vehicleType: 'Car', status: 'available', section: 'C' },
    { id: '29', slotId: 'F1-C109', vehicleType: 'Car', status: 'available', section: 'C' },
    { id: '30', slotId: 'F1-C110', vehicleType: 'Car', status: 'available', section: 'C' },
    { id: '51', slotId: 'F1-C111', vehicleType: 'Motorcycle', status: 'available', section: 'C' },
    { id: '52', slotId: 'F1-C112', vehicleType: 'Motorcycle', status: 'occupied', section: 'C', occupantName: 'Lisa Davis', plateNumber: 'MC-4444' },
    { id: '53', slotId: 'F1-C113', vehicleType: 'Bike', status: 'available', section: 'C' },
    { id: '54', slotId: 'F1-C114', vehicleType: 'Bike', status: 'occupied', section: 'C', occupantName: 'Mark Wilson', plateNumber: 'BIKE-008' },
    { id: '55', slotId: 'F1-C115', vehicleType: 'Motorcycle', status: 'reserved', section: 'C', occupantName: 'Rachel Green', plateNumber: 'MC-3333' },
    { id: '56', slotId: 'F1-C116', vehicleType: 'Bike', status: 'available', section: 'C' },
    { id: '57', slotId: 'F1-C117', vehicleType: 'Motorcycle', status: 'available', section: 'C' },
    { id: '58', slotId: 'F1-C118', vehicleType: 'Bike', status: 'occupied', section: 'C', occupantName: 'John Doe', plateNumber: 'BIKE-009' },
    { id: '59', slotId: 'F1-C119', vehicleType: 'Motorcycle', status: 'occupied', section: 'C', occupantName: 'Sarah Connor', plateNumber: 'MC-2222' },
    { id: '60', slotId: 'F1-C120', vehicleType: 'Bike', status: 'reserved', section: 'C', occupantName: 'Alex Turner', plateNumber: 'BIKE-010' },
  ];

  const activityRecords: ActivityRecord[] = [
    { id: '1', timeStamp: 'att1', action: 'Staff', actor: 'Keanu James Sro', affectedEntity: 'Alice Smith', userType: 'Student', activityType: '...' },
    { id: '2', timeStamp: 'att1', action: 'Staff', actor: 'Kenny Joy Roger', affectedEntity: 'A01', userType: 'Student', activityType: '...' },
    { id: '3', timeStamp: 'att1', action: 'Staff', actor: 'Thristein Taneouch', affectedEntity: '', userType: 'Student', activityType: '...' },
    { id: '4', timeStamp: 'att1', action: 'Staff', actor: 'Ian de cogarete', affectedEntity: '...', userType: 'Student', activityType: '...' },
    { id: '5', timeStamp: 'att1', action: 'Staff', actor: 'John doe', affectedEntity: '...', userType: 'Student', activityType: '...' },
    { id: '6', timeStamp: 'att1', action: 'Staff', actor: 'Aira Daug', affectedEntity: '...', userType: 'Student', activityType: '...' },
    { id: '7', timeStamp: 'att1', action: 'Staff', actor: 'EJ Bantugan', affectedEntity: '...', userType: 'Student', activityType: '...' },
    { id: '8', timeStamp: 'att1', action: 'Staff', actor: 'Edrian Saertayo', affectedEntity: '......', userType: 'Student', activityType: '...' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return '#60FF84'; // Green
      case 'occupied':
        return '#FF6C6C'; // Red
      case 'reserved':
        return '#FFF9A6'; // Yellow
      default:
        return '#9E9E9E'; // Gray
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available':
        return 'Available';
      case 'occupied':
        return 'Occupied';
      case 'reserved':
        return 'Reserved';
      default:
        return 'Unknown';
    }
  };

  const getVehicleIcon = (vehicleType: string) => {
    const type = vehicleType.toLowerCase();
    if (type === 'car') {
      return carIconSvg;
    } else if (type === 'motorcycle') {
      return `<svg width="32" height="22" viewBox="0 0 32 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M25.8999 9.60238H25.6895L25.2537 8.13306C25.4666 8.11439 25.682 8.10318 25.8999 8.10318C26.2962 8.10318 26.6763 7.94575 26.9565 7.66553C27.2367 7.38531 27.3941 7.00525 27.3941 6.60896C27.3941 6.21267 27.2367 5.83261 26.9565 5.55239C26.6763 5.27218 26.2962 5.11475 25.8999 5.11475H24.3596L23.3486 1.70171C23.2561 1.39364 23.0667 1.12362 22.8084 0.931814C22.5502 0.740005 22.237 0.636641 21.9154 0.637086H17.9308C17.5345 0.637086 17.1544 0.794512 16.8742 1.07473C16.594 1.35495 16.4366 1.73501 16.4366 2.1313C16.4366 2.52759 16.594 2.90765 16.8742 3.18787C17.1544 3.46809 17.5345 3.62552 17.9308 3.62552H20.7947L21.238 5.11973H18.9269C16.5063 5.11973 14.529 5.695 13.2091 6.78454C12.9919 6.95862 12.7304 7.06858 12.4541 7.10202C12.1777 7.13546 11.8976 7.09105 11.6451 6.9738C10.0102 6.22669 4.52394 3.86085 3.96859 3.62552L3.31239 3.3466C3.31239 3.3466 2.78941 3.12744 2.49057 3.12744C2.14503 3.12739 1.81016 3.24708 1.54295 3.46616C1.27575 3.68523 1.09273 3.99015 1.02505 4.32899C0.957366 4.66783 1.00921 5.01965 1.17176 5.32456C1.3343 5.62948 1.5975 5.86863 1.91654 6.00132C2.13071 6.09222 7.35424 8.3049 10.4087 9.69452C10.9954 9.96032 11.6323 10.0975 12.2764 10.0967C13.3102 10.1002 14.3129 9.74405 15.1129 9.08936C15.8277 8.50039 17.0529 8.15797 18.5857 8.11314C16.9446 9.71806 15.877 11.8183 15.5475 14.09H11.7647C11.401 12.6815 10.5361 11.4539 9.33207 10.6375C8.12806 9.82101 6.66761 9.47169 5.22448 9.65499C3.78135 9.8383 2.45461 10.5416 1.49295 11.6332C0.531287 12.7247 0.000732422 14.1295 0.000732422 15.5842C0.000732422 17.0389 0.531287 18.4437 1.49295 19.5353C2.45461 20.6268 3.78135 21.3301 5.22448 21.5134C6.66761 21.6967 8.12806 21.3474 9.33207 20.531C10.5361 19.7145 11.401 18.487 11.7647 17.0784H16.9346C17.3309 17.0784 17.711 16.921 17.9912 16.6408C18.2714 16.3606 18.4289 15.9805 18.4289 15.5842C18.4293 14.2297 18.798 12.9008 19.4955 11.7397C20.1929 10.5785 21.1929 9.62886 22.3885 8.99224L22.8243 10.4615C21.5866 11.2083 20.6613 12.3783 20.2201 13.755C19.7789 15.1316 19.8515 16.6215 20.4246 17.9486C20.9977 19.2758 22.0323 20.3502 23.3369 20.973C24.6415 21.5958 26.1276 21.7246 27.5199 21.3357C28.9121 20.9468 30.1163 20.0664 30.9092 18.8577C31.7022 17.649 32.0302 16.1938 31.8325 14.7618C31.6348 13.3298 30.9248 12.018 29.834 11.0693C28.7432 10.1207 27.3455 9.59951 25.8999 9.60238ZM5.97707 17.0734H8.5633C8.23438 17.6432 7.72665 18.0884 7.11887 18.3402C6.51109 18.5919 5.83723 18.6361 5.20179 18.4658C4.56635 18.2956 4.00485 17.9204 3.60437 17.3985C3.20389 16.8766 2.98682 16.2371 2.98682 15.5792C2.98682 14.9214 3.20389 14.2819 3.60437 13.76C4.00485 13.2381 4.56635 12.8629 5.20179 12.6926C5.83723 12.5224 6.51109 12.5665 7.11887 12.8183C7.72665 13.07 8.23438 13.5153 8.5633 14.085H5.97707C5.58078 14.085 5.20072 14.2424 4.9205 14.5227C4.64028 14.8029 4.48285 15.1829 4.48285 15.5792C4.48285 15.9755 4.64028 16.3556 4.9205 16.6358C5.20072 16.916 5.58078 17.0734 5.97707 17.0734ZM25.8999 18.5677C25.3161 18.567 24.7453 18.3953 24.258 18.0739C23.7707 17.7524 23.3882 17.2953 23.1577 16.7589C22.9273 16.2225 22.859 15.6304 22.9613 15.0556C23.0636 14.4808 23.332 13.9486 23.7333 13.5247L24.4667 16.0038C24.5583 16.3128 24.7474 16.584 25.0056 16.7767C25.2639 16.9695 25.5776 17.0736 25.8999 17.0734C26.0436 17.0731 26.1866 17.0526 26.3245 17.0124C26.5128 16.9567 26.6882 16.8645 26.8408 16.741C26.9934 16.6174 27.1201 16.4651 27.2138 16.2925C27.3075 16.12 27.3662 15.9307 27.3867 15.7355C27.4072 15.5402 27.389 15.3428 27.3331 15.1546L26.5972 12.6742C27.3079 12.8458 27.9311 13.2719 28.3488 13.8719C28.7665 14.472 28.9497 15.2043 28.8638 15.9304C28.7779 16.6564 28.4288 17.3258 27.8826 17.8118C27.3364 18.2978 26.631 18.5667 25.8999 18.5677Z" fill="#383838"/>
</svg>`;
    } else if (type === 'bike') {
      return darkBikeIconSvg;
    }
    return carIconSvg; // Default fallback
  };

  const renderVehicleTypeCard = (vehicleType: VehicleType) => (
    <View key={vehicleType.id} style={styles.vehicleTypeCard}>
      <SvgXml 
        xml={
          vehicleType.id === 'car' ? carIconSvg :
          vehicleType.id === 'motorcycle' ? `<svg width="33" height="22" viewBox="0 0 33 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M26.3601 9.5212H26.1496L25.7138 8.05189C25.9268 8.03321 26.1422 8.022 26.3601 8.022C26.7564 8.022 27.1364 7.86458 27.4166 7.58436C27.6969 7.30414 27.8543 6.92408 27.8543 6.52779C27.8543 6.1315 27.6969 5.75144 27.4166 5.47122C27.1364 5.191 26.7564 5.03357 26.3601 5.03357H24.8198L23.8087 1.62054C23.7162 1.31246 23.5268 1.04245 23.2686 0.850637C23.0104 0.658828 22.6972 0.555464 22.3755 0.55591H18.3909C17.9946 0.55591 17.6146 0.713335 17.3344 0.993555C17.0541 1.27377 16.8967 1.65383 16.8967 2.05012C16.8967 2.44641 17.0541 2.82647 17.3344 3.10669C17.6146 3.38691 17.9946 3.54434 18.3909 3.54434H21.2548L21.6981 5.03855H19.3871C16.9664 5.03855 14.9891 5.61383 13.6692 6.70336C13.452 6.87744 13.1905 6.9874 12.9142 7.02084C12.6379 7.05428 12.3577 7.00987 12.1053 6.89263C10.4703 6.14552 4.98409 3.77968 4.42874 3.54434L3.77253 3.26542C3.77253 3.26542 3.24955 3.04627 2.95071 3.04627C2.60518 3.04621 2.2703 3.16591 2.0031 3.38498C1.73589 3.60406 1.55287 3.90897 1.48519 4.24781C1.41751 4.58665 1.46936 4.93847 1.6319 5.24339C1.79445 5.5483 2.05764 5.78746 2.37668 5.92014C2.59085 6.01104 7.81438 8.22372 10.8688 9.61334C11.4556 9.87914 12.0924 10.0163 12.7366 10.0155C13.7703 10.019 14.7731 9.66288 15.5731 9.00818C16.2878 8.41921 17.5131 8.07679 19.0459 8.03196C17.4047 9.63689 16.3371 11.7371 16.0077 14.0088H12.2248C11.8611 12.6003 10.9962 11.3727 9.79221 10.5563C8.58821 9.73983 7.12776 9.39052 5.68463 9.57382C4.24149 9.75712 2.91475 10.4605 1.95309 11.552C0.991431 12.6435 0.460876 14.0483 0.460876 15.503C0.460876 16.9578 0.991431 18.3626 1.95309 19.4541C2.91475 20.5456 4.24149 21.249 5.68463 21.4323C7.12776 21.6156 8.58821 21.2662 9.79221 20.4498C10.9962 19.6333 11.8611 18.4058 12.2248 16.9973H17.3948C17.7911 16.9973 18.1711 16.8398 18.4514 16.5596C18.7316 16.2794 18.889 15.8993 18.889 15.503C18.8895 14.1485 19.2581 12.8196 19.9556 11.6585C20.6531 10.4974 21.6531 9.54768 22.8487 8.91106L23.2845 10.3804C22.0467 11.1271 21.1215 12.2972 20.6803 13.6738C20.239 15.0504 20.3117 16.5403 20.8848 17.8674C21.4578 19.1946 22.4925 20.2691 23.7971 20.8918C25.1016 21.5146 26.5877 21.6435 27.98 21.2545C29.3723 20.8656 30.5764 19.9852 31.3694 18.7765C32.1623 17.5678 32.4903 16.1126 32.2926 14.6806C32.0949 13.2486 31.3849 11.9368 30.2941 10.9881C29.2033 10.0395 27.8057 9.51833 26.3601 9.5212ZM6.43721 16.9923H9.02345C8.69452 17.562 8.18679 18.0073 7.57902 18.259C6.97124 18.5108 6.29737 18.5549 5.66193 18.3847C5.02649 18.2144 4.46499 17.8392 4.06451 17.3173C3.66404 16.7954 3.44696 16.1559 3.44696 15.4981C3.44696 14.8402 3.66404 14.2007 4.06451 13.6788C4.46499 13.1569 5.02649 12.7817 5.66193 12.6115C6.29737 12.4412 6.97124 12.4854 7.57902 12.7371C8.18679 12.9889 8.69452 13.4341 9.02345 14.0038H6.43721C6.04092 14.0038 5.66086 14.1613 5.38064 14.4415C5.10042 14.7217 4.943 15.1018 4.943 15.4981C4.943 15.8943 5.10042 16.2744 5.38064 16.5546C5.66086 16.8348 6.04092 16.9923 6.43721 16.9923ZM26.3601 18.4865C25.7763 18.4858 25.2055 18.3141 24.7181 17.9927C24.2308 17.6712 23.8483 17.2141 23.6179 16.6777C23.3874 16.1413 23.3191 15.5492 23.4214 14.9744C23.5237 14.3997 23.7921 13.8675 24.1935 13.4435L24.9269 15.9227C25.0185 16.2317 25.2075 16.5028 25.4658 16.6955C25.7241 16.8883 26.0378 16.9924 26.3601 16.9923C26.5038 16.992 26.6467 16.9714 26.7847 16.9313C26.9729 16.8756 27.1484 16.7833 27.3009 16.6598C27.4535 16.5363 27.5803 16.3839 27.6739 16.2114C27.7676 16.0388 27.8264 15.8495 27.8468 15.6543C27.8673 15.459 27.8491 15.2617 27.7933 15.0735L27.0574 12.5931C27.7681 12.7646 28.3912 13.1907 28.8089 13.7908C29.2266 14.3908 29.4098 15.1232 29.3239 15.8492C29.238 16.5752 28.8889 17.2446 28.3428 17.7306C27.7966 18.2166 27.0912 18.4855 26.3601 18.4865Z" fill="#383838"/>
</svg>` :
          `<svg width="34" height="30" viewBox="0 0 34 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.85582 17.5161C8.04888 17.5161 9.21515 17.8699 10.2071 18.5327C11.1991 19.1956 11.9723 20.1377 12.4289 21.2399C12.8854 22.3421 13.0049 23.555 12.7721 24.7252C12.5394 25.8953 11.9649 26.9701 11.1212 27.8137C10.2776 28.6574 9.20278 29.2319 8.03265 29.4646C6.86251 29.6974 5.64964 29.5779 4.54739 29.1214C3.44515 28.6648 2.50305 27.8916 1.84022 26.8996C1.17739 25.9076 0.823608 24.7414 0.823608 23.5483L0.831149 23.2467C0.90853 21.701 1.57704 20.2442 2.6984 19.1776C3.81977 18.1109 5.30819 17.5161 6.85582 17.5161ZM27.9686 17.5161C29.1616 17.5161 30.3279 17.8699 31.3199 18.5327C32.3119 19.1956 33.085 20.1377 33.5416 21.2399C33.9982 22.3421 34.1176 23.555 33.8849 24.7252C33.6521 25.8953 33.0776 26.9701 32.234 27.8137C31.3904 28.6574 30.3155 29.2319 29.1454 29.4646C27.9753 29.6974 26.7624 29.5779 25.6601 29.1214C24.5579 28.6648 23.6158 27.8916 22.953 26.8996C22.2901 25.9076 21.9364 24.7414 21.9364 23.5483L21.9439 23.2467C22.0213 21.701 22.6898 20.2442 23.8111 19.1776C24.9325 18.1109 26.4209 17.5161 27.9686 17.5161Z" fill="#383838"/>
<path d="M21.683 7.63079L24.2513 11.4839H27.9686C28.338 11.4839 28.6945 11.6195 28.9705 11.865C29.2465 12.1104 29.4229 12.4486 29.4661 12.8155L29.4767 12.9919C29.4767 13.3919 29.3178 13.7755 29.035 14.0583C28.7522 14.3411 28.3686 14.5 27.9686 14.5H23.4445C23.1962 14.5 22.9519 14.4388 22.733 14.3217C22.5141 14.2046 22.3275 14.0354 22.1898 13.8289L20.0845 10.6725L15.1456 14.6236L18.4784 17.9564C18.7131 18.1914 18.8637 18.4973 18.9067 18.8266L18.9203 19.0241V25.0563C18.9203 25.4563 18.7614 25.8399 18.4786 26.1227C18.1958 26.4055 17.8122 26.5644 17.4122 26.5644C17.0123 26.5644 16.6287 26.4055 16.3459 26.1227C16.0631 25.8399 15.9042 25.4563 15.9042 25.0563V19.65L11.8219 15.5662C11.5422 15.286 11.3838 14.9072 11.381 14.5114C11.3782 14.1155 11.5311 13.7344 11.8068 13.4504L11.9455 13.3222L19.4858 7.28997C19.649 7.1593 19.8377 7.064 20.0397 7.01013C20.2417 6.95626 20.4528 6.94499 20.6594 6.97704C20.866 7.00909 21.0637 7.08376 21.2399 7.1963C21.4162 7.30884 21.5671 7.45681 21.683 7.63079ZM24.9525 0.92749C25.549 0.92749 26.1322 1.10438 26.6282 1.4358C27.1242 1.76721 27.5107 2.23826 27.739 2.78938C27.9673 3.3405 28.027 3.94694 27.9107 4.53201C27.7943 5.11708 27.507 5.6545 27.0852 6.07631C26.6634 6.49812 26.126 6.78537 25.5409 6.90175C24.9558 7.01813 24.3494 6.9584 23.7983 6.73012C23.2472 6.50183 22.7761 6.11525 22.4447 5.61925C22.1133 5.12326 21.9364 4.54013 21.9364 3.9436L21.9439 3.71739C22.001 2.9586 22.3428 2.24943 22.9007 1.73203C23.4587 1.21463 24.1916 0.92725 24.9525 0.92749Z" fill="#383838"/>
</svg>`
        }
        width={40}
        height={40}
      />
      <Text style={styles.vehicleTypeName}>{vehicleType.name}</Text>
      <View style={styles.capacityInfo}>
        <Text style={styles.capacityText}>Total Capacity: {vehicleType.totalCapacity}</Text>
        <Text style={[styles.capacityText, { color: '#FF6C6C' }]}>
          Occupied: {vehicleType.occupied}
        </Text>
        <Text style={[styles.capacityText, { color: '#60FF84' }]}>
          Available: {vehicleType.available}
        </Text>
      </View>
    </View>
  );

  const renderParkingSlot = (slot: ParkingSlot) => (
    <TouchableOpacity
      key={slot.id}
      style={[
        styles.parkingSlot,
        { backgroundColor: getStatusColor(slot.status) }
      ]}
      onPress={() => handleSlotPress(slot)}
    >
      <Text style={styles.slotId}>{slot.slotId}</Text>
      <Text style={styles.slotVehicleType}>{slot.vehicleType}</Text>
      <SvgXml
        xml={getVehicleIcon(slot.vehicleType)}
        width={20}
        height={16}
        style={styles.slotIcon}
      />
      <Text style={styles.slotStatus}>{getStatusText(slot.status)}</Text>
    </TouchableOpacity>
  );

  // List view rendering function
  const renderParkingSlotList = (slot: ParkingSlot) => (
    <TouchableOpacity
      key={slot.id}
      style={[
        styles.parkingSlotList,
        { backgroundColor: getStatusColor(slot.status) }
      ]}
      onPress={() => handleSlotPress(slot)}
    >
      <View style={styles.slotMainInfoList}>
        <Text style={styles.slotIdList}>{slot.slotId}</Text>
        <Text style={styles.slotVehicleTypeList}>{slot.vehicleType}</Text>
        <SvgXml
          xml={getVehicleIcon(slot.vehicleType)}
          width={20}
          height={16}
        />
      </View>
      <View style={styles.slotDetailsList}>
        <Text style={styles.slotStatusList}>{getStatusText(slot.status)}</Text>
        <Text style={styles.occupantInfoList}>
          {slot.status === 'available' ? 'N/A' : slot.occupantName || 'N/A'}
        </Text>
        <Text style={styles.plateInfoList}>
          {slot.status === 'available' ? 'N/A' : slot.plateNumber || 'N/A'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  // Helper function to create a complete grid with empty slots maintaining row layout
  const createGridWithEmptySlots = (slots: ParkingSlot[], maxSlotsPerRow: number = 5) => {
    const grid: (ParkingSlot | null)[] = [];
    
    // Sort slots by their slotId to maintain consistent order
    const sortedSlots = [...slots].sort((a, b) => a.slotId.localeCompare(b.slotId));
    
    // Create complete rows
    const totalRows = Math.ceil(sortedSlots.length / maxSlotsPerRow);
    
    for (let row = 0; row < totalRows; row++) {
      const startIndex = row * maxSlotsPerRow;
      const endIndex = Math.min(startIndex + maxSlotsPerRow, sortedSlots.length);
      const rowSlots = sortedSlots.slice(startIndex, endIndex);
      
      // Add slots for this row
      for (let col = 0; col < maxSlotsPerRow; col++) {
        if (col < rowSlots.length) {
          grid.push(rowSlots[col]);
        } else {
          grid.push(null); // Empty slot to maintain row alignment
        }
      }
    }
    
    return grid;
  };

  const renderSection = (section: string) => {
    let sectionSlots = parkingSlots.filter(slot => slot.section === section);
    
    // Apply vehicle type filtering
    if (selectedVehicleType !== 'all') {
      sectionSlots = sectionSlots.filter(slot => {
        const slotVehicleType = slot.vehicleType.toLowerCase().trim();
        // Handle bike/ebike mapping
        if (selectedVehicleType === 'ebike') {
          return slotVehicleType === 'bike';
        }
        return slotVehicleType.includes(selectedVehicleType);
      });
    } else {
      // For "All Types" view, limit to 10 slots per section to fit UI
      sectionSlots = sectionSlots.slice(0, 10);
    }
    
    // Create grid with empty slots for proper alignment
    const gridSlots = createGridWithEmptySlots(sectionSlots, 5);
    
    return (
      <View key={section} style={styles.section}>
        <Text style={styles.sectionTitle}>Section {section}</Text>
        <View style={styles.slotsGrid}>
          {gridSlots.map((slot, index) => 
            slot ? renderParkingSlot(slot) : <View key={`empty-${index}`} style={styles.emptySlot} />
          )}
        </View>
      </View>
    );
  };

  // List view section rendering function
  const renderSectionList = (section: string) => {
    let sectionSlots = parkingSlots.filter(slot => slot.section === section);
    
    // Apply vehicle type filtering
    if (selectedVehicleType !== 'all') {
      sectionSlots = sectionSlots.filter(slot => {
        const slotVehicleType = slot.vehicleType.toLowerCase().trim();
        // Handle bike/ebike mapping
        if (selectedVehicleType === 'ebike') {
          return slotVehicleType === 'bike';
        }
        return slotVehicleType.includes(selectedVehicleType);
      });
    } else {
      // For "All Types" view, limit to 10 slots per section to fit UI
      sectionSlots = sectionSlots.slice(0, 10);
    }
    
    return (
      <View key={section} style={styles.section}>
        <Text style={styles.sectionTitle}>Section {section}</Text>
        <View style={styles.slotsList}>
          {sectionSlots.map(renderParkingSlotList)}
        </View>
      </View>
    );
  };


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <SvgXml 
            xml={tapParkLogoSvg}
            width={32}
            height={41}
          />
          <Text style={styles.logoText}>TapPark</Text>
        </View>
        <View style={styles.profileContainer}>
          <TouchableOpacity style={styles.profileGroup} onPress={() => {
            // Handle profile/attendant tap
            console.log('Profile/Attendant tapped');
          }}>
            <SvgXml 
              xml={`<svg width="18" height="26" viewBox="0 0 18 26" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0.5C10.2361 0.5 11.4445 0.866556 12.4723 1.55331C13.5001 2.24007 14.3012 3.21619 14.7742 4.35823C15.2473 5.50027 15.3711 6.75693 15.1299 7.96931C14.8888 9.1817 14.2935 10.2953 13.4194 11.1694C12.5453 12.0435 11.4317 12.6388 10.2193 12.8799C9.00693 13.1211 7.75027 12.9973 6.60823 12.5242C5.46619 12.0512 4.49007 11.2501 3.80331 10.2223C3.11656 9.19451 2.75 7.98613 2.75 6.75L2.75625 6.47875C2.82615 4.86969 3.51451 3.34972 4.67778 2.23582C5.84105 1.12193 7.38942 0.500093 9 0.5ZM11.5 15.5C13.1576 15.5 14.7473 16.1585 15.9194 17.3306C17.0915 18.5027 17.75 20.0924 17.75 21.75V23C17.75 23.663 17.4866 24.2989 17.0178 24.7678C16.5489 25.2366 15.913 25.5 15.25 25.5H2.75C2.08696 25.5 1.45107 25.2366 0.982233 24.7678C0.513392 24.2989 0.25 23.663 0.25 23V21.75C0.25 20.0924 0.90848 18.5027 2.08058 17.3306C3.25269 16.1585 4.8424 15.5 6.5 15.5H11.5Z" fill="white"/>
</svg>`}
              width={20}
              height={20}
            />
            <Text style={styles.attendantText}>Attendant: Lucas</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => setShowActivityModal(true)}>
            <SvgXml 
              xml={`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 23.25C9.375 23.25 7.05208 22.4533 5.03125 20.86C3.01042 19.2667 1.69792 17.23 1.09375 14.75C1.01042 14.4375 1.07292 14.1512 1.28125 13.8912C1.48958 13.6312 1.77083 13.48 2.125 13.4375C2.45833 13.3958 2.76042 13.4583 3.03125 13.625C3.30208 13.7917 3.48958 14.0417 3.59375 14.375C4.09375 16.25 5.125 17.7813 6.6875 18.9688C8.25 20.1562 10.0208 20.75 12 20.75C14.4375 20.75 16.5054 19.9012 18.2037 18.2037C19.9021 16.5062 20.7508 14.4383 20.75 12C20.7492 9.56167 19.9004 7.49417 18.2037 5.7975C16.5071 4.10083 14.4392 3.25167 12 3.25C10.5625 3.25 9.21875 3.58333 7.96875 4.25C6.71875 4.91667 5.66667 5.83333 4.8125 7H7C7.35417 7 7.65125 7.12 7.89125 7.36C8.13125 7.6 8.25083 7.89667 8.25 8.25C8.24917 8.60333 8.12917 8.90042 7.89 9.14125C7.65083 9.38208 7.35417 9.50167 7 9.5H2C1.64583 9.5 1.34917 9.38 1.11 9.14C0.870833 8.9 0.750833 8.60333 0.75 8.25V3.25C0.75 2.89583 0.87 2.59917 1.11 2.36C1.35 2.12083 1.64667 2.00083 2 2C2.35333 1.99917 2.65042 2.11917 2.89125 2.36C3.13208 2.60083 3.25167 2.8975 3.25 3.25V4.9375C4.3125 3.60417 5.60958 2.57292 7.14125 1.84375C8.67292 1.11458 10.2925 0.75 12 0.75C13.5625 0.75 15.0262 1.04708 16.3912 1.64125C17.7562 2.23542 18.9438 3.03708 19.9538 4.04625C20.9638 5.05542 21.7658 6.24292 22.36 7.60875C22.9542 8.97458 23.2508 10.4383 23.25 12C23.2492 13.5617 22.9525 15.0254 22.36 16.3912C21.7675 17.7571 20.9654 18.9446 19.9538 19.9538C18.9421 20.9629 17.7546 21.765 16.3912 22.36C15.0279 22.955 13.5642 23.2517 12 23.25ZM13.25 11.5L16.375 14.625C16.6042 14.8542 16.7188 15.1458 16.7188 15.5C16.7188 15.8542 16.6042 16.1458 16.375 16.375C16.1458 16.6042 15.8542 16.7188 15.5 16.7188C15.1458 16.7188 14.8542 16.6042 14.625 16.375L11.125 12.875C11 12.75 10.9062 12.6096 10.8438 12.4537C10.7812 12.2979 10.75 12.1363 10.75 11.9688V7C10.75 6.64583 10.87 6.34917 11.11 6.11C11.35 5.87083 11.6467 5.75083 12 5.75C12.3533 5.74917 12.6504 5.86917 12.8913 6.11C13.1321 6.35083 13.2517 6.6475 13.25 7V11.5Z" fill="white"/>
</svg>`}
              width={20}
              height={20}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={handleSettingsPress}>
            <SvgXml 
              xml={`<svg width="26" height="28" viewBox="0 0 26 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M13 9.3125C11.7568 9.3125 10.5645 9.80636 9.68544 10.6854C8.80636 11.5645 8.3125 12.7568 8.3125 14C8.3125 15.2432 8.80636 16.4355 9.68544 17.3146C10.5645 18.1936 11.7568 18.6875 13 18.6875C14.2432 18.6875 15.4355 18.1936 16.3146 17.3146C17.1936 16.4355 17.6875 15.2432 17.6875 14C17.6875 12.7568 17.1936 11.5645 16.3146 10.6854C15.4355 9.80636 14.2432 9.3125 13 9.3125ZM10.1875 14C10.1875 13.2541 10.4838 12.5387 11.0113 12.0113C11.5387 11.4838 12.2541 11.1875 13 11.1875C13.7459 11.1875 14.4613 11.4838 14.9887 12.0113C15.5162 12.5387 15.8125 13.2541 15.8125 14C15.8125 14.7459 15.5162 15.4613 14.9887 15.9887C14.4613 16.5162 13.7459 16.8125 13 16.8125C12.2541 16.8125 11.5387 16.5162 11.0113 15.9887C10.4838 15.4613 10.1875 14.7459 10.1875 14Z" fill="white"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M12.9688 0.5625C12.4125 0.5625 11.9488 0.5625 11.5688 0.5875C11.1803 0.603145 10.7971 0.683411 10.435 0.825C10.0178 0.997612 9.63874 1.25072 9.31938 1.56986C9.00003 1.889 8.74667 2.26793 8.57377 2.685C8.39252 3.1225 8.34377 3.585 8.32377 4.0875C8.32154 4.27123 8.27279 4.4514 8.18208 4.61118C8.09136 4.77097 7.96164 4.90517 7.80502 5.00125C7.64355 5.08915 7.46244 5.13468 7.27859 5.13359C7.09475 5.1325 6.91419 5.08482 6.75377 4.995C6.30877 4.76 5.88377 4.57125 5.41377 4.50875C4.9662 4.44988 4.51142 4.47974 4.07539 4.59663C3.63936 4.71352 3.23063 4.91515 2.87252 5.19C2.56927 5.4331 2.30861 5.72501 2.10127 6.05375C1.88877 6.37125 1.65627 6.7725 1.37877 7.25375L1.34752 7.30875C1.06877 7.79 0.837524 8.19125 0.670024 8.53375C0.495024 8.89125 0.357524 9.24375 0.307524 9.63375C0.188274 10.5375 0.432873 11.4516 0.987524 12.175C1.27627 12.5512 1.65252 12.825 2.07752 13.0925C2.23582 13.1864 2.3677 13.3188 2.46083 13.4776C2.55397 13.6363 2.6053 13.816 2.61002 14C2.6053 14.184 2.55397 14.3637 2.46083 14.5224C2.3677 14.6812 2.23582 14.8136 2.07752 14.9075C1.65252 15.175 1.27752 15.4488 0.987524 15.825C0.71267 16.1831 0.511042 16.5918 0.394152 17.0279C0.277263 17.4639 0.247402 17.9187 0.306274 18.3662C0.357524 18.7563 0.493774 19.1087 0.668774 19.4662C0.837524 19.8087 1.06877 20.21 1.34752 20.6912L1.37877 20.7463C1.65627 21.2275 1.88877 21.6287 2.10127 21.9463C2.32252 22.275 2.56002 22.5713 2.87252 22.8088C3.23054 23.0838 3.63923 23.2857 4.07526 23.4028C4.51129 23.5199 4.96612 23.5499 5.41377 23.4913C5.88377 23.4288 6.30877 23.2413 6.75377 23.005C6.91403 22.9154 7.09437 22.8678 7.27797 22.8668C7.46157 22.8657 7.64246 22.9111 7.80377 22.9987C7.96167 23.0936 8.09253 23.2275 8.18381 23.3875C8.27508 23.5475 8.32371 23.7283 8.32502 23.9125C8.34377 24.415 8.39252 24.8775 8.57502 25.315C8.74764 25.7322 9.00074 26.1113 9.31988 26.4306C9.63902 26.75 10.018 27.0034 10.435 27.1763C10.7975 27.3263 11.1725 27.385 11.5688 27.4113C11.9488 27.4375 12.4125 27.4375 12.9688 27.4375H13.0313C13.5875 27.4375 14.0513 27.4375 14.4313 27.4125C14.8288 27.385 15.2025 27.3263 15.565 27.175C15.9822 27.0024 16.3613 26.7493 16.6807 26.4301C17 26.111 17.2534 25.7321 17.4263 25.315C17.6075 24.8775 17.6563 24.415 17.6763 23.9125C17.6783 23.7286 17.7269 23.5481 17.8177 23.3881C17.9084 23.2281 18.0382 23.0937 18.195 22.9975C18.3566 22.9098 18.5378 22.8645 18.7216 22.8658C18.9055 22.8671 19.086 22.915 19.2463 23.005C19.6913 23.24 20.1163 23.4287 20.5863 23.49C21.49 23.6092 22.4041 23.3647 23.1275 22.81C23.44 22.57 23.6775 22.275 23.8988 21.9463C24.1113 21.6287 24.3438 21.2275 24.6213 20.7463L24.6525 20.6912C24.9313 20.21 25.1625 19.8087 25.33 19.4662C25.505 19.1087 25.6425 18.755 25.6925 18.3662C25.8118 17.4625 25.5672 16.5484 25.0125 15.825C24.7238 15.4488 24.3475 15.175 23.9225 14.9075C23.7642 14.8136 23.6323 14.6812 23.5392 14.5224C23.4461 14.3637 23.3948 14.184 23.39 14C23.39 13.6525 23.58 13.3075 23.9225 13.0925C24.3475 12.825 24.7225 12.5512 25.0125 12.175C25.2874 11.8169 25.489 11.4082 25.6059 10.9721C25.7228 10.5361 25.7526 10.0813 25.6938 9.63375C25.6349 9.2495 25.5124 8.87774 25.3313 8.53375C25.1178 8.11847 24.8914 7.70994 24.6525 7.30875L24.6213 7.25375C24.393 6.84635 24.152 6.44616 23.8988 6.05375C23.6913 5.72545 23.4307 5.43397 23.1275 5.19125C22.7695 4.91618 22.3608 4.71432 21.9248 4.59722C21.4888 4.48012 21.0339 4.45005 20.5863 4.50875C20.1163 4.57125 19.6913 4.75875 19.2463 4.995C19.086 5.08459 18.9057 5.13215 18.7221 5.13325C18.5385 5.13434 18.3576 5.08893 18.1963 5.00125C18.0392 4.90547 17.909 4.7714 17.8178 4.6116C17.7267 4.45179 17.6775 4.27146 17.675 4.0875C17.6563 3.585 17.6075 3.1225 17.425 2.685C17.2524 2.26781 16.9993 1.88871 16.6802 1.56936C16.361 1.25 15.9821 0.996642 15.565 0.82375C15.2025 0.67375 14.8275 0.615 14.4313 0.58875C14.0513 0.5625 13.5875 0.5625 13.0313 0.5625H12.9688ZM11.1525 2.55625C11.2488 2.51625 11.395 2.48 11.6963 2.45875C12.005 2.4375 12.405 2.4375 13 2.4375C13.595 2.4375 13.995 2.4375 14.3038 2.45875C14.605 2.48 14.7513 2.51625 14.8475 2.55625C15.2313 2.715 15.535 3.01875 15.6938 3.4025C15.7438 3.5225 15.785 3.71125 15.8013 4.1575C15.8388 5.1475 16.35 6.10125 17.2575 6.625C18.165 7.14875 19.2463 7.115 20.1225 6.6525C20.5175 6.44375 20.7013 6.385 20.8313 6.36875C21.242 6.31448 21.6574 6.42554 21.9863 6.6775C22.0688 6.74125 22.1738 6.85 22.3425 7.1C22.5163 7.3575 22.7163 7.70375 23.0138 8.21875C23.3113 8.73375 23.51 9.08125 23.6463 9.35875C23.78 9.63 23.8213 9.775 23.8338 9.87875C23.888 10.2895 23.777 10.7049 23.525 11.0337C23.445 11.1375 23.3025 11.2675 22.925 11.505C22.085 12.0325 21.515 12.9525 21.515 14C21.515 15.0475 22.085 15.9675 22.925 16.495C23.3025 16.7325 23.445 16.8625 23.525 16.9662C23.7775 17.295 23.8875 17.71 23.8338 18.1213C23.8213 18.225 23.7788 18.3713 23.6463 18.6413C23.51 18.92 23.3113 19.2663 23.0138 19.7812C22.7163 20.2962 22.515 20.6425 22.3425 20.9C22.1738 21.15 22.0688 21.2587 21.9863 21.3225C21.6574 21.5745 21.242 21.6855 20.8313 21.6312C20.7013 21.615 20.5188 21.5562 20.1225 21.3475C19.2475 20.885 18.165 20.85 17.2575 21.3738C16.35 21.8975 15.8388 22.8525 15.8013 23.8425C15.785 24.2888 15.7438 24.4775 15.6938 24.5975C15.6152 24.7872 15.5001 24.9597 15.3549 25.1049C15.2097 25.2501 15.0373 25.3652 14.8475 25.4438C14.7513 25.4838 14.605 25.52 14.3038 25.5413C13.995 25.5625 13.595 25.5625 13 25.5625C12.405 25.5625 12.005 25.5625 11.6963 25.5413C11.395 25.52 11.2488 25.4838 11.1525 25.4438C10.9628 25.3652 10.7904 25.2501 10.6452 25.1049C10.5 24.9597 10.3848 24.7872 10.3063 24.5975C10.2563 24.4775 10.215 24.2888 10.1988 23.8425C10.1613 22.8525 9.65002 21.8988 8.74252 21.375C7.83502 20.8512 6.75377 20.885 5.87752 21.3475C5.48252 21.5562 5.29877 21.615 5.16877 21.6312C4.75807 21.6855 4.34262 21.5745 4.01377 21.3225C3.93127 21.2587 3.82627 21.15 3.65752 20.9C3.42238 20.534 3.19852 20.1609 2.98627 19.7812C2.68877 19.2663 2.49002 18.9188 2.35377 18.6413C2.22002 18.37 2.17877 18.225 2.16627 18.1213C2.112 17.7105 2.22306 17.2951 2.47502 16.9662C2.55502 16.8625 2.69752 16.7325 3.07502 16.495C3.91502 15.9675 4.48502 15.0475 4.48502 14C4.48502 12.9525 3.91502 12.0325 3.07502 11.505C2.69752 11.2675 2.55502 11.1375 2.47502 11.0337C2.22306 10.7049 2.112 10.2895 2.16627 9.87875C2.17877 9.775 2.22127 9.62875 2.35377 9.35875C2.49002 9.08 2.68877 8.73375 2.98627 8.21875C3.28377 7.70375 3.48502 7.3575 3.65752 7.1C3.82627 6.85 3.93127 6.74125 4.01377 6.6775C4.34262 6.42554 4.75807 6.31448 5.16877 6.36875C5.29877 6.385 5.48127 6.44375 5.87752 6.6525C6.75252 7.115 7.83502 7.15 8.74252 6.625C9.65002 6.10125 10.1613 5.1475 10.1988 4.1575C10.215 3.71125 10.2563 3.5225 10.3063 3.4025C10.465 3.01875 10.7688 2.715 11.1525 2.55625Z" fill="white"/>
</svg>`}
              width={20}
              height={20}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* Vehicle Types Section */}
        <View style={styles.sectionContainer}>
          <Text style={styles.campusTitle}>Foundation University Main Campus</Text>
          <Text style={styles.sectionTitle}>Vehicle Types</Text>
          <View style={styles.vehicleTypesContainer}>
            {vehicleTypes.map(renderVehicleTypeCard)}
          </View>
        </View>

        {/* Parking Slots Section */}
        <View style={styles.sectionContainer}>
          <View style={styles.parkingSlotsHeader}>
            <View>
              <Text style={styles.campusTitle}>Foundation University Main Campus</Text>
              <Text style={styles.sectionTitle}>Parking Slots</Text>
              <Text style={styles.floorText}>Floor 1 - Parking</Text>
            </View>
            <View style={styles.controlsContainer}>
              <View style={styles.viewModeControls}>
                <TouchableOpacity
                  style={[styles.controlButton, viewMode === 'list' && styles.activeControl]}
                  onPress={() => setViewMode('list')}
                >
                  <SvgXml 
                    xml={viewMode === 'list' ? 
                      `<svg width="22" height="17" viewBox="0 0 22 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20.3357 0H0.813429C0.597694 0 0.390795 0.0857005 0.238248 0.238248C0.0857003 0.390796 0 0.597694 0 0.813429V14.6417C0 15.0732 0.171401 15.487 0.476496 15.7921C0.781591 16.0972 1.19539 16.2686 1.62686 16.2686H19.5223C19.9538 16.2686 20.3676 16.0972 20.6727 15.7921C20.9778 15.487 21.1492 15.0732 21.1492 14.6417V0.813429C21.1492 0.597694 21.0635 0.390796 20.9109 0.238248C20.7584 0.0857005 20.5515 0 20.3357 0ZM1.62686 6.50743H5.694V9.76115H1.62686V6.50743ZM7.32086 6.50743H19.5223V9.76115H7.32086V6.50743ZM19.5223 1.62686V4.88057H1.62686V1.62686H19.5223ZM1.62686 11.388H5.694V14.6417H1.62686V11.388ZM19.5223 14.6417H7.32086V11.388H19.5223V14.6417Z" fill="white"/>
</svg>` : 
                      `<svg width="22" height="17" viewBox="0 0 22 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20.7364 0.423828H1.21406C0.998329 0.423828 0.79143 0.509529 0.638883 0.662076C0.486335 0.814624 0.400635 1.02152 0.400635 1.23726V15.0655C0.400635 15.497 0.572035 15.9108 0.87713 16.2159C1.18223 16.521 1.59602 16.6924 2.02749 16.6924H19.9229C20.3544 16.6924 20.7682 16.521 21.0733 16.2159C21.3784 15.9108 21.5498 15.497 21.5498 15.0655V1.23726C21.5498 1.02152 21.4641 0.814624 21.3115 0.662076C21.159 0.509529 20.9521 0.423828 20.7364 0.423828ZM2.02749 6.93126H6.09464V10.185H2.02749V6.93126ZM7.7215 6.93126H19.9229V10.185H7.7215V6.93126ZM19.9229 2.05069V5.3044H2.02749V2.05069H19.9229ZM2.02749 11.8118H6.09464V15.0655H2.02749V11.8118ZM19.9229 15.0655H7.7215V11.8118H19.9229V15.0655Z" fill="#383838"/>
</svg>`}
                    width={24}
                    height={24}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.controlButton, viewMode === 'grid' && styles.activeControl]}
                  onPress={() => setViewMode('grid')}
                >
                  <SvgXml 
                    xml={viewMode === 'grid' ? 
                      `<svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M7.10033 11.6426C7.67562 11.6426 8.22735 11.8711 8.63414 12.2779C9.04094 12.6847 9.26947 13.2364 9.26947 13.8117V18.15C9.26947 18.7253 9.04094 19.2771 8.63414 19.6838C8.22735 20.0906 7.67562 20.3192 7.10033 20.3192H2.76204C2.18675 20.3192 1.63502 20.0906 1.22822 19.6838C0.82143 19.2771 0.592896 18.7253 0.592896 18.15V13.8117C0.592896 13.2364 0.82143 12.6847 1.22822 12.2779C1.63502 11.8711 2.18675 11.6426 2.76204 11.6426H7.10033ZM17.946 11.6426C18.4933 11.6424 19.0204 11.8491 19.4217 12.2212C19.8229 12.5933 20.0687 13.1033 20.1098 13.6491L20.1152 13.8117V18.15C20.1154 18.6973 19.9087 19.2244 19.5366 19.6256C19.1645 20.0269 18.6544 20.2727 18.1087 20.3138L17.946 20.3192H13.6078C13.0605 20.3193 12.5334 20.1127 12.1321 19.7406C11.7309 19.3685 11.4851 18.8584 11.444 18.3127L11.4386 18.15V13.8117C11.4384 13.2645 11.6451 12.7374 12.0172 12.3361C12.3893 11.9349 12.8994 11.6891 13.4451 11.648L13.6078 11.6426H17.946ZM7.10033 13.8117H2.76204V18.15H7.10033V13.8117ZM17.946 13.8117H13.6078V18.15H17.946V13.8117ZM17.946 0.796875C18.4933 0.796702 19.0204 1.00338 19.4217 1.37549C19.8229 1.7476 20.0687 2.25763 20.1098 2.80333L20.1152 2.96602V7.30431C20.1154 7.85156 19.9087 8.37865 19.5366 8.77992C19.1645 9.18119 18.6544 9.42698 18.1087 9.46803L17.946 9.47345H13.6078C13.0605 9.47363 12.5334 9.26694 12.1321 8.89484C11.7309 8.52273 11.4851 8.0127 11.444 7.46699L11.4386 7.30431V2.96602C11.4384 2.41877 11.6451 1.89168 12.0172 1.49041C12.3893 1.08914 12.8994 0.843342 13.4451 0.802298L13.6078 0.796875H17.946ZM7.10033 0.796875C7.64758 0.796702 8.17467 1.00338 8.57594 1.37549C8.97721 1.7476 9.22301 2.25763 9.26405 2.80333L9.26947 2.96602V7.30431C9.26965 7.85156 9.06296 8.37865 8.69086 8.77992C8.31875 9.18119 7.80872 9.42698 7.26301 9.46803L7.10033 9.47345H2.76204C2.21479 9.47363 1.6877 9.26694 1.28643 8.89484C0.885156 8.52273 0.639362 8.0127 0.598319 7.46699L0.592896 7.30431V2.96602C0.592722 2.41877 0.799405 1.89168 1.17151 1.49041C1.54362 1.08914 2.05365 0.843342 2.59935 0.802298L2.76204 0.796875H7.10033ZM17.946 2.96602H13.6078V7.30431H17.946V2.96602ZM7.10033 2.96602H2.76204V7.30431H7.10033V2.96602Z" fill="white"/>
</svg>` : 
                      darkGridIconSvg}
                    width={24}
                    height={24}
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.vehicleTypeFilters}>
                {vehicleTypes.map((type) => (
                  <TouchableOpacity
                    key={type.id}
                    style={[
                      styles.filterButton,
                      selectedVehicleType === type.id && styles.activeFilter
                    ]}
                    onPress={() => setSelectedVehicleType(type.id)}
                  >
                    <SvgXml 
                      xml={
                        type.id === 'all' ? (selectedVehicleType === 'all' ? 
                          `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M6.76116 11.0994C7.33645 11.0994 7.88818 11.3279 8.29497 11.7347C8.70177 12.1415 8.9303 12.6932 8.9303 13.2685V17.6068C8.9303 18.1821 8.70177 18.7338 8.29497 19.1406C7.88818 19.5474 7.33645 19.776 6.76116 19.776H2.42287C1.84757 19.776 1.29584 19.5474 0.889051 19.1406C0.482257 18.7338 0.253723 18.1821 0.253723 17.6068V13.2685C0.253723 12.6932 0.482257 12.1415 0.889051 11.7347C1.29584 11.3279 1.84757 11.0994 2.42287 11.0994H6.76116ZM17.6069 11.0994C18.1541 11.0992 18.6812 11.3059 19.0825 11.678C19.4838 12.0501 19.7296 12.5601 19.7706 13.1058L19.776 13.2685V17.6068C19.7762 18.1541 19.5695 18.6812 19.1974 19.0824C18.8253 19.4837 18.3153 19.7295 17.7696 19.7705L17.6069 19.776H13.2686C12.7213 19.7761 12.1942 19.5695 11.793 19.1973C11.3917 18.8252 11.1459 18.3152 11.1049 17.7695L11.0994 17.6068V13.2685C11.0993 12.7213 11.306 12.1942 11.6781 11.7929C12.0502 11.3916 12.5602 11.1458 13.1059 11.1048L13.2686 11.0994H17.6069ZM6.76116 13.2685H2.42287V17.6068H6.76116V13.2685ZM17.6069 13.2685H13.2686V17.6068H17.6069V13.2685ZM17.6069 0.253662C18.1541 0.253489 18.6812 0.460172 19.0825 0.832278C19.4838 1.20438 19.7296 1.71441 19.7706 2.26012L19.776 2.42281V6.76109C19.7762 7.30834 19.5695 7.83544 19.1974 8.23671C18.8253 8.63798 18.3153 8.88377 17.7696 8.92482L17.6069 8.93024H13.2686C12.7213 8.93041 12.1942 8.72373 11.793 8.35162C11.3917 7.97952 11.1459 7.46949 11.1049 6.92378L11.0994 6.76109V2.42281C11.0993 1.87556 11.306 1.34847 11.6781 0.947194C12.0502 0.545923 12.5602 0.300129 13.1059 0.259085L13.2686 0.253662H17.6069ZM6.76116 0.253662C7.3084 0.253489 7.8355 0.460172 8.23677 0.832278C8.63804 1.20438 8.88383 1.71441 8.92488 2.26012L8.9303 2.42281V6.76109C8.93047 7.30834 8.72379 7.83544 8.35168 8.23671C7.97958 8.63798 7.46955 8.88377 6.92384 8.92482L6.76116 8.93024H2.42287C1.87562 8.93041 1.34853 8.72373 0.947255 8.35162C0.545984 7.97952 0.30019 7.46949 0.259146 6.92378L0.253723 6.76109V2.42281C0.25355 1.87556 0.460233 1.34847 0.832339 0.947194C1.20445 0.545923 1.71447 0.300129 2.26018 0.259085L2.42287 0.253662H6.76116ZM17.6069 2.42281H13.2686V6.76109H17.6069V2.42281ZM6.76116 2.42281H2.42287V6.76109H6.76116V2.42281Z" fill="white"/>
</svg>` : darkGridIconSvg) :
                        type.id === 'car' ? (selectedVehicleType === 'car' ? 
                          `<svg width="28" height="24" viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M18.9377 0.984619C19.6776 0.984644 20.4028 1.19067 21.0322 1.57961C21.6616 1.96855 22.1703 2.52504 22.5012 3.18676L24.3421 6.86718C24.6662 6.73436 24.985 6.59091 25.2984 6.43684C25.6137 6.27938 25.9786 6.25361 26.3129 6.3652C26.6471 6.47679 26.9234 6.7166 27.0808 7.03187C27.2383 7.34714 27.2641 7.71205 27.1525 8.04632C27.0409 8.38059 26.8011 8.65685 26.4858 8.8143C26.1666 8.95639 25.8456 9.09453 25.5229 9.2287L26.7993 11.7828C27.0763 12.3366 27.2205 12.9473 27.2203 13.5666V16.9229C27.2203 17.4835 27.102 18.0378 26.8731 18.5496C26.6442 19.0613 26.31 19.519 25.8921 19.8927V21.5716C25.8921 22.1 25.6822 22.6067 25.3086 22.9803C24.935 23.354 24.4282 23.5639 23.8998 23.5639C23.3714 23.5639 22.8647 23.354 22.4911 22.9803C22.1174 22.6067 21.9075 22.1 21.9075 21.5716V20.9075H5.96926V21.5716C5.96926 22.1 5.75936 22.6067 5.38573 22.9803C5.0121 23.354 4.50536 23.5639 3.97697 23.5639C3.44858 23.5639 2.94184 23.354 2.56821 22.9803C2.19459 22.6067 1.98468 22.1 1.98468 21.5716V19.8927C1.16918 19.1622 0.656494 18.1023 0.656494 16.9229V13.5652C0.656742 12.9469 0.80089 12.3371 1.07753 11.7841L2.3433 9.24995C2.02276 9.11536 1.70621 8.97059 1.39364 8.81563C1.07996 8.65613 0.841524 8.37975 0.729721 8.04608C0.617918 7.71241 0.641705 7.34817 0.795954 7.03187C0.873864 6.87572 0.981784 6.73644 1.11355 6.62201C1.24531 6.50759 1.39833 6.42025 1.56386 6.36499C1.7294 6.30973 1.9042 6.28763 2.07827 6.29996C2.25235 6.31229 2.42229 6.3588 2.57839 6.43684C2.89272 6.5918 3.21149 6.73524 3.53468 6.86718L5.37556 3.18809C5.70634 2.52612 6.21493 1.96936 6.84433 1.58017C7.47374 1.19099 8.19908 0.984768 8.93909 0.984619H18.9377ZM7.96154 12.9383C7.43316 12.9383 6.92641 13.1482 6.55278 13.5219C6.17916 13.8955 5.96926 14.4022 5.96926 14.9306C5.96926 15.459 6.17916 15.9658 6.55278 16.3394C6.92641 16.713 7.43316 16.9229 7.96154 16.9229C8.48993 16.9229 8.99668 16.713 9.3703 16.3394C9.74393 15.9658 9.95383 15.459 9.95383 14.9306C9.95383 14.4022 9.74393 13.8955 9.3703 13.5219C8.99668 13.1482 8.48993 12.9383 7.96154 12.9383ZM19.9153 12.9383C19.3869 12.9383 18.8801 13.1482 18.5065 13.5219C18.1329 13.8955 17.923 14.4022 17.923 14.9306C17.923 15.459 18.1329 15.9658 18.5065 16.3394C18.8801 16.713 19.3869 16.9229 19.9153 16.9229C20.4436 16.9229 20.9504 16.713 21.324 16.3394C21.6976 15.9658 21.9075 15.459 21.9075 14.9306C21.9075 14.4022 21.6976 13.8955 21.324 13.5219C20.9504 13.1482 20.4436 12.9383 19.9153 12.9383ZM18.9377 3.641H8.93909C8.72048 3.64097 8.50524 3.6949 8.31247 3.798C8.1197 3.9011 7.95536 4.0502 7.83404 4.23205L7.75169 4.37549L6.06489 7.74644C8.12093 8.36272 10.8915 8.95376 13.9384 8.95376C16.7834 8.95376 19.3853 8.43843 21.3896 7.86863L21.8106 7.74644L20.1251 4.37549C20.0274 4.18 19.8829 4.01165 19.7045 3.88538C19.5261 3.75911 19.3193 3.67882 19.1024 3.65163L18.939 3.641H18.9377Z" fill="white"/>
</svg>` : carIconSvg) :
                        type.id === 'motorcycle' ? (selectedVehicleType === 'motorcycle' ? 
                          `<svg width="32" height="22" viewBox="0 0 32 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M25.8999 9.60238H25.6895L25.2537 8.13306C25.4666 8.11439 25.682 8.10318 25.8999 8.10318C26.2962 8.10318 26.6763 7.94575 26.9565 7.66553C27.2367 7.38531 27.3941 7.00525 27.3941 6.60896C27.3941 6.21267 27.2367 5.83261 26.9565 5.55239C26.6763 5.27218 26.2962 5.11475 25.8999 5.11475H24.3596L23.3486 1.70171C23.2561 1.39364 23.0667 1.12362 22.8084 0.931814C22.5502 0.740005 22.237 0.636641 21.9154 0.637086H17.9308C17.5345 0.637086 17.1544 0.794512 16.8742 1.07473C16.594 1.35495 16.4366 1.73501 16.4366 2.1313C16.4366 2.52759 16.594 2.90765 16.8742 3.18787C17.1544 3.46809 17.5345 3.62552 17.9308 3.62552H20.7947L21.238 5.11973H18.9269C16.5063 5.11973 14.529 5.695 13.2091 6.78454C12.9919 6.95862 12.7304 7.06858 12.4541 7.10202C12.1777 7.13546 11.8976 7.09105 11.6451 6.9738C10.0102 6.22669 4.52394 3.86085 3.96859 3.62552L3.31239 3.3466C3.31239 3.3466 2.78941 3.12744 2.49057 3.12744C2.14503 3.12739 1.81016 3.24708 1.54295 3.46616C1.27575 3.68523 1.09273 3.99015 1.02505 4.32899C0.957366 4.66783 1.00921 5.01965 1.17176 5.32456C1.3343 5.62948 1.5975 5.86863 1.91654 6.00132C2.13071 6.09222 7.35424 8.3049 10.4087 9.69452C10.9954 9.96032 11.6323 10.0975 12.2764 10.0967C13.3102 10.1002 14.3129 9.74405 15.1129 9.08936C15.8277 8.50039 17.0529 8.15797 18.5857 8.11314C16.9446 9.71806 15.877 11.8183 15.5475 14.09H11.7647C11.401 12.6815 10.5361 11.4539 9.33207 10.6375C8.12806 9.82101 6.66761 9.47169 5.22448 9.65499C3.78135 9.8383 2.45461 10.5416 1.49295 11.6332C0.531287 12.7247 0.000732422 14.1295 0.000732422 15.5842C0.000732422 17.0389 0.531287 18.4437 1.49295 19.5353C2.45461 20.6268 3.78135 21.3301 5.22448 21.5134C6.66761 21.6967 8.12806 21.3474 9.33207 20.531C10.5361 19.7145 11.401 18.487 11.7647 17.0784H16.9346C17.3309 17.0784 17.711 16.921 17.9912 16.6408C18.2714 16.3606 18.4289 15.9805 18.4289 15.5842C18.4293 14.2297 18.798 12.9008 19.4955 11.7397C20.1929 10.5785 21.1929 9.62886 22.3885 8.99224L22.8243 10.4615C21.5866 11.2083 20.6613 12.3783 20.2201 13.755C19.7789 15.1316 19.8515 16.6215 20.4246 17.9486C20.9977 19.2758 22.0323 20.3502 23.3369 20.973C24.6415 21.5958 26.1276 21.7246 27.5199 21.3357C28.9121 20.9468 30.1163 20.0664 30.9092 18.8577C31.7022 17.649 32.0302 16.1938 31.8325 14.7618C31.6348 13.3298 30.9248 12.018 29.834 11.0693C28.7432 10.1207 27.3455 9.59951 25.8999 9.60238ZM5.97707 17.0734H8.5633C8.23438 17.6432 7.72665 18.0884 7.11887 18.3402C6.51109 18.5919 5.83723 18.6361 5.20179 18.4658C4.56635 18.2956 4.00485 17.9204 3.60437 17.3985C3.20389 16.8766 2.98682 16.2371 2.98682 15.5792C2.98682 14.9214 3.20389 14.2819 3.60437 13.76C4.00485 13.2381 4.56635 12.8629 5.20179 12.6926C5.83723 12.5224 6.51109 12.5665 7.11887 12.8183C7.72665 13.07 8.23438 13.5153 8.5633 14.085H5.97707C5.58078 14.085 5.20072 14.2424 4.9205 14.5227C4.64028 14.8029 4.48285 15.1829 4.48285 15.5792C4.48285 15.9755 4.64028 16.3556 4.9205 16.6358C5.20072 16.916 5.58078 17.0734 5.97707 17.0734ZM25.8999 18.5677C25.3161 18.567 24.7453 18.3953 24.258 18.0739C23.7707 17.7524 23.3882 17.2953 23.1577 16.7589C22.9273 16.2225 22.859 15.6304 22.9613 15.0556C23.0636 14.4808 23.332 13.9486 23.7333 13.5247L24.4667 16.0038C24.5583 16.3128 24.7474 16.584 25.0056 16.7767C25.2639 16.9695 25.5776 17.0736 25.8999 17.0734C26.0436 17.0731 26.1866 17.0526 26.3245 17.0124C26.5128 16.9567 26.6882 16.8645 26.8408 16.741C26.9934 16.6174 27.1201 16.4651 27.2138 16.2925C27.3075 16.12 27.3662 15.9307 27.3867 15.7355C27.4072 15.5402 27.389 15.3428 27.3331 15.1546L26.5972 12.6742C27.3079 12.8458 27.9311 13.2719 28.3488 13.8719C28.7665 14.472 28.9497 15.2043 28.8638 15.9304C28.7779 16.6564 28.4288 17.3258 27.8826 17.8118C27.3364 18.2978 26.631 18.5667 25.8999 18.5677Z" fill="white"/>
</svg>` : `<svg width="33" height="22" viewBox="0 0 33 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M26.3601 9.5212H26.1496L25.7138 8.05189C25.9268 8.03321 26.1422 8.022 26.3601 8.022C26.7564 8.022 27.1364 7.86458 27.4166 7.58436C27.6969 7.30414 27.8543 6.92408 27.8543 6.52779C27.8543 6.1315 27.6969 5.75144 27.4166 5.47122C27.1364 5.191 26.7564 5.03357 26.3601 5.03357H24.8198L23.8087 1.62054C23.7162 1.31246 23.5268 1.04245 23.2686 0.850637C23.0104 0.658828 22.6972 0.555464 22.3755 0.55591H18.3909C17.9946 0.55591 17.6146 0.713335 17.3344 0.993555C17.0541 1.27377 16.8967 1.65383 16.8967 2.05012C16.8967 2.44641 17.0541 2.82647 17.3344 3.10669C17.6146 3.38691 17.9946 3.54434 18.3909 3.54434H21.2548L21.6981 5.03855H19.3871C16.9664 5.03855 14.9891 5.61383 13.6692 6.70336C13.452 6.87744 13.1905 6.9874 12.9142 7.02084C12.6379 7.05428 12.3577 7.00987 12.1053 6.89263C10.4703 6.14552 4.98409 3.77968 4.42874 3.54434L3.77253 3.26542C3.77253 3.26542 3.24955 3.04627 2.95071 3.04627C2.60518 3.04621 2.2703 3.16591 2.0031 3.38498C1.73589 3.60406 1.55287 3.90897 1.48519 4.24781C1.41751 4.58665 1.46936 4.93847 1.6319 5.24339C1.79445 5.5483 2.05764 5.78746 2.37668 5.92014C2.59085 6.01104 7.81438 8.22372 10.8688 9.61334C11.4556 9.87914 12.0924 10.0163 12.7366 10.0155C13.7703 10.019 14.7731 9.66288 15.5731 9.00818C16.2878 8.41921 17.5131 8.07679 19.0459 8.03196C17.4047 9.63689 16.3371 11.7371 16.0077 14.0088H12.2248C11.8611 12.6003 10.9962 11.3727 9.79221 10.5563C8.58821 9.73983 7.12776 9.39052 5.68463 9.57382C4.24149 9.75712 2.91475 10.4605 1.95309 11.552C0.991431 12.6435 0.460876 14.0483 0.460876 15.503C0.460876 16.9578 0.991431 18.3626 1.95309 19.4541C2.91475 20.5456 4.24149 21.249 5.68463 21.4323C7.12776 21.6156 8.58821 21.2662 9.79221 20.4498C10.9962 19.6333 11.8611 18.4058 12.2248 16.9973H17.3948C17.7911 16.9973 18.1711 16.8398 18.4514 16.5596C18.7316 16.2794 18.889 15.8993 18.889 15.503C18.8895 14.1485 19.2581 12.8196 19.9556 11.6585C20.6531 10.4974 21.6531 9.54768 22.8487 8.91106L23.2845 10.3804C22.0467 11.1271 21.1215 12.2972 20.6803 13.6738C20.239 15.0504 20.3117 16.5403 20.8848 17.8674C21.4578 19.1946 22.4925 20.2691 23.7971 20.8918C25.1016 21.5146 26.5877 21.6435 27.98 21.2545C29.3723 20.8656 30.5764 19.9852 31.3694 18.7765C32.1623 17.5678 32.4903 16.1126 32.2926 14.6806C32.0949 13.2486 31.3849 11.9368 30.2941 10.9881C29.2033 10.0395 27.8057 9.51833 26.3601 9.5212ZM6.43721 16.9923H9.02345C8.69452 17.562 8.18679 18.0073 7.57902 18.259C6.97124 18.5108 6.29737 18.5549 5.66193 18.3847C5.02649 18.2144 4.46499 17.8392 4.06451 17.3173C3.66404 16.7954 3.44696 16.1559 3.44696 15.4981C3.44696 14.8402 3.66404 14.2007 4.06451 13.6788C4.46499 13.1569 5.02649 12.7817 5.66193 12.6115C6.29737 12.4412 6.97124 12.4854 7.57902 12.7371C8.18679 12.9889 8.69452 13.4341 9.02345 14.0038H6.43721C6.04092 14.0038 5.66086 14.1613 5.38064 14.4415C5.10042 14.7217 4.943 15.1018 4.943 15.4981C4.943 15.8943 5.10042 16.2744 5.38064 16.5546C5.66086 16.8348 6.04092 16.9923 6.43721 16.9923ZM26.3601 18.4865C25.7763 18.4858 25.2055 18.3141 24.7181 17.9927C24.2308 17.6712 23.8483 17.2141 23.6179 16.6777C23.3874 16.1413 23.3191 15.5492 23.4214 14.9744C23.5237 14.3997 23.7921 13.8675 24.1935 13.4435L24.9269 15.9227C25.0185 16.2317 25.2075 16.5028 25.4658 16.6955C25.7241 16.8883 26.0378 16.9924 26.3601 16.9923C26.5038 16.992 26.6467 16.9714 26.7847 16.9313C26.9729 16.8756 27.1484 16.7833 27.3009 16.6598C27.4535 16.5363 27.5803 16.3839 27.6739 16.2114C27.7676 16.0388 27.8264 15.8495 27.8468 15.6543C27.8673 15.459 27.8491 15.2617 27.7933 15.0735L27.0574 12.5931C27.7681 12.7646 28.3912 13.1907 28.8089 13.7908C29.2266 14.3908 29.4098 15.1232 29.3239 15.8492C29.238 16.5752 28.8889 17.2446 28.3428 17.7306C27.7966 18.2166 27.0912 18.4855 26.3601 18.4865Z" fill="#383838"/>
</svg>`) :
                        (selectedVehicleType === 'ebike' ? 
                          `<svg width="30" height="27" viewBox="0 0 30 27" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.64089 15.5947C6.69165 15.5947 7.71882 15.9063 8.5925 16.4901C9.46618 17.0739 10.1471 17.9036 10.5492 18.8744C10.9514 19.8452 11.0566 20.9134 10.8516 21.944C10.6466 22.9745 10.1406 23.9212 9.39758 24.6642C8.65458 25.4072 7.70793 25.9132 6.67736 26.1182C5.64678 26.3232 4.57856 26.218 3.60778 25.8158C2.637 25.4137 1.80726 24.7328 1.22349 23.8591C0.639713 22.9854 0.328125 21.9583 0.328125 20.9075L0.334766 20.6419C0.402918 19.2805 0.991695 17.9974 1.97932 17.058C2.96694 16.1186 4.27784 15.5947 5.64089 15.5947ZM24.2356 15.5947C25.2863 15.5947 26.3135 15.9063 27.1872 16.4901C28.0609 17.0739 28.7418 17.9036 29.1439 18.8744C29.546 19.8452 29.6512 20.9134 29.4462 21.944C29.2412 22.9745 28.7353 23.9212 27.9922 24.6642C27.2492 25.4072 26.3026 25.9132 25.272 26.1182C24.2415 26.3232 23.1732 26.218 22.2025 25.8158C21.2317 25.4137 20.4019 24.7328 19.8182 23.8591C19.2344 22.9854 18.9228 21.9583 18.9228 20.9075L18.9294 20.6419C18.9976 19.2805 19.5864 17.9974 20.574 17.058C21.5616 16.1186 22.8725 15.5947 24.2356 15.5947Z" fill="white"/>
<path d="M18.6996 6.88843L20.9615 10.282H24.2355C24.5608 10.282 24.8748 10.4014 25.1179 10.6176C25.361 10.8338 25.5163 11.1317 25.5544 11.4547L25.5637 11.6101C25.5637 11.9624 25.4237 12.3002 25.1747 12.5493C24.9256 12.7984 24.5877 12.9383 24.2355 12.9383H20.2509C20.0323 12.9384 19.8171 12.8844 19.6243 12.7813C19.4315 12.6782 19.2672 12.5291 19.1459 12.3473L17.2917 9.56739L12.9419 13.0472L15.8772 15.9825C16.0839 16.1895 16.2165 16.4589 16.2544 16.7489L16.2663 16.9229V22.2357C16.2663 22.5879 16.1264 22.9258 15.8773 23.1748C15.6282 23.4239 15.2904 23.5639 14.9381 23.5639C14.5859 23.5639 14.2481 23.4239 13.999 23.1748C13.7499 22.9258 13.61 22.5879 13.61 22.2357V17.4741L10.0145 13.8774C9.7682 13.6307 9.62874 13.297 9.62625 12.9484C9.62377 12.5997 9.75846 12.2641 10.0013 12.0139L10.1235 11.901L16.7644 6.58826C16.9082 6.47317 17.0743 6.38924 17.2522 6.34179C17.4302 6.29435 17.616 6.28442 17.798 6.31265C17.98 6.34088 18.1541 6.40664 18.3093 6.50576C18.4645 6.60488 18.5974 6.7352 18.6996 6.88843ZM21.5791 0.984619C22.1045 0.984619 22.6181 1.14041 23.0549 1.4323C23.4917 1.72419 23.8322 2.13906 24.0333 2.62445C24.2343 3.10984 24.2869 3.64395 24.1844 4.15924C24.0819 4.67452 23.8289 5.14784 23.4574 5.51935C23.0859 5.89085 22.6126 6.14384 22.0973 6.24634C21.582 6.34884 21.0479 6.29623 20.5625 6.09518C20.0772 5.89412 19.6623 5.55365 19.3704 5.11681C19.0785 4.67997 18.9227 4.16638 18.9227 3.641L18.9294 3.44177C18.9796 2.77349 19.2806 2.14889 19.772 1.6932C20.2634 1.23752 20.9089 0.984407 21.5791 0.984619Z" fill="white"/>
</svg>` : darkBikeIconSvg)
                      }
                      width={24}
                      height={24}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

          {/* Parking Slots Grid/List */}
          <View style={styles.parkingSlotsContainer}>
            {viewMode === 'list' 
              ? ['A', 'B', 'C'].map(renderSectionList)
              : ['A', 'B', 'C'].map(renderSection)
            }
          </View>

          {/* Status Legend */}
          <View style={styles.statusLegend}>
            <View style={styles.legendRow}>
            <Text style={styles.legendTitle}>Status Legend:</Text>
            <View style={styles.legendItems}>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#60FF84' }]} />
                <Text style={styles.legendText}>Available</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#FF6C6C' }]} />
                <Text style={styles.legendText}>Occupied</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#FFF9A6' }]} />
                <Text style={styles.legendText}>Reserved</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity 
        style={styles.fab} 
        onPress={handleScanPress}
        activeOpacity={0.8}
      >
        <SvgXml 
          xml={`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.333313 10.3333H10.3333V0.333252H0.333313V10.3333ZM3.66665 3.66659H6.99998V6.99992H3.66665V3.66659ZM0.333313 23.6666H10.3333V13.6666H0.333313V23.6666ZM3.66665 16.9999H6.99998V20.3333H3.66665V16.9999ZM23.6666 0.333252H13.6666V10.3333H23.6666V0.333252ZM20.3333 6.99992H17V3.66659H20.3333V6.99992ZM13.6833 13.6666H17.0166V16.9999H13.6833V13.6666ZM17.0166 16.9999H20.35V20.3333H17.0166V16.9999ZM20.35 20.3333H23.6833V23.6666H20.35V20.3333ZM20.35 13.6666H23.6833V16.9999H20.35V13.6666Z" fill="white"/>
</svg>`}
          width={24}
          height={24}
        />
      </TouchableOpacity>

      {/* Activity History Modal */}
      <Modal
        visible={showActivityModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowActivityModal(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          {/* Modal Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Activity History</Text>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setShowActivityModal(false)}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Filter Section */}
          <View style={styles.filterSection}>
            <View style={styles.filterRow}>
              <View style={styles.dropdownContainer}>
                <Text style={styles.filterLabel}>Filter By Status</Text>
                <View style={styles.dropdown}>
                  <Text style={styles.dropdownText}>All</Text>
                  <Text style={styles.dropdownArrow}>▼</Text>
                </View>
              </View>
              <View style={styles.searchContainer}>
                <TextInput
                  style={styles.searchInput}
                  placeholder="User"
                  placeholderTextColor="#999"
                />
              </View>
            </View>
          </View>

          {/* Activity Table */}
          <View style={styles.tableContainer}>
            {/* Fixed Header */}
            <View style={styles.tableHeader}>
              <View style={styles.tableHeaderCell}>
                <Text style={styles.tableHeaderText}>Time Stamp</Text>
                <View style={styles.sortIconContainer}>
                  <SvgXml xml={arrowUpSvg} width={12} height={5} style={styles.sortIcon} />
                  <SvgXml xml={arrowDownSvg} width={12} height={5} style={styles.sortIcon} />
                </View>
              </View>
              <View style={styles.tableHeaderCell}>
                <Text style={styles.tableHeaderText}>Action</Text>
                <View style={styles.sortIconContainer}>
                  <SvgXml xml={arrowUpSvg} width={12} height={5} style={styles.sortIcon} />
                  <SvgXml xml={arrowDownSvg} width={12} height={5} style={styles.sortIcon} />
                </View>
              </View>
              <View style={styles.tableHeaderCell}>
                <Text style={styles.tableHeaderText}>Actor</Text>
                <View style={styles.sortIconContainer}>
                  <SvgXml xml={arrowUpSvg} width={12} height={5} style={styles.sortIcon} />
                  <SvgXml xml={arrowDownSvg} width={12} height={5} style={styles.sortIcon} />
                </View>
              </View>
              <View style={styles.tableHeaderCell}>
                <Text style={styles.tableHeaderText}>Affected Entity</Text>
                <View style={styles.sortIconContainer}>
                  <SvgXml xml={arrowUpSvg} width={12} height={5} style={styles.sortIcon} />
                  <SvgXml xml={arrowDownSvg} width={12} height={5} style={styles.sortIcon} />
                </View>
              </View>
              <View style={styles.tableHeaderCell}>
                <Text style={styles.tableHeaderText}>User Type</Text>
                <View style={styles.sortIconContainer}>
                  <SvgXml xml={arrowUpSvg} width={12} height={5} style={styles.sortIcon} />
                  <SvgXml xml={arrowDownSvg} width={12} height={5} style={styles.sortIcon} />
                </View>
              </View>
              <View style={styles.tableHeaderCell}>
                <Text style={styles.tableHeaderText}>Activity Type</Text>
                <View style={styles.sortIconContainer}>
                  <SvgXml xml={arrowUpSvg} width={12} height={5} style={styles.sortIcon} />
                  <SvgXml xml={arrowDownSvg} width={12} height={5} style={styles.sortIcon} />
                </View>
              </View>
            </View>

            {/* Scrollable Content */}
            <ScrollView style={styles.tableContent} showsVerticalScrollIndicator={true}>
              {activityRecords.map((record) => (
                <View key={record.id} style={styles.tableRow}>
                  <Text style={styles.tableCell}>{record.timeStamp}</Text>
                  <Text style={styles.tableCell}>{record.action}</Text>
                  <Text style={styles.tableCell}>{record.actor}</Text>
                  <Text style={styles.tableCell}>{record.affectedEntity}</Text>
                  <Text style={styles.tableCell}>{record.userType}</Text>
                  <Text style={styles.tableCell}>{record.activityType}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </SafeAreaView>
      </Modal>


      {/* Attendant Settings Modal */}
      <Modal
        visible={showSettingsModal}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setShowSettingsModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Attendant Settings</Text>
              <TouchableOpacity 
                style={styles.closeButton}
                onPress={() => setShowSettingsModal(false)}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.settingsContent} showsVerticalScrollIndicator={true}>
               {/* Notification Preferences Section */}
               <View style={styles.settingsSection}>
                 <Text style={styles.settingsSectionTitle}>Notification Preferences</Text>
                <Text style={styles.sectionDescription}>
                  These settings control the notifications you receive directly within this dashboard.
                </Text>
                <View style={styles.checkboxRow}>
                  <Text style={styles.checkboxLabel}>New Reservation Alerts (In-app)</Text>
                  <TouchableOpacity 
                    style={[styles.checkbox, notificationAlerts && styles.checkboxChecked]}
                    onPress={() => setNotificationAlerts(!notificationAlerts)}
                  >
                    {notificationAlerts && <Text style={styles.checkmark}>✓</Text>}
                  </TouchableOpacity>
                </View>
              </View>

               {/* Account Information Section */}
               <View style={styles.settingsSection}>
                 <Text style={styles.settingsSectionTitle}>Account Information</Text>
                <View style={styles.accountInfoGrid}>
                  <View style={styles.accountInfoItem}>
                    <Text style={styles.accountLabel}>Attendant ID:</Text>
                    <Text style={styles.accountValue}>ATT001</Text>
                  </View>
                  <View style={styles.accountInfoItem}>
                    <Text style={styles.accountLabel}>Attendant Name:</Text>
                    <Text style={styles.accountValue}>Lucas</Text>
                  </View>
                  <View style={styles.accountInfoItem}>
                    <Text style={styles.accountLabel}>Assigned Area:</Text>
                    <Text style={styles.accountValue}>Floor 1 - Sections A, B, C</Text>
                  </View>
                </View>
                <Text style={styles.adminNote}>
                  * For changes to your Attendant ID or Assigned Zones, please contact your administrator:
                </Text>
                <Text style={styles.adminContact}>Email: admin@tappark.com</Text>
                <Text style={styles.adminContact}>Phone: +63 917 123 4567</Text>
              </View>

               {/* Change Password Section */}
               <View style={styles.changePasswordSection}>
                 <Text style={styles.settingsSectionTitle}>Change Password</Text>
                <Text style={styles.sectionDescription}>
                  To change your password, please use the dedicated password management portal or contact your administrator. This feature is handled securely outside of this attendant dashboard.
                </Text>
                <TouchableOpacity style={styles.adminButton} onPress={handleAdminButton}>
                  <Text style={styles.adminButtonText}>Change Password (Admin Only)</Text>
                </TouchableOpacity>
              </View>

              {/* Log Out Button */}
              <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <Text style={styles.logoutButtonText}>Log Out</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Slot Details Modal */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.slotDetailsModal}>
            <Text style={styles.slotDetailsTitle}>
              Slot Details: {selectedSlot?.slotId}
            </Text>
            
            <View style={styles.slotDetailsContent}>
              <View style={styles.slotDetailsColumn}>
                <View style={styles.slotDetailRow}>
                  <Text style={styles.slotDetailLabel}>User/Guest:</Text>
                  <Text style={styles.slotDetailValue}>
                    {selectedSlot?.status === 'available' ? 'N/A' : selectedSlot?.occupantName || 'N/A'}
                  </Text>
                </View>
                <View style={styles.slotDetailRow}>
                  <Text style={styles.slotDetailLabel}>Time In:</Text>
                  <Text style={styles.slotDetailValue}>
                    {selectedSlot?.status === 'available' ? 'N/A' : '10:30 AM'}
                  </Text>
                </View>
                <View style={styles.slotDetailRow}>
                  <Text style={styles.slotDetailLabel}>Duration:</Text>
                  <Text style={styles.slotDetailValue}>
                    {selectedSlot?.status === 'available' ? 'N/A' : '2h 15m'}
                  </Text>
                </View>
              </View>
              
              <View style={styles.slotDetailsColumn}>
                <View style={styles.slotDetailRow}>
                  <Text style={styles.slotDetailLabel}>Plate No.:</Text>
                  <Text style={styles.slotDetailValue}>
                    {selectedSlot?.status === 'available' ? 'N/A' : selectedSlot?.plateNumber || 'N/A'}
                  </Text>
                </View>
                <View style={styles.slotDetailRow}>
                  <Text style={styles.slotDetailLabel}>Vehicle Type:</Text>
                  <Text style={styles.slotDetailValue}>
                    {selectedSlot?.vehicleType || 'N/A'}
                  </Text>
                </View>
                <View style={styles.slotDetailRow}>
                  <Text style={styles.slotDetailLabel}>Subscription:</Text>
                  <Text style={styles.slotDetailValue}>
                    {selectedSlot?.status === 'available' ? 'N/A' : 'Monthly'}
                  </Text>
                </View>
              </View>
            </View>
            
            <TouchableOpacity style={styles.goBackButton} onPress={closeModal}>
              <Text style={styles.goBackButtonText}>Go-back</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = dashboardScreenStyles;

export default DashboardScreen;


