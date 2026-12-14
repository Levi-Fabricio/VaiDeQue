import { Button, Text } from 'react-native';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { Page } from '../components/Page';
import { isVehicleId, vehicles } from '../data/vehicles';
export default function Result() {
  const { id } = useLocalSearchParams();
  if (!isVehicleId(id)) return <Redirect href="/" />;
  return <Page title="Seu resultado">
    <Text>Veículo indicado neste exemplo</Text><Text>{vehicles[id].name}</Text>
    <Button title="Ver detalhes" onPress={() => router.push({ pathname: '/detalhe', params: { id } })} />
    <Button title="Ir para a home" onPress={() => router.dismissTo('/home')} />
  </Page>;
}
