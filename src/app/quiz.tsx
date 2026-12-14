import { useCallback, useState } from 'react';
import { Alert, BackHandler, Button, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Page } from '../components/Page';
import { saveResult } from '../services/session';

const questions = [
  { title: 'Como você costuma se deslocar?', options: ['Sozinho', 'Com dois ou mais passageiros'] },
  { title: 'Qual é a principal dificuldade?', options: ['Estacionar', 'Transportar compras ou bagagem'] },
  { title: 'Quais veículos quer considerar?', options: ['Carros e motos', 'Só carros', 'Só motos'] },
];
export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [canGoBack, setCanGoBack] = useState(false);
  const question = questions[step];
  useFocusEffect(useCallback(() => {
    setCanGoBack(router.canGoBack());
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      if (step === 0) return false;
      setStep(step - 1);
      return true;
    });
    return () => listener.remove();
  }, [step]));
  async function advance() {
    if (step < questions.length - 1) { setStep(step + 1); return; }
    if (answers[0] === 1 && answers[2] === 2) {
      Alert.alert('Nenhum exemplo atende ao perfil', 'A moto não comporta dois passageiros além do condutor. Revise suas respostas.');
      return;
    }
    const id = answers[2] === 1 || answers[0] === 1 || (answers[2] === 0 && answers[1] === 1) ? 'carro' : 'moto';
    try { await saveResult(id); router.replace({ pathname: '/resultado', params: { id } }); }
    catch { Alert.alert('Não foi possível salvar. Tente novamente.'); }
  }
  return <Page title={question.title}>
    <Text>Pergunta {step + 1} de {questions.length}</Text>
    <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: questions.length, now: step + 1 }} style={{ height: 6, backgroundColor: '#ddd' }}>
      <View style={{ height: 6, backgroundColor: '#333', width: `${100 * (step + 1) / questions.length}%` }} />
    </View>
    {question.options.map((option, index) => <Button key={option} title={answers[step] === index ? '✓ ' + option : option}
      onPress={() => setAnswers(current => { const next = [...current]; next[step] = index; return next; })} />)}
    <Button disabled={answers[step] === undefined} title={step === 2 ? 'Ver resultado' : 'Continuar'} onPress={advance} />
    {step > 0 ? <Button title="Voltar" onPress={() => setStep(step - 1)} /> : canGoBack && <Button title="Voltar" onPress={() => router.back()} />}
  </Page>;
}
