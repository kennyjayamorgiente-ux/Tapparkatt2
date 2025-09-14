import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const greetingsStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  topSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginTop: height * 0.05,
  },
  circleContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  carContainer: {
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  carImage: {
    width: 400,
    height: 240,
  },
  middleSection: {
    flex: 0.4,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingTop: 20,
    paddingLeft: 20,
  },
  welcomeText: {
    fontSize: 40,
    fontWeight: '700',
    color: '#2C2C4A',
    textAlign: 'left',
    lineHeight: 48,
    paddingLeft: 20,
  },
  bottomSection: {
    flex: 0.2,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 16,
  },
  signInButton: {
    flex: 1,
    backgroundColor: '#E0E0E0',
    borderColor: '#E0E0E0',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 16,
  },
  loginButton: {
    flex: 1,
    backgroundColor: '#8B0000',
    borderRadius: 8,
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default greetingsStyles;