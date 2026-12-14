import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { DebugConsole } from '@hotfyllc/debug-console-rn';
import { initHotfy } from '../services/analytics';

export default function Layout() {
  useEffect(() => {
    initHotfy();
  }, []);

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <DebugConsole />
    </>
  );
}
