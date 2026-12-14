import { StyleSheet, View } from 'react-native';
import { Bike, Car, Gauge } from 'lucide-react-native';
import type { VehicleCategory } from '../data/vehicles';
import { colors, radius } from '../theme/tokens';

interface VehicleBadgeProps {
  category: VehicleCategory;
  size?: 'sm' | 'md' | 'lg';
}

const categoryVisuals: Record<VehicleCategory, { bg: string; tint: string }> = {
  carro: { bg: colors.primarySoft, tint: colors.primary },
  moto: { bg: colors.motoBg, tint: colors.motoTint },
  bike_eletrica: { bg: colors.successBg, tint: colors.successText },
};

/** Ícone visual da categoria do veículo (carro, moto ou bicicleta elétrica). */
export function VehicleBadge({ category, size = 'md' }: VehicleBadgeProps) {
  const { bg, tint } = categoryVisuals[category];
  const iconSize = size === 'lg' ? 28 : size === 'sm' ? 18 : 22;
  const boxStyle = size === 'lg' ? styles.lg : size === 'sm' ? styles.sm : styles.md;

  return (
    <View style={[styles.base, boxStyle, { backgroundColor: bg }]}>
      {category === 'carro' ? (
        <Car size={iconSize} color={tint} strokeWidth={2.2} />
      ) : category === 'moto' ? (
        <Gauge size={iconSize} color={tint} strokeWidth={2.2} />
      ) : (
        <Bike size={iconSize} color={tint} strokeWidth={2.2} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  sm: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
  },
  md: {
    width: 46,
    height: 46,
    borderRadius: 12,
  },
  lg: {
    width: 60,
    height: 60,
    borderRadius: 16,
  },
});
