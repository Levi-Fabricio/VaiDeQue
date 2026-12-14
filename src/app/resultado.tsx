import { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { Page } from '../components/Page';
import { isVehicleId, vehicles } from '../data/vehicles';
import { recommendVehicles, type RankedVehicle } from '../services/recommendation';
import { lastAnswers } from '../services/session';

export default function Result() {
  const { id } = useLocalSearchParams();
  const [ranked, setRanked] = useState<RankedVehicle[]>([]);

  useEffect(() => {
    let active = true;
    lastAnswers().then(answers => {
      if (!active || !answers) return;
      const outcome = recommendVehicles(answers);
      setRanked(outcome.ranked);
    });
    return () => {
      active = false;
    };
  }, [id]);

  if (!isVehicleId(id)) return <Redirect href="/" />;

  const primary = ranked[0]?.vehicle.id === id ? ranked[0] : null;
  const vehicle = primary ? primary.vehicle : vehicles[id];
  const alternatives = ranked.filter(item => item.vehicle.id !== vehicle.id).slice(0, 2);

  return (
    <Page title="Seu resultado">
      <Text>Melhor opção para você{primary ? ` · ${primary.matchPercent}% compatível` : ''}</Text>
      <Text>{vehicle.name}</Text>
      <Text>
        {vehicle.kind} · {vehicle.priceLabel} · {vehicle.seats}{' '}
        {vehicle.seats === 1 ? 'lugar' : 'lugares'}
      </Text>
      <Text>{vehicle.highlight}</Text>
      {primary && (
        <View style={{ gap: 4 }}>
          {primary.reasons.map(reason => (
            <Text key={reason}>• {reason}</Text>
          ))}
        </View>
      )}
      <Button
        title="Ver detalhes"
        onPress={() => router.push({ pathname: '/detalhe', params: { id: vehicle.id } })}
      />
      {alternatives.length > 0 && (
        <View style={{ gap: 8, marginTop: 8 }}>
          <Text>Outras opções compatíveis</Text>
          {alternatives.map(item => (
            <Button
              key={item.vehicle.id}
              title={`${item.vehicle.name} (${item.matchPercent}% · ${item.vehicle.priceLabel})`}
              onPress={() =>
                router.push({ pathname: '/detalhe', params: { id: item.vehicle.id } })
              }
            />
          ))}
        </View>
      )}
      <Button title="Ir para a home" onPress={() => router.dismissTo('/home')} />
    </Page>
  );
}
