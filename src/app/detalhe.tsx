import { useEffect } from 'react';
import { Alert, Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, CheckCircle2, ExternalLink } from 'lucide-react-native';
import { FadeSlideIn } from '../components/AnimatedSection';
import { Page } from '../components/Page';
import { ActionButton } from '../components/PrimaryButton';
import { VehicleBadge } from '../components/VehicleIcon';
import { isVehicleId, vehicles } from '../data/vehicles';
import { trackEvent, trackScreenView } from '../services/analytics';
import { colors, radius } from '../theme/tokens';

export default function Detail() {
  const { id } = useLocalSearchParams();

  useEffect(() => {
    if (!isVehicleId(id)) return;
    const current = vehicles[id];
    trackScreenView('Detalhes', { vehicleId: current.id });
    trackEvent('vehicle_detail_viewed', {
      vehicleId: current.id,
      vehicleName: current.name,
      category: current.category,
    });
  }, [id]);

  if (!isVehicleId(id)) return <Redirect href="/" />;

  const vehicle = vehicles[id];

  return (
    <Page>
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/home'))}
          style={styles.backBtn}
        >
          <ArrowLeft size={16} color={colors.textPrimary} strokeWidth={2.4} />
          <Text style={styles.backText}>Voltar</Text>
        </Pressable>
        <Text style={styles.eyebrow}>MOBILIDADE URBANA</Text>
      </View>

      <FadeSlideIn style={styles.heroCard}>
        <View style={styles.photoBox}>
          <Image source={vehicle.image} style={styles.photo} resizeMode="cover" />
        </View>
        <View style={styles.heroRow}>
          <VehicleBadge category={vehicle.category} size="md" />
          <View style={styles.heroInfo}>
            <Text style={styles.categoryTag}>{vehicle.kind.toUpperCase()}</Text>
            <Text style={styles.title}>{vehicle.name}</Text>
          </View>
        </View>
        <Text style={styles.subtitle}>{vehicle.highlight}</Text>
      </FadeSlideIn>

      <FadeSlideIn delay={80} style={styles.section}>
        <Text style={styles.sectionTitle}>Ficha técnica</Text>
        <View style={styles.grid}>
          <View style={styles.specCard}>
            <Text style={styles.specLabel}>Preço médio</Text>
            <Text style={styles.specValue}>{vehicle.priceLabel}</Text>
          </View>
          <View style={styles.specCard}>
            <Text style={styles.specLabel}>Lotação</Text>
            <Text style={styles.specValue}>
              {vehicle.seats} {vehicle.seats === 1 ? 'pessoa' : 'pessoas'}
            </Text>
          </View>
          <View style={[styles.specCard, styles.specWide]}>
            <Text style={styles.specLabel}>Autonomia / Consumo</Text>
            <Text style={styles.specValue}>{vehicle.rangeOrEconomy}</Text>
          </View>
        </View>
      </FadeSlideIn>

      <FadeSlideIn delay={160} style={styles.section}>
        <Text style={styles.sectionTitle}>Por que combina com você</Text>
        <View style={styles.aboutCard}>
          <View style={styles.bulletRow}>
            <CheckCircle2 size={18} color={colors.successDot} />
            <Text style={styles.aboutText}>{vehicle.detail}</Text>
          </View>
        </View>
      </FadeSlideIn>

      <ActionButton
        title="Visitar fabricante"
        onPress={() => {
          trackEvent('external_link_clicked', {
            vehicleId: vehicle.id,
            vehicleName: vehicle.name,
            category: vehicle.category,
            url: vehicle.url,
          });
          Linking.openURL(vehicle.url).catch(() => Alert.alert('Falha ao abrir o link.'));
        }}
        icon={<ExternalLink size={17} color={colors.white} strokeWidth={2.3} />}
      />
    </Page>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
  },
  backText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: colors.textSecondary,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  photoBox: {
    width: '100%',
    height: 190,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  heroInfo: {
    flex: 1,
    gap: 2,
  },
  categoryTag: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    color: colors.primary,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.7,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  specCard: {
    flexGrow: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 14,
    gap: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  specWide: {
    minWidth: '100%',
  },
  specLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  specValue: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  aboutCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  aboutText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    color: colors.textSecondary,
  },
});
