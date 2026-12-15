import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Stack, usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Newsreader_400Regular, Newsreader_400Regular_Italic, Newsreader_500Medium, Newsreader_500Medium_Italic } from '@expo-google-fonts/newsreader';
import { Geist_400Regular, Geist_500Medium, Geist_600SemiBold } from '@expo-google-fonts/geist';
import { NotoSerifDevanagari_400Regular, NotoSerifDevanagari_500Medium } from '@expo-google-fonts/noto-serif-devanagari';
import { NotoSansDevanagari_400Regular, NotoSansDevanagari_500Medium } from '@expo-google-fonts/noto-sans-devanagari';
import { StoreProvider, useStore } from '@/domain/store';
import { I18nProvider } from '@/i18n';
import { UIProvider } from '@/components/ui';
import { SheetHost } from '@/components/SheetHost';
import { Toast } from '@/components/Toast';
import { color, layout } from '@/design/tokens';

SplashScreen.preventAutoHideAsync().catch(() => {});

const TAB_PATHS = ['/today', '/people', '/plan', '/inbox', '/more'];

function Shell() {
  const { state, ready } = useStore();
  const path = usePathname();
  const [fontsLoaded, fontError] = useFonts({
    Newsreader_400Regular, Newsreader_400Regular_Italic, Newsreader_500Medium, Newsreader_500Medium_Italic,
    Geist_400Regular, Geist_500Medium, Geist_600SemiBold,
    NotoSerifDevanagari_400Regular, NotoSerifDevanagari_500Medium,
    NotoSansDevanagari_400Regular, NotoSansDevanagari_500Medium,
  });
  const ok = (fontsLoaded || !!fontError) && ready;
  useEffect(() => { if (ok) SplashScreen.hideAsync().catch(() => {}); }, [ok]);
  if (!ok) return <View style={{ flex: 1, backgroundColor: color.chalk }} />;
  return (
    <I18nProvider lang={state.lang}>
      <UIProvider>
        <View style={{ flex: 1, backgroundColor: color.chalkDeep }}>
          <View style={{ flex: 1, width: '100%', maxWidth: layout.maxWidth, alignSelf: 'center', backgroundColor: color.chalk, overflow: 'hidden' }}>
            <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: color.chalk }, animation: 'fade' }}>
              <Stack.Screen name="meal" options={{ animation: 'slide_from_bottom', presentation: 'card' }} />
              <Stack.Screen name="person/[id]" options={{ animation: 'slide_from_right' }} />
            </Stack>
            <SheetHost />
            <Toast lifted={TAB_PATHS.includes(path)} extra={path === '/meal' ? 84 : 0} />
          </View>
        </View>
        <StatusBar style="dark" />
      </UIProvider>
    </I18nProvider>
  );
}

export default function Root() {
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <Shell />
      </StoreProvider>
    </SafeAreaProvider>
  );
}
