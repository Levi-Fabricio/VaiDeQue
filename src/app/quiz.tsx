import { useCallback, useState } from 'react';
import { Alert, BackHandler, Button, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Page } from '../components/Page';
import { isQuizComplete, quizQuestions, type QuizAnswers } from '../data/quiz';
import { recommendVehicles } from '../services/recommendation';
import { saveResult } from '../services/session';

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [canGoBack, setCanGoBack] = useState(false);

  const question = quizQuestions[step];
  const selected = answers[question.key];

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
    if (step < quizQuestions.length - 1) {
      setStep(step + 1);
      return;
    }

    if (!isQuizComplete(answers)) return;

    const outcome = recommendVehicles(answers);
    if (outcome.ranked.length === 0) {
      Alert.alert(
        'Nenhum veículo compatível',
        outcome.emptyReason ?? 'Revise suas respostas para encontrar uma opção.',
      );
      return;
    }

    const bestId = outcome.ranked[0].vehicle.id;
    try {
      await saveResult(bestId, answers);
      router.replace({ pathname: '/resultado', params: { id: bestId } });
    } catch {
      Alert.alert('Não foi possível salvar. Tente novamente.');
    }
  }

  return (
    <Page title={question.title}>
      <Text>
        Pergunta {step + 1} de {quizQuestions.length}
      </Text>
      <View
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: quizQuestions.length, now: step + 1 }}
        style={{ height: 6, backgroundColor: '#ddd' }}
      >
        <View
          style={{
            height: 6,
            backgroundColor: '#333',
            width: `${(100 * (step + 1)) / quizQuestions.length}%`,
          }}
        />
      </View>
      {question.options.map(option => (
        <Button
          key={option.id}
          title={selected === option.id ? `✓ ${option.label}` : option.label}
          onPress={() => selectOption(option.id)}
        />
      ))}
      <Button
        disabled={!selected}
        title={step === quizQuestions.length - 1 ? 'Ver resultado' : 'Continuar'}
        onPress={advance}
      />
      {step > 0 ? (
        <Button title="Voltar" onPress={() => setStep(step - 1)} />
      ) : (
        canGoBack && <Button title="Voltar" onPress={() => router.back()} />
      )}
    </Page>
  );
}
