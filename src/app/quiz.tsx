import { useCallback, useState } from 'react';
import { Alert, BackHandler, Button, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Page } from '../components/Page';
import { saveResult } from '../services/session';

import { questions, recommend } from '../data/vehicles';
export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const question = questions[step];
  useFocusEffect(useCallback(() => {
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      if (step === 0) return false;
      setStep(step - 1);
      return true;
    });
    return () => listener.remove();
  }, [step]));
  async function advance() {
    if (step < questions.length - 1) { setStep(step + 1); return; }
    const ids = recommend(answers);
    if (!ids.length) {
      Alert.alert('Nenhum veículo atende aos filtros', 'Revise o orçamento, o número de pessoas ou a categoria.', [
        { text: 'Revisar respostas', onPress: () => setStep(0) },
      ]);
      return;
    }
    const id = ids.join(',');
    try { await saveResult(id);  router.replace({ pathname: '/resultado', params: { id } }); }
    catch { Alert.alert('Não foi possível salvar. Tente novamente.'); }
  }
  return <Page title={question.title}>
    <Text>Pergunta {step + 1} de {questions.length}</Text>
    <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: questions.length, now: step + 1 }} style={{ height: 6, backgroundColor: '#ddd' }}>
      <View style={{ height: 6, backgroundColor: '#333', width: `${100 * (step + 1) / questions.length}%` }} />
    </View>
    {question.options.map((option, index) => <Button key={option} title={answers[step] === index ? '✓ ' + option : option}
      onPress={() => setAnswers(current => { const next = [...current]; next[step] = index; return next; })} />)}
    <Button disabled={answers[step] === undefined} title={step === questions.length - 1 ? 'Ver resultado' : 'Continuar'} onPress={advance} />
    {step > 0 ? <Button title="Voltar" onPress={() => setStep(step - 1)} /> : router.canGoBack() && <Button title="Voltar" onPress={() => router.back()} />}
  </Page>;
}
