import { StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../theme/tokens';

/** Espaço reservado para o banner de anúncio da etapa de monetização. */
export function AdBannerSlot() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>ESPAÇO PARA ANÚNCIO</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 56,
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
    letterSpacing: 1.4,
    color: colors.textMuted,
  },
});
