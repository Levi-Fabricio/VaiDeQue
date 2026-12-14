import { Alert, Button, Linking, Text } from 'react-native';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { Page } from '../components/Page';
import { formatPrice, vehicleById } from '../data/vehicles';
export default function Detail() {
  const { id } = useLocalSearchParams();
  const vehicle = typeof id === 'string' ? vehicleById.get(id) : undefined;
  if (!vehicle) return <Redirect href="/" />;
  return <Page title={vehicle.name}><Text>{vehicle.kind}</Text><Text>{vehicle.detail}</Text>
    <Text>{vehicle.seats} lugar(es), contando quem conduz.</Text>
    <Text>{formatPrice(vehicle.price)} · {vehicle.source}</Text>
    <Button title={vehicle.kind === 'Bicicleta elétrica' ? 'Consultar fabricante' : 'Buscar ofertas do modelo'} onPress={() => Linking.openURL(vehicle.url).catch(() => Alert.alert('Falha ao abrir o link.'))} />
    <Button title="Voltar" onPress={() => router.canGoBack() ? router.back() : router.replace('/home')} />
  </Page>;
}
