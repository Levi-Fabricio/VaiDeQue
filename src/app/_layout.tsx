import { useEffect } from 'react';
import { Stack } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Hotfy } from '@hotfyllc/sdk';
import { DebugConsole } from '@hotfyllc/debug-console-rn';

let startup: Promise<unknown> | undefined;

export default function Layout() {
  useEffect(() => {
    const apiKey = process.env.EXPO_PUBLIC_HOTFY_API_KEY;
    if (!apiKey) {
      console.warn('Configure EXPO_PUBLIC_HOTFY_API_KEY para iniciar o SDK Hotfy.');
      return;
    }
    startup ??= Hotfy.init({ apiKey, storage: AsyncStorage, ads: false })
      .then(() => console.info('SDK Hotfy inicializado.'))
      .catch(() => {
        startup = undefined;
        console.warn('Falha ao inicializar o SDK Hotfy.');
      });
  }, []);

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <DebugConsole />
    </>
  );
}
