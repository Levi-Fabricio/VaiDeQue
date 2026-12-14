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
    <Text>{second ? 'Responda ao quiz para comparar veículos e consultar seus detalhes.' : 'Encontre um carro, uma moto ou uma bicicleta elétrica para os deslocamentos do seu dia a dia.'}</Text>
    <Button title={second ? 'Começar quiz' : 'Continuar'} onPress={second ? start : () => setSecond(true)} />
    {second && <Button title="Voltar" onPress={() => setSecond(false)} />}
  </Page>;
}
