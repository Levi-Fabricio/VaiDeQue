import { useEffect, useState } from 'react';
import { ActivityIndicator, Button } from 'react-native';
import { router } from 'expo-router';
import { Page } from '../components/Page';
import { startRoute } from '../services/session';
export default function Splash() {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    startRoute().then(path => { if (active) router.replace(path); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [attempt]);
  return <Page title="VaiDeQuê?">{failed
    ? <Button title="Tentar carregar novamente" onPress={() => { setFailed(false); setAttempt(attempt + 1); }} />
    : <ActivityIndicator accessibilityLabel="Carregando" />}</Page>;
}
