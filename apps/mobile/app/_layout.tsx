import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { InstrumentSerif_400Regular, InstrumentSerif_400Regular_Italic } from '@expo-google-fonts/instrument-serif';
import { BarlowCondensed_500Medium, BarlowCondensed_600SemiBold } from '@expo-google-fonts/barlow-condensed';
import { Mukta_600SemiBold } from '@expo-google-fonts/mukta';
import { Fraunces_400Regular, Fraunces_400Regular_Italic, Fraunces_500Medium } from '@expo-google-fonts/fraunces';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { NotoSerifDevanagari_600SemiBold } from '@expo-google-fonts/noto-serif-devanagari';
import { AppProvider } from '@/lib/state';
import { color } from '@/lib/theme';

export { ErrorBoundary } from 'expo-router';
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({ InstrumentSerif_400Regular, InstrumentSerif_400Regular_Italic, BarlowCondensed_500Medium, BarlowCondensed_600SemiBold, Mukta_600SemiBold, Fraunces_400Regular, Fraunces_400Regular_Italic, Fraunces_500Medium, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, NotoSerifDevanagari_600SemiBold });
  useEffect(() => { if (loaded || error) SplashScreen.hideAsync(); }, [loaded, error]);
  if (!loaded && !error) return null;
  return (
    <AppProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: color.oxbloodDeep }, animation: 'fade_from_bottom' }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="onboarding" options={{ animation: 'fade', gestureEnabled: false }} />
        <Stack.Screen name="dish/[slug]" options={{ presentation: 'modal' }} />
        <Stack.Screen name="story" />
        <Stack.Screen name="menu-book" />
        <Stack.Screen name="build" />
        <Stack.Screen name="table" />
      </Stack>
    </AppProvider>
  );
}
