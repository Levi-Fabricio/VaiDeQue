import { useCallback, useEffect, useState } from 'react';
import { Alert, Animated, BackHandler, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle } from 'lucide-react-native';
import { FadeSlideIn } from '../components/AnimatedSection';
import { Page } from '../components/Page';
import { ActionButton } from '../components/PrimaryButton';
import { isQuizComplete, quizQuestions, type QuizAnswers } from '../data/quiz';
import { preloadQuizInterstitial, showQuizInterstitial } from '../services/ads';
import { trackEvent, trackScreenView } from '../services/analytics';
import { recommendVehicles } from '../services/recommendation';
import { saveResult } from '../services/session';
import { colors, radius } from '../theme/tokens';

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [canGoBack, setCanGoBack] = useState(false);
  const [progressAnim] = useState(() => new Animated.Value(1 / quizQuestions.length));

  const question = quizQuestions[step];
  const selected = answers[question.key];

  useEffect(() => {
    trackScreenView('Quiz', { step: step + 1, questionKey: question.key });
  }, [question.key, step]);

  useEffect(() => {
    trackEvent('quiz_started');
    preloadQuizInterstitial();
  }, []);

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: (step + 1) / quizQuestions.length,
      duration: 280,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [progressAnim, step]);

  useFocusEffect(
    useCallback(() => {
      setCanGoBack(router.canGoBack());
      const listener = BackHandler.addEventListener('hardwareBackPress', () => {
        if (step === 0) return false;
        setStep(step - 1);
        return true;
      });
      return () => listener.remove();
    }, [step]),
  );

  function selectOption(optionId: string) {
    setAnswers(current => ({ ...current, [question.key]: optionId }));
  }

  async function advance() {
    const selectedOption = question.options.find(item => item.id === selected);
    if (selectedOption) {
      trackEvent('quiz_question_answered', {
        step: step + 1,
        questionKey: question.key,
        answerId: selectedOption.id,
        answerLabel: selectedOption.label,
      });
    }

    if (step < quizQuestions.length - 1) {
      setStep(step + 1);
      return;
    }

    if (!isQuizComplete(answers)) return;

    const outcome = recommendVehicles(answers);
    if (outcome.ranked.length === 0) {
      trackEvent('quiz_empty_result', { reason: outcome.emptyReason });
      Alert.alert(
        'Nenhum veículo compatível',
        outcome.emptyReason ?? 'Revise suas respostas para encontrar uma opção.',
      );
      return;
    }

    const top = outcome.ranked[0];
    try {
      await saveResult(top.vehicle.id, answers);
      trackEvent('quiz_completed', {
        recommendedVehicleId: top.vehicle.id,
        recommendedVehicleName: top.vehicle.name,
        category: top.vehicle.category,
        matchPercent: top.matchPercent,
      });
      await showQuizInterstitial();
      router.replace({ pathname: '/resultado', params: { id: top.vehicle.id } });
    } catch {
      Alert.alert('Não foi possível salvar. Tente novamente.');
    }
  }

  const showBack = step > 0 || canGoBack;

  return (
    <Page>
      <View style={styles.topBar}>
        {showBack ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => (step > 0 ? setStep(step - 1) : router.back())}
            style={styles.backBtn}
          >
            <ArrowLeft size={16} color={colors.textPrimary} strokeWidth={2.4} />
            <Text style={styles.backText}>Voltar</Text>
          </Pressable>
        ) : (
          <View />
        )}
        <Text style={styles.counter}>
          Pergunta {step + 1} de {quizQuestions.length}
        </Text>
      </View>

      <View
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: quizQuestions.length, now: step + 1 }}
        style={styles.progressTrack}
      >
        <Animated.View
          style={[
            styles.progressFill,
            {
              width: progressAnim.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
      </View>

      <FadeSlideIn triggerKey={`q-${step}`} style={styles.headerCopy}>
        <Text style={styles.eyebrow}>SUA ROTINA</Text>
        <Text style={styles.title}>{question.title}</Text>
        <Text style={styles.hint}>Escolha uma opção.</Text>
      </FadeSlideIn>

      <FadeSlideIn delay={70} triggerKey={`opts-${step}`} style={styles.optionsList}>
        {question.options.map(option => {
          const isSelected = selected === option.id;
          return (
            <Pressable
              key={option.id}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
              onPress={() => selectOption(option.id)}
              style={({ pressed }) => [
                styles.optionCard,
                isSelected && styles.optionCardSelected,
                pressed && styles.optionPressed,
              ]}
            >
              <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                {option.label}
              </Text>
              {isSelected ? (
                <CheckCircle2 size={20} color={colors.primary} strokeWidth={2.4} />
              ) : (
                <Circle size={20} color={colors.dotInactive} strokeWidth={2} />
              )}
            </Pressable>
          );
        })}
      </FadeSlideIn>

      <ActionButton
        disabled={!selected}
        title={step === quizQuestions.length - 1 ? 'Ver resultado' : 'Continuar'}
        onPress={advance}
        icon={
          <ArrowRight
            size={18}
            color={selected ? colors.white : colors.textMuted}
            strokeWidth={2.4}
          />
        }
      />
    </Page>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 34,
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
  counter: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  progressTrack: {
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.progressTrack,
    overflow: 'hidden',
  },
  progressFill: {
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  headerCopy: {
    gap: 6,
    marginTop: 4,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
    color: colors.primary,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.7,
    color: colors.textPrimary,
  },
  hint: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  optionsList: {
    gap: 10,
    marginVertical: 4,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  optionCardSelected: {
    backgroundColor: colors.primarySofter,
    borderColor: colors.primary,
  },
  optionPressed: {
    opacity: 0.88,
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  optionTextSelected: {
    fontWeight: '700',
    color: colors.primary,
  },
});
