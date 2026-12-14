import { useEffect, useState, type PropsWithChildren } from 'react';
import { Animated, Easing, type StyleProp, type ViewStyle } from 'react-native';

interface FadeSlideInProps {
  delay?: number;
  duration?: number;
  offset?: number;
  triggerKey?: string | number;
  style?: StyleProp<ViewStyle>;
}

/** Anima a entrada de um bloco com fade-in e deslizamento vertical suave. */
export function FadeSlideIn({
  children,
  delay = 0,
  duration = 380,
  offset = 14,
  triggerKey = 'default',
  style,
}: PropsWithChildren<FadeSlideInProps>) {
  const [opacity] = useState(() => new Animated.Value(0));
  const [translateY] = useState(() => new Animated.Value(offset));

  useEffect(() => {
    opacity.setValue(0);
    translateY.setValue(offset);

    const anim = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);

    anim.start();
    return () => anim.stop();
  }, [delay, duration, offset, opacity, translateY, triggerKey]);

  return (
    <Animated.View style={[style, { opacity, transform: [{ translateY }] }]}>
      {children}
    </Animated.View>
  );
}
