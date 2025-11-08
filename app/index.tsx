import 'react-native-get-random-values';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { View } from "react-native";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const checkFirstLaunch = async () => {
      try {
        const hasLaunched = await AsyncStorage.getItem('hasLaunched');
        if (hasLaunched === null) {
          // First launch: show SplashScreen, then WelcomeScreen
          await AsyncStorage.setItem('hasLaunched', 'true');
          router.replace("/SplashScreen");
        } else {
          // Subsequent launches: go directly to StartScreen (Chat)
          router.replace("/StartScreen");
        }
      } catch (error) {
        // fallback: always show SplashScreen
        router.replace("/SplashScreen");
      }
    };
    checkFirstLaunch();
  }, [router]);

  return <View style={{ flex: 1, backgroundColor: '#000' }} />;
}