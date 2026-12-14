import { useCallback, useState } from 'react';
import { Button, Text } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Page } from '../components/Page';
import { vehicles } from '../data/vehicles';
import { lastResult } from '../services/session';
export default function Home() {
  const [last, setLast] = useState<string | null>(null);
  const [error, setError] = useState(false);
  useFocusEffect(useCallback(() => {
    let active = true;
    lastResult().then(value => { if (active) { setLast(value); setError(false); } })
      .catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, []));
  return <Page title="VaiDeQuê?"><Text>Veículos em destaque</Text>
    {['Carro', 'Moto', 'Bicicleta elétrica'].flatMap(kind => vehicles.filter(v => v.kind === kind).slice(0, 1)).map(vehicle => <Button key={vehicle.id} title={vehicle.name}
      onPress={() => router.push({ pathname: '/detalhe', params: { id: vehicle.id } })} />)}
    {last && <Button title="Ver último resultado" onPress={() => router.push({ pathname: '/resultado', params: { id: last } })} />}
    {error && <Text>Não foi possível carregar seu último resultado.</Text>}
    <Button title="Refazer quiz" onPress={() => router.push('/quiz')} />
  </Page>;
}
