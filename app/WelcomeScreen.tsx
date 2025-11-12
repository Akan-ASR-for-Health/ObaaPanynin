import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const WelcomeScreen = () => {
  const router = useRouter();
  const [showEnglish, setShowEnglish] = useState(false);

  const handleContinue = () => {
    router.replace('/StartScreen');
  };

  const handleSeeTranslation = () => {
    setShowEnglish(!showEnglish);
  };

  const handleTermsPress = () => {
    // Handle Terms navigation
    console.log('Navigate to Terms');
  };

  const handlePrivacyPress = () => {
    // Handle Privacy Policy navigation
    console.log('Navigate to Privacy Policy');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with icon and title vertically aligned */}
        <View style={styles.headerContainer}>
          <View style={styles.iconContainer}>
            <Image
              source={require('../assets/images/oplogo.png')}
              resizeMode="cover"
            />
          </View>
          <Text style={styles.title}>
            {showEnglish ? 'Welcome to Obaa Panyin' : 'Akwaaba wo Ɔbaa Panyin'}
          </Text>
        </View>

        {/* Main content */}
        <View style={styles.mainContent}>
          <Text style={styles.description}>
            {showEnglish 
              ? 'Chat with your voice-Akan in, Akan out. Safe, simple, culturally aware guidance for every step of the motherhood journey.'
              : 'Kasa kyerɛ me. Ɛnyɛ den, ehu bia nim. Meyi w’ano sɛnea Ghana mmra no kyerɛ, na ɛbɛboa wo!'
            }
          </Text>

          <TouchableOpacity onPress={handleSeeTranslation} style={styles.translationButton}>
            <Text style={styles.translationText}>
              {showEnglish ? 'Kan no Akan Mu' : 'See English translation'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Privacy Notice */}
        <View style={styles.noticeContainer}>
          {/* <View style={styles.noticeItem}>
            <View style={styles.iconWrapper}>
              <Image
                source={require('../assets/images/lock.png')} 
                resizeMode="cover"
              />
            </View>
            <View style={styles.noticeContent}>
              <Text style={styles.noticeTitle}>
                {showEnglish 
                  ? "Don't share sensitive personal information."
                  : 'Mfa wo ho ahintasem nnhyɛ ha'
                }
              </Text>
              <Text style={styles.noticeDescription}>
                {showEnglish
                  ? 'IDs, accounts, passwords, financial details, etc.'
                  : 'ID, account, password, sikasem, etc.'
                }
              </Text>
            </View>
          </View> */}

          <View style={styles.noticeItem}>
            <View style={styles.iconWrapper}>
              <Image
                source={require('../assets/images/flag.png')} 
                resizeMode="cover"
              />
            </View>
            <View style={styles.noticeContent}>
              <Text style={styles.noticeTitle}>
                {showEnglish
                  ? "General Notice"
                  : "Nkaebɔ"
                }
              </Text>
              <Text style={styles.noticeDescription}>
                {showEnglish
                  ? 'Designed for Akan speakers in Ghana, Ɔbaa Payin delivers culturally sensitive, guideline-aligned advice. It does not replace professional care; seek a clinician for emergencies.'
                  : 'W’ayɛ ama Akanfoɔ a wɔwɔ Ghana. Ɔbaa Payin de afutu brɛ wo sɛ wo yɔnko. Bɔ mmɔden kɔ ayaresabea ɛbɛn wo, anaa sɛ, kɔhunu dɔkota na wɔnhwɛ wo!'
                }
              </Text>
              {showEnglish && (
                <Text style={styles.noticeDescription}>
                  If it's urgent, <Text style={styles.urgentText}>seek emergency care immediately</Text>.
                </Text>
              )}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.continueButtonText}>
            {showEnglish ? 'Continue' : 'Toa so'}
          </Text>
        </TouchableOpacity>

        <View style={styles.termsContainer}>
          <Text style={styles.termsText}>
            {showEnglish 
              ? <>
                  By continuing, you agree to our{' '}
                  <Text style={styles.linkText}>General Notice </Text>
                </>
              : <>
                  Wo toa so a, ɛkyerɛ sɛ, w’akan na w’agye{' '} 
                  <Text style={styles.linkText}>Nkaebɔ</Text>{' '} no ato mu
                </>
            }
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconContainer: {
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#133D75',
    textAlign: 'center',
    lineHeight: 36,
  },
  mainContent: {
    marginBottom: 32,
  },
  description: {
    fontSize: 16,
    color: '#424242',
    lineHeight: 24,
    marginBottom: 16,
    textAlign: 'left',
  },
  translationButton: {
    alignSelf: 'flex-start',
  },
  translationText: {
    fontSize: 16,
    color: '#C19D5D',
    fontWeight: '500',
  },
  noticeContainer: {
    marginBottom: 40,
  },
  noticeItem: {
    flexDirection: 'row',
    marginBottom: 24,
    alignItems: 'flex-start',
  },
  iconWrapper: {
    marginRight: 16,
    marginTop: 2,
  },
  noticeContent: {
    flex: 1,
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#133D75',
    marginBottom: 4,
    lineHeight: 22,
  },
  noticeDescription: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
    marginBottom: 4,
  },
  urgentText: {
    fontWeight: '600',
    color: '#133D75',
  },
  bottomSection: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    backgroundColor: '#F8F9FA',
  },
  continueButton: {
    backgroundColor: '#133D75',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  termsContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  termsText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
  },
  linkText: {
    color: '#133D75',
    fontWeight: '500',
    alignSelf: 'baseline',
    margin: 0,
    padding: 0,
  },
});

export default WelcomeScreen;