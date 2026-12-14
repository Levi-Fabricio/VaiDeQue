import type { PropsWithChildren } from 'react';
import { ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
export function Page({ title, children }: PropsWithChildren<{ title: string }>) {
  return <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
    <ScrollView contentContainerStyle={{ padding: 24, gap: 16 }}>
      <Text accessibilityRole="header" style={{ fontSize: 24, color: 'black' }}>{title}</Text>
      {children}
    </ScrollView>
  </SafeAreaView>;
}
