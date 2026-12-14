import type { PropsWithChildren, ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/tokens';

interface PageProps {
  backgroundColor?: string;
  scrollable?: boolean;
  footer?: ReactNode;
}

/** Container seguro padrão das telas do VaiDeQuê?. */
export function Page({
  children,
  backgroundColor = colors.background,
  scrollable = true,
  footer,
}: PropsWithChildren<PageProps>) {
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor }]}>
      {scrollable ? (
        <ScrollView
          style={styles.scrollWrap}
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={styles.fixed}>{children}</View>
      )}
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scrollWrap: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 24,
    gap: 16,
  },
  fixed: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 24,
  },
  footer: {
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 10,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
