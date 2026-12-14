import { Button, Text, View } from 'react-native';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { Page } from '../components/Page';
import { formatPrice, resultIds, vehicleById } from '../data/vehicles';
export default function Result() {
  const { id } = useLocalSearchParams();
  const ids = resultIds(id);
  if (!ids.length) return <Redirect href="/" />;
  return <Page title="Seu resultado">
    <Text>{ids.length} opção(ões) dentro dos filtros. Valores de catálogo, sujeitos a variação.</Text>
    {ids.map((vehicleId, index) => {
      const vehicle = vehicleById.get(vehicleId)!;
      return <View key={vehicleId} style={{ gap: 4 }}>
        <Text accessibilityRole="header">{index === 0 ? 'Mais indicada · ' : ''}{vehicle.name}</Text>
        <Text>{vehicle.kind} · {vehicle.seats} lugar(es) · {formatPrice(vehicle.price)}</Text>
        <Text>{vehicle.source}</Text>
        <Button title={'Ver ' + vehicle.name} onPress={() => router.push({ pathname: '/detalhe', params: { id: vehicleId } })} />
      </View>;
    })}
    <Button title="Ir para a home" onPress={() => router.dismissTo('/home')} />
  </Page>;
}
