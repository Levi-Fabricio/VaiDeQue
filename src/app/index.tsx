import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Route } from 'lucide-react-native';
import { Page } from '../components/Page';
import { ActionButton } from '../components/PrimaryButton';
import { showBootAppOpenAd } from '../services/ads';
import { trackScreenView } from '../services/analytics';
import { getInitialPushPath } from '../services/push';
import { startRoute } from '../services/session';
import { colors, radius } from '../theme/tokens';

const MIN_SPLASH_MS = 2200;

function wait(ms: number) {
  return new Promise<void>(resolve => setTimeout(resolve, ms));
}

export default function Splash() {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);

  const [logoScale] = useState(() => new Animated.Value(0.8));
  const [logoOpacity] = useState(() => new Animated.Value(0));
  const [textTranslate] = useState(() => new Animated.Value(14));
  const [textOpacity] = useState(() => new Animated.Value(0));
  const [pulseScale] = useState(() => new Animated.Value(1));
  const [pulseOpacity] = useState(() => new Animated.Value(0.45));
  const [barTranslate] = useState(() => new Animated.Value(-56));

  useEffect(() => {
    const entrance = Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 6,
        tension: 60,
        useNativeDriver: true,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.delay(180),
        Animated.parallel([
          Animated.timing(textOpacity, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(textTranslate, {
            toValue: 0,
            duration: 500,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
        ]),
      ]),
    ]);

    const pulseLoop = Animated.loop(
      Animated.parallel([
        Animated.timing(pulseScale, {
          toValue: 1.55,
          duration: 1500,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pulseOpacity, {
          toValue: 0,
          duration: 1500,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );

    const barLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(barTranslate, {
          toValue: 96,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(barTranslate, {
          toValue: -56,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );

    entrance.start();
    pulseLoop.start();
    barLoop.start();

    return () => {
      entrance.stop();
      pulseLoop.stop();
      barLoop.stop();
    };
  }, [barTranslate, logoOpacity, logoScale, pulseOpacity, pulseScale, textOpacity, textTranslate]);

  useEffect(() => {
    trackScreenView('Splash');
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([startRoute(), getInitialPushPath(), showBootAppOpenAd(), wait(MIN_SPLASH_MS)])
      .then(([defaultPath, pushPath]) => {
        if (!active) return;
        router.replace((pushPath ?? defaultPath) as never);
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
        <View style={styles.logoArea}>
          <View style={styles.ringStatic} />
          <Animated.View
            style={[
              styles.ringPulse,
              { opacity: pulseOpacity, transform: [{ scale: pulseScale }] },
            ]}
          />
          <Animated.View
            style={[
              styles.logoCard,
              { opacity: logoOpacity, transform: [{ scale: logoScale }] },
            ]}
          >
            <Route size={40} color={colors.white} strokeWidth={2.3} />
          </Animated.View>
        </View>

        <Animated.View
          style={[
            styles.copy,
            { opacity: textOpacity, transform: [{ translateY: textTranslate }] },
          ]}
        >
          <Text style={styles.title}>VaiDeQuê?</Text>
          <Text style={styles.subtitle}>Descubra o veículo ideal{'\n'}para sua rotina</Text>
        </Animated.View>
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
              <Animated.View
                style={[styles.progressActive, { transform: [{ translateX: barTranslate }] }]}
              />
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
    gap: 20,
  },
  logoArea: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringStatic: {
    position: 'absolute',
    width: 118,
    height: 118,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(223, 233, 255, 0.2)',
  },
  ringPulse: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: colors.successAccent,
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
  },
  copy: {
    alignItems: 'center',
    gap: 10,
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
    width: 48,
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
