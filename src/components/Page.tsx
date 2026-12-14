import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/tokens';

interface PageProps {
  backgroundColor?: string;
  scrollable?: boolean;
}

/** Container seguro padrão das telas do VaiDeQuê?. */
export function Page({
  children,
  backgroundColor = colors.background,
  scrollable = true,
}: PropsWithChildren<PageProps>) {
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor }]}>
      {scrollable ? (
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      ) : (
        <View style={styles.fixed}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 28,
    gap: 16,
  },
  fixed: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 24,
  },
});
