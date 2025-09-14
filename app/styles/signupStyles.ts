import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const signupStyles = StyleSheet.create({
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
    flex: 0.45,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginTop: height * 0.18,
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
    width: 450,
    height: 270,
  },
  middleSection: {
    flex: 0.1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
    marginTop: 100,
  },
  parkWithEaseContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  parkWithEaseText: {
    fontSize: 18,
    color: '#6B7280',
    marginLeft: 6,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
  },
  inputSection: {
    flex: 0.2,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    marginTop: 40,
  },
  inputField: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#800000',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 18,
    marginBottom: 16,
    color: '#1F2937',
  },
  emailField: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#800000',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 18,
    marginBottom: 8,
    color: '#1F2937',
  },
  bottomSection: {
    flex: 0.25,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 5,
    paddingTop: 40,
    marginTop: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 16,
  },
  goBackButton: {
    flex: 1,
    backgroundColor: '#E5E7EB',
    borderWidth: 1,
    borderColor: '#800000',
    borderRadius: 8,
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  goBackButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
  },
  signupButton: {
    flex: 1,
    backgroundColor: '#800000',
    borderRadius: 8,
    paddingVertical: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signupButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default signupStyles;