import { Alert, Button, Linking, Text } from 'react-native';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { Page } from '../components/Page';
import { isVehicleId, vehicles } from '../data/vehicles';

export default function Detail() {
  const { id } = useLocalSearchParams();
  if (!isVehicleId(id)) return <Redirect href="/" />;

  const vehicle = vehicles[id];

  return (
    <Page title={vehicle.name}>
      <Text>
        {vehicle.kind} · {vehicle.priceLabel}
      </Text>
      <Text>
        Capacidade: {vehicle.seats} {vehicle.seats === 1 ? 'lugar' : 'lugares'}
      </Text>
      <Text>{vehicle.rangeOrEconomy}</Text>
      <Text>{vehicle.highlight}</Text>
      <Text>{vehicle.detail}</Text>
      <Button
        title="Visitar fabricante"
        onPress={() =>
          Linking.openURL(vehicle.url).catch(() => Alert.alert('Falha ao abrir o link.'))
        }
      />
      <Button
        title="Voltar"
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/home'))}
      />
    </Page>
  );
}
