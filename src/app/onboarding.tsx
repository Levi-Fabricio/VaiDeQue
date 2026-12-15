import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { ArrowRight, Bike, Car, CheckCircle2, Gauge, SlidersHorizontal } from 'lucide-react-native';
import { FadeSlideIn } from '../components/AnimatedSection';
import { BrandHeader } from '../components/BrandHeader';
import { Page } from '../components/Page';
import { ActionButton } from '../components/PrimaryButton';
import { finishOnboarding } from '../services/session';
import { trackEvent, trackScreenView } from '../services/analytics';
import { colors, radius } from '../theme/tokens';

export default function Onboarding() {
  const [second, setSecond] = useState(false);

  useEffect(() => {
    trackScreenView('Onboarding', { step: second ? 2 : 1 });
  }, [second]);

  useEffect(() => {
    trackEvent('onboarding_started');
  }, []);

  async function start() {
    try {
      await finishOnboarding();
      trackEvent('onboarding_completed');
      router.replace('/quiz');
    } catch {
      Alert.alert('Não foi possível salvar. Tente novamente.');
    }
  }

  return (
    <Page scrollable={false}>
      <View style={styles.container}>
        <BrandHeader rightText={second ? '02 / 02' : '01 / 02'} />

        <FadeSlideIn triggerKey={second ? 'step-2' : 'step-1'} style={[styles.heroCard, second ? styles.heroGreen : styles.heroBlue]}>
          {second ? (
            <View style={styles.quizPreview}>
              <View style={styles.previewBadge}>
                <SlidersHorizontal size={32} color={colors.successText} strokeWidth={2.1} />
              </View>
              <View style={styles.previewChips}>
                <View style={styles.previewChip}>
                  <CheckCircle2 size={15} color={colors.successText} />
                  <Text style={styles.previewChipText}>5 perguntas rápidas</Text>
                </View>
                <View style={styles.previewChip}>
                  <CheckCircle2 size={15} color={colors.successText} />
                  <Text style={styles.previewChipText}>Comparação por orçamento e rotina</Text>
                </View>
              </View>
            </View>
          ) : (
            <View style={styles.vehiclesRow}>
              <View style={styles.iconTile}>
                <Car size={32} color={colors.primary} strokeWidth={2} />
                <Text style={styles.tileLabel}>Carros</Text>
              </View>
              <View style={styles.iconTile}>
                <Gauge size={32} color={colors.motoTint} strokeWidth={2} />
                <Text style={styles.tileLabel}>Motos</Text>
              </View>
              <View style={styles.iconTile}>
                <Bike size={32} color={colors.successText} strokeWidth={2} />
                <Text style={styles.tileLabel}>Bikes elétricas</Text>
              </View>
            </View>
          )}
        </FadeSlideIn>

        <FadeSlideIn delay={90} triggerKey={second ? 'copy-2' : 'copy-1'} style={styles.copy}>
          <Text style={styles.eyebrow}>{second ? 'O QUIZ' : 'BOAS-VINDAS'}</Text>
          <Text style={styles.title}>{second ? 'Como funciona' : 'Mobilidade sob medida'}</Text>
          <Text style={styles.description}>
            {second
              ? 'Responda 5 perguntas rápidas sobre rotina, orçamento e espaço para comparar opções.'
              : 'Encontre carro, moto ou bicicleta elétrica ideal para os deslocamentos do seu dia a dia.'}
          </Text>
        </FadeSlideIn>

        <View style={styles.dots}>
          <View style={[styles.dot, !second && styles.dotActive]} />
          <View style={[styles.dot, second && styles.dotActive]} />
        </View>

        <View style={styles.actions}>
          <ActionButton
            title={second ? 'Começar quiz' : 'Continuar'}
            onPress={second ? start : () => setSecond(true)}
            icon={<ArrowRight size={18} color={colors.white} strokeWidth={2.4} />}
          />
          {second ? (
            <ActionButton title="Voltar" variant="outline" onPress={() => setSecond(false)} />
          ) : null}
        </View>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 16,
  },
  heroCard: {
    flex: 1,
    maxHeight: 300,
    borderRadius: radius.xl,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBlue: {
    backgroundColor: colors.primarySoft,
  },
  heroGreen: {
    backgroundColor: colors.onboardingGreenBg,
  },
  vehiclesRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  iconTile: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingVertical: 22,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tileLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  quizPreview: {
    alignItems: 'center',
    gap: 16,
    width: '100%',
  },
  previewBadge: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewChips: {
    gap: 8,
    width: '100%',
  },
  previewChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.md,
  },
  previewChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  copy: {
    gap: 8,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
    color: colors.primary,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.9,
    color: colors.textPrimary,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.dotInactive,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.primary,
  },
  actions: {
    gap: 10,
  },
});
