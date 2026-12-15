import { useEffect } from 'react';
import { router, Stack } from 'expo-router';
import { DebugConsole } from '@hotfyllc/debug-console-rn';
import { initAds } from '../services/ads';
import { initHotfy } from '../services/analytics';
import { attachHotfyPush } from '../services/push';

export default function Layout() {
  useEffect(() => {
    initHotfy();
    const unsubAds = initAds();
    const unsubPush = attachHotfyPush(path => {
      router.push(path as never);
    });
    return () => {
      unsubAds();
      unsubPush();
    };
  }, []);

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <DebugConsole />
    </>
  );
}
