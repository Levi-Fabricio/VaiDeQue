import { useCallback, useState } from 'react';
import { Button, ScrollView, Text } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { Page } from '../components/Page';
import { allVehicles, type VehicleId } from '../data/vehicles';
import { lastResult } from '../services/session';

export default function Home() {
  const [last, setLast] = useState<VehicleId | null>(null);
  const [error, setError] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      lastResult()
        .then(value => {
          if (active) {
            setLast(value);
            setError(false);
          }
        })
        .catch(() => {
          if (active) setError(true);
        });
      return () => {
        active = false;
      };
    }, []),
  );

  return (
    <Page title="VaiDeQuê?">
      {last && (
        <Button
          title="Ver último resultado"
          onPress={() => router.push({ pathname: '/resultado', params: { id: last } })}
        />
      )}
      {error && <Text>Não foi possível carregar seu último resultado.</Text>}
      <Button title="Refazer quiz" onPress={() => router.push('/quiz')} />
      <Text>Catálogo completo (carros, motos e bikes elétricas)</Text>
      <ScrollView contentContainerStyle={{ gap: 8 }}>
        {allVehicles.map(vehicle => (
          <Button
            key={vehicle.id}
            title={`${vehicle.name} · ${vehicle.kind} (${vehicle.priceLabel})`}
            onPress={() => router.push({ pathname: '/detalhe', params: { id: vehicle.id } })}
          />
        ))}
      </ScrollView>
    </Page>
  );
}
