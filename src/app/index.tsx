import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Route } from 'lucide-react-native';
import { Page } from '../components/Page';
import { ActionButton } from '../components/PrimaryButton';
import { startRoute } from '../services/session';
import { colors, radius } from '../theme/tokens';

export default function Splash() {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    startRoute()
      .then(path => {
        if (active) router.replace(path);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  return (
    <Page backgroundColor={colors.brandDark} scrollable={false}>
      <View style={styles.center}>
        <View style={styles.logoCard}>
          <Route size={40} color={colors.white} strokeWidth={2.3} />
        </View>
        <Text style={styles.title}>VaiDeQuê?</Text>
        <Text style={styles.subtitle}>Descubra o veículo ideal{'\n'}para sua rotina</Text>
      </View>

      <View style={styles.footer}>
        {failed ? (
          <ActionButton
            title="Tentar carregar novamente"
            variant="onDark"
            onPress={() => {
              setFailed(false);
              setAttempt(attempt + 1);
            }}
          />
        ) : (
          <>
            <View style={styles.progressTrack}>
              <View style={styles.progressActive} />
            </View>
            <Text style={styles.loadingLabel}>CARREGANDO</Text>
          </>
        )}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  logoCard: {
    width: 84,
    height: 84,
    borderRadius: 24,
    backgroundColor: colors.primary,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 44,
    fontWeight: '800',
    letterSpacing: -1.8,
    color: colors.white,
  },
  subtitle: {
    fontSize: 17,
    fontWeight: '500',
    lineHeight: 24,
    textAlign: 'center',
    color: colors.primaryTextOnDark,
  },
  footer: {
    paddingBottom: 24,
    alignItems: 'center',
    gap: 12,
  },
  progressTrack: {
    width: 96,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.progressTrackDark,
    overflow: 'hidden',
  },
  progressActive: {
    width: 40,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.successAccent,
  },
  loadingLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: colors.primaryTextOnDark,
  },
});
