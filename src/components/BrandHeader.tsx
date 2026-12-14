import { StyleSheet, Text, View } from 'react-native';
import { Route } from 'lucide-react-native';
import { colors } from '../theme/tokens';

interface BrandHeaderProps {
  rightText?: string;
}

/** Cabeçalho padrão com a marca VaiDeQuê? e indicador opcional à direita. */
export function BrandHeader({ rightText }: BrandHeaderProps) {
  return (
    <View style={styles.row}>
      <View style={styles.brand}>
        <View style={styles.badge}>
          <Route size={16} color={colors.white} strokeWidth={2.4} />
        </View>
        <Text style={styles.brandName}>VaiDeQuê?</Text>
      </View>
      {rightText ? <Text style={styles.rightText}>{rightText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    width: 30,
    height: 30,
    borderRadius: 9,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.6,
    color: colors.textPrimary,
  },
  rightText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    color: colors.textSecondary,
  },
});
