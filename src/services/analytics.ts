import AsyncStorage from '@react-native-async-storage/async-storage';
import { Hotfy } from '@hotfyllc/sdk';

let startup: Promise<void> | undefined;
let ready = false;

/** Inicializa o SDK da Hotfy com Analytics, Ads e Device Token habilitados. */
export function initHotfy(): Promise<void> {
  const apiKey = process.env.EXPO_PUBLIC_HOTFY_API_KEY;
  if (!apiKey) {
    console.warn('Configure EXPO_PUBLIC_HOTFY_API_KEY para iniciar o SDK Hotfy.');
    return Promise.resolve();
  }

  startup ??= Hotfy.init({
    apiKey,
    storage: AsyncStorage,
    deviceToken: {},
  })
    .then(() => {
      ready = true;
      console.info('SDK Hotfy inicializado.');
    })
    .catch(() => {
      startup = undefined;
      ready = false;
      console.warn('Falha ao inicializar o SDK Hotfy.');
    });

  return startup;
}

function runWhenReady(action: () => void) {
  if (ready) {
    try {
      action();
    } catch {
      // Evita que falhas de telemetria bloqueiem a navegação do usuário.
    }
    return;
  }

  initHotfy()
    .then(() => {
      if (!ready) return;
      try {
        action();
      } catch {
        // Silencia erros de envio durante a inicialização.
      }
    })
    .catch(() => {});
}

/** Registra visualização de tela no SDK da Hotfy com proteção contra erro de boot. */
export function trackScreenView(screenName: string, properties?: Record<string, unknown>) {
  runWhenReady(() => {
    Hotfy.screen(screenName, properties);
    console.info(`[Hotfy] screen: ${screenName}`, properties ?? {});
  });
}

/** Registra um evento customizado no SDK da Hotfy e envia o lote para inspeção. */
export function trackEvent(eventName: string, properties?: Record<string, unknown>) {
  runWhenReady(() => {
    Hotfy.track(eventName, properties);
    console.info(`[Hotfy] track: ${eventName}`, properties ?? {});
    Hotfy.flush().catch(() => {});
  });
}
