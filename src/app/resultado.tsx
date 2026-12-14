import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { Bell, Check, ChevronRight, Sparkles } from 'lucide-react-native';
import { AdBannerSlot } from '../components/AdBannerSlot';
import { FadeSlideIn } from '../components/AnimatedSection';
import { Page } from '../components/Page';
import { ActionButton } from '../components/PrimaryButton';
import { VehicleBadge } from '../components/VehicleIcon';
import { isVehicleId, vehicles } from '../data/vehicles';
import { recommendVehicles, type RankedVehicle } from '../services/recommendation';
import { getPushPermissionStatus, requestPushPermission } from '../services/push';
import { lastAnswers } from '../services/session';
import { trackEvent, trackScreenView } from '../services/analytics';
import { colors, radius } from '../theme/tokens';

export default function Result() {
  const { id } = useLocalSearchParams();
  const [ranked, setRanked] = useState<RankedVehicle[]>([]);
  const [showPushPrompt, setShowPushPrompt] = useState(false);

  useEffect(() => {
    let active = true;
    getPushPermissionStatus().then(status => {
      if (active && status === 'undetermined') {
        setShowPushPrompt(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isVehicleId(id)) return;
    const target = vehicles[id];
    trackScreenView('Resultado', { vehicleId: target.id });
    trackEvent('recommendation_viewed', {
      vehicleId: target.id,
      vehicleName: target.name,
      category: target.category,
    });
  }, [id]);

  useEffect(() => {
    let active = true;
    lastAnswers().then(answers => {
      if (!active || !answers) return;
      const outcome = recommendVehicles(answers);
      setRanked(outcome.ranked);
    });
    return () => {
      active = false;
    };
  }, [id]);

  if (!isVehicleId(id)) return <Redirect href="/" />;

  const primary = ranked[0]?.vehicle.id === id ? ranked[0] : null;
  const vehicle = primary ? primary.vehicle : vehicles[id];
  const alternatives = ranked.filter(item => item.vehicle.id !== vehicle.id).slice(0, 2);

  return (
    <Page footer={<AdBannerSlot />}>
      <FadeSlideIn style={styles.header}>
        <Text style={styles.eyebrow}>RECOMENDAÇÃO PERSONALIZADA</Text>
        <Text style={styles.title}>Seu resultado</Text>
      </FadeSlideIn>

      <FadeSlideIn delay={90} style={styles.heroCard}>
        <View style={styles.bestRow}>
          <View style={styles.bestLabel}>
            <Sparkles size={14} color={colors.primary} />
            <Text style={styles.bestLabelText}>Melhor opção para você</Text>
          </View>
          {primary ? (
            <View style={styles.matchBadge}>
              <Check size={12} color={colors.successText} strokeWidth={3} />
              <Text style={styles.matchText}>{primary.matchPercent}% compatível</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.photoBox}>
          <Image source={vehicle.image} style={styles.photo} resizeMode="cover" />
        </View>

        <View style={styles.vehicleRow}>
          <VehicleBadge category={vehicle.category} size="lg" />
          <View style={styles.vehicleInfo}>
            <Text style={styles.categoryPill}>{vehicle.kind.toUpperCase()}</Text>
            <Text style={styles.vehicleName}>{vehicle.name}</Text>
            <Text style={styles.priceLine}>
              {vehicle.priceLabel} · {vehicle.seats}{' '}
              {vehicle.seats === 1 ? 'lugar' : 'lugares'}
            </Text>
          </View>
        </View>

        <Text style={styles.highlight}>{vehicle.highlight}</Text>

        {primary ? (
          <View style={styles.reasonsWrap}>
            {primary.reasons.map(reason => (
              <View key={reason} style={styles.reasonChip}>
                <Text style={styles.reasonChipText}>{reason}</Text>
              </View>
            ))}
          </View>
        ) : null}

        <ActionButton
          title="Ver detalhes"
          onPress={() => router.push({ pathname: '/detalhe', params: { id: vehicle.id } })}
        />
      </FadeSlideIn>

      {alternatives.length > 0 ? (
        <FadeSlideIn delay={180} style={styles.altSection}>
          <Text style={styles.altTitle}>Outras opções compatíveis</Text>
          {alternatives.map((item, idx) => (
            <Pressable
              key={item.vehicle.id}
              onPress={() =>
                router.push({ pathname: '/detalhe', params: { id: item.vehicle.id } })
              }
              style={styles.altCard}
            >
              <View style={styles.rankPill}>
                <Text style={styles.rankText}>{idx + 2}º</Text>
              </View>
              <VehicleBadge category={item.vehicle.category} size="sm" />
              <View style={styles.altInfo}>
                <Text style={styles.altName}>{item.vehicle.name}</Text>
                <Text style={styles.altMeta}>
                  {item.vehicle.kind} · {item.vehicle.priceLabel}
                </Text>
              </View>
              <View style={styles.altRight}>
                <Text style={styles.altMatch}>{item.matchPercent}%</Text>
                <ChevronRight size={16} color={colors.textMuted} />
              </View>
            </Pressable>
          ))}
        </FadeSlideIn>
      ) : null}

      {showPushPrompt ? (
        <FadeSlideIn delay={150} style={styles.pushCard}>
          <View style={styles.pushHeader}>
            <Bell size={18} color={colors.primary} strokeWidth={2.3} />
            <Text style={styles.pushTitle}>Alertas deste veículo</Text>
          </View>
          <Text style={styles.pushText}>
            Receba notificações quando houver novidades ou ofertas para este modelo.
          </Text>
          <ActionButton
            title="Ativar notificações"
            variant="secondary"
            onPress={() => {
              requestPushPermission().then(() => setShowPushPrompt(false));
            }}
          />
        </FadeSlideIn>
      ) : null}

      <ActionButton
        title="Ir para a home"
        variant="outline"
        onPress={() => router.dismissTo('/home')}
      />
    </Page>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 4,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
    color: colors.primary,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.8,
    color: colors.textPrimary,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 18,
    gap: 14,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
  },
  bestRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  bestLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  bestLabelText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  matchBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.successBg,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  matchText: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.successText,
  },
  vehicleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  photoBox: {
    width: '100%',
    height: 160,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  vehicleInfo: {
    flex: 1,
    gap: 2,
  },
  categoryPill: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    color: colors.primary,
  },
  vehicleName: {
    fontSize: 21,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  priceLine: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  highlight: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  reasonsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  reasonChip: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  reasonChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  altSection: {
    gap: 10,
  },
  altTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  altCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rankPill: {
    width: 26,
    height: 26,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  altInfo: {
    flex: 1,
    gap: 2,
  },
  altName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  altMeta: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  altRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  altMatch: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.successText,
  },
  pushCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pushHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pushTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  pushText: {
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
  },
});
