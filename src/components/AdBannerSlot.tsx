import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import { trackEvent } from '../services/analytics';
import { colors, radius } from '../theme/tokens';

/** Banner de anúncios com ID de teste do AdMob e fallback discreto em falha. */
export function AdBannerSlot() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <View style={styles.fallback}>
        <Text style={styles.label}>ANÚNCIO INDISPONÍVEL NO MOMENTO</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <BannerAd
        unitId={TestIds.BANNER}
        size={BannerAdSize.BANNER}
        onAdLoaded={() => {
          trackEvent('ad_banner_loaded', { testMode: true });
        }}
        onAdFailedToLoad={() => {
          setFailed(true);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 54,
    marginTop: 4,
  },
  fallback: {
    height: 54,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceAd,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  label: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: colors.textMuted,
  },
});
