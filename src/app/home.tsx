import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Check, ChevronRight, RotateCcw } from 'lucide-react-native';
import { AdBannerSlot } from '../components/AdBannerSlot';
import { FadeSlideIn } from '../components/AnimatedSection';
import { BrandHeader } from '../components/BrandHeader';
import { Page } from '../components/Page';
import { ActionButton } from '../components/PrimaryButton';
import { VehicleBadge } from '../components/VehicleIcon';
import { allVehicles, vehicles, type VehicleId } from '../data/vehicles';
import { lastResult } from '../services/session';
import { trackScreenView } from '../services/analytics';
import { colors, radius } from '../theme/tokens';

export default function Home() {
  const [last, setLast] = useState<VehicleId | null>(null);
  const [error, setError] = useState(false);

  useFocusEffect(
    useCallback(() => {
      trackScreenView('Home');
      let active = true;
      lastResult()
        .then(value => {
          if (active) {
            setLast(value);
            setError(false);
          }
        })
        .catch(() => {
          if (active) setError(true);
        });
      return () => {
        active = false;
      };
    }, []),
  );

  const savedVehicle = last ? vehicles[last] : null;

  return (
    <Page footer={<AdBannerSlot />}>
      <BrandHeader />

      <FadeSlideIn style={styles.greeting}>
        <Text style={styles.title}>Olá! Bora de quê?</Text>
        <Text style={styles.subtitle}>O próximo trajeto começa por aqui.</Text>
      </FadeSlideIn>

      {savedVehicle ? (
        <FadeSlideIn delay={80} style={styles.darkCard}>
          <View style={styles.darkCardHeader}>
            <Text style={styles.darkCardTitle}>Seu último resultado</Text>
            <View style={styles.savedPill}>
              <Check size={12} color={colors.successText} strokeWidth={3} />
              <Text style={styles.savedPillText}>Salvo</Text>
            </View>
          </View>

          <View style={styles.savedVehicleRow}>
            <VehicleBadge category={savedVehicle.category} size="md" />
            <View style={styles.savedVehicleInfo}>
              <Text style={styles.savedVehicleName}>{savedVehicle.name}</Text>
              <Text style={styles.savedVehicleMeta}>
                {savedVehicle.kind} · {savedVehicle.priceLabel}
              </Text>
            </View>
          </View>

          <ActionButton
            title="Ver último resultado"
            variant="onDark"
            onPress={() => router.push({ pathname: '/resultado', params: { id: savedVehicle.id } })}
          />
        </FadeSlideIn>
      ) : null}

      {error ? (
        <Text style={styles.errorText}>Não foi possível carregar seu último resultado.</Text>
      ) : null}

      <ActionButton
        title="Refazer quiz"
        variant="secondary"
        onPress={() => router.push('/quiz')}
        icon={<RotateCcw size={16} color={colors.primary} strokeWidth={2.4} />}
      />

      <View style={styles.catalogHeader}>
        <Text style={styles.sectionTitle}>Veículos em destaque</Text>
        <Text style={styles.sectionSubtitle}>Carros, motos e bicicletas elétricas para comparar.</Text>
      </View>

      <FadeSlideIn delay={150} style={styles.catalogList}>
        {allVehicles.map(vehicle => (
          <Pressable
            key={vehicle.id}
            onPress={() => router.push({ pathname: '/detalhe', params: { id: vehicle.id } })}
            style={({ pressed }) => [styles.vehicleCard, pressed && styles.vehicleCardPressed]}
          >
            <VehicleBadge category={vehicle.category} size="md" />
            <View style={styles.vehicleInfo}>
              <Text style={styles.vehicleName}>{vehicle.name}</Text>
              <Text style={styles.vehicleMeta}>
                {vehicle.kind} · {vehicle.priceLabel}
              </Text>
            </View>
            <ChevronRight size={18} color={colors.textMuted} />
          </Pressable>
        ))}
      </FadeSlideIn>
    </Page>
  );
}

const styles = StyleSheet.create({
  greeting: {
    gap: 4,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -1,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  darkCard: {
    backgroundColor: colors.brandCardDark,
    borderRadius: radius.lg,
    padding: 16,
    gap: 14,
  },
  darkCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  darkCardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.white,
  },
  savedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.successBgStrong,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  savedPillText: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.successText,
  },
  savedVehicleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  savedVehicleInfo: {
    flex: 1,
    gap: 2,
  },
  savedVehicleName: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.white,
  },
  savedVehicleMeta: {
    fontSize: 13,
    color: colors.primaryTextOnDark,
  },
  errorText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  catalogHeader: {
    gap: 2,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  catalogList: {
    gap: 10,
  },
  vehicleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  vehicleCardPressed: {
    opacity: 0.88,
  },
  vehicleInfo: {
    flex: 1,
    gap: 2,
  },
  vehicleName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  vehicleMeta: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});
