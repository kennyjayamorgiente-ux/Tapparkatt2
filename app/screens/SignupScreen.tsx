import React from 'react';
import {
  View,
  Animated,
  Image,
  TextInput,
  TouchableOpacity,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { SvgXml } from 'react-native-svg';
import { carIconSvg } from '../assets/icons/index';
import { signupStyles } from '../styles/signupStyles';

// Circle Glow SVG - Using the actual Circle Glow.svg file
const circleGlowSvg = `<svg width="280" height="288" viewBox="0 0 280 288" fill="none" xmlns="http://www.w3.org/2000/svg">
<ellipse cx="139.916" cy="143.704" rx="141.161" ry="137.3" transform="rotate(88.9284 139.916 143.704)" fill="url(#paint0_radial_1317_2440)"/>
<ellipse cx="139.487" cy="143.712" rx="105.12" ry="102.546" transform="rotate(88.9284 139.487 143.712)" fill="url(#paint1_radial_1317_2440)"/>
<ellipse cx="139.916" cy="143.704" rx="70.7952" ry="68.6498" transform="rotate(88.9284 139.916 143.704)" fill="url(#paint2_radial_1317_2440)"/>
<defs>
<radialGradient id="paint0_radial_1317_2440" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(139.916 143.704) rotate(90) scale(154.407 158.75)">
<stop offset="0.412604" stop-color="#800000"/>
<stop offset="1" stop-color="#EFEEF6" stop-opacity="0"/>
</radialGradient>
<radialGradient id="paint1_radial_1317_2440" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(139.487 143.712) rotate(90) scale(115.323 118.218)">
<stop stop-color="#800000"/>
<stop offset="1" stop-color="white"/>
</radialGradient>
<radialGradient id="paint2_radial_1317_2440" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(139.916 143.704) rotate(90) scale(77.2037 79.6163)">
<stop stop-color="#800000"/>
<stop offset="1" stop-color="white"/>
</radialGradient>
</defs>
</svg>`;


export default function SignupScreen() {
  const router = useRouter();
  const pulseAnim = new Animated.Value(1);

  React.useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    return () => pulse.stop();
  }, []);

  const handleGoBack = () => {
    router.back();
  };

  const handleSignup = () => {
    // TODO: Implement signup logic
    router.push('/screens/DashboardScreen');
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {/* Top Section - Car with Glowing Circles */}
          <View style={styles.topSection}>
            <Animated.View 
              style={[
                styles.circleContainer,
                {
                  transform: [{ scale: pulseAnim }]
                }
              ]}
            >
              <SvgXml xml={circleGlowSvg} width={400} height={400} />
            </Animated.View>
            
            <View style={styles.carContainer}>
              <Image 
                source={require('../assets/img/car.png')} 
                style={styles.carImage}
                resizeMode="contain"
              />
            </View>
          </View>

          {/* Middle Section - Text */}
          <View style={styles.middleSection}>
            <View style={styles.parkWithEaseContainer}>
              <SvgXml xml={carIconSvg} width={16} height={16} />
              <Text style={styles.parkWithEaseText}>Park with ease!</Text>
            </View>
            
            <Text style={styles.welcomeText}>
              YOU ARE MAKING THE RIGHT CHOICE! 👍
            </Text>
          </View>

          {/* Input Fields */}
          <View style={styles.inputSection}>
            <TextInput
              style={styles.inputField}
              placeholder="School ID:"
              placeholderTextColor="#9CA3AF"
            />
            <TextInput
              style={styles.inputField}
              placeholder="Name:"
              placeholderTextColor="#9CA3AF"
            />
            <TextInput
              style={styles.emailField}
              placeholder="Email:"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
            />
          </View>

          {/* Bottom Section - Buttons */}
          <View style={styles.bottomSection}>
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                onPress={handleGoBack}
                style={styles.goBackButton}
              >
                <Text style={styles.goBackButtonText}>Go Back</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleSignup}
                style={styles.signupButton}
              >
                <Text style={styles.signupButtonText}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}


const styles = signupStyles;
