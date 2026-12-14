import { useState } from 'react';
import { Alert, Button, Text } from 'react-native';
import { router } from 'expo-router';
import { Page } from '../components/Page';
import { finishOnboarding } from '../services/session';
export default function Onboarding() {
  const [second, setSecond] = useState(false);
  async function start() {
    try { await finishOnboarding(); router.replace('/quiz'); }
    catch { Alert.alert('Não foi possível salvar. Tente novamente.'); }
  }
  return <Page title={second ? 'Como funciona' : 'VaiDeQuê?'}>
    <Text>{second ? 'Responda a 5 perguntas rápidas para comparar carros, motos e bikes elétricas.' : 'Encontre carro, moto ou bicicleta elétrica ideal para o seu dia a dia.'}</Text>
    <Button title={second ? 'Começar quiz' : 'Continuar'} onPress={second ? start : () => setSecond(true)} />
    {second && <Button title="Voltar" onPress={() => setSecond(false)} />}
  </Page>;
}
