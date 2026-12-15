import mobileAds, {
  AdEventType,
  AppOpenAd,
  InterstitialAd,
  TestIds,
} from 'react-native-google-mobile-ads';
import {
  Hotfy,
  loadAndShowBootAd,
  showInterstitial,
  startAdPreload,
} from '@hotfyllc/sdk';
import { trackEvent } from './analytics';

let adsInitPromise: Promise<void> | null = null;
let interstitialInstance: InterstitialAd | null = null;
let interstitialLoaded = false;

function ensureMobileAdsReady(): Promise<void> {
  adsInitPromise ??= mobileAds()
    .initialize()
    .then(() => {
      console.info('[Ads] Google Mobile Ads inicializado.');
    })
    .catch(() => {
      // Mantém o fluxo mesmo se o SDK de anúncios falhar ao iniciar.
    });
  return adsInitPromise;
}

/** Inicializa o Google Mobile Ads e conecta impressões ao SDK da Hotfy. */
export function initAds(): () => void {
  ensureMobileAdsReady().then(() => {
    try {
      startAdPreload();
    } catch {
      // Ignora caso a orquestração remota ainda não tenha unidades configuradas.
    }
  });

  return Hotfy.on('impression', event => {
    try {
      Hotfy.trackAdImpression({
        ...event,
        revenueMicros: event.revenueMicros ?? 0,
      });
    } catch {
      // Evita falha caso o CDP ainda esteja iniciando.
    }
  });
}

/** Tenta exibir o anúncio de abertura (App Open) após o SDK estar pronto, sem travar a splash. */
export async function showBootAppOpenAd(): Promise<void> {
  await ensureMobileAdsReady();

  try {
    await Promise.race([
      loadAndShowBootAd(),
      new Promise<void>(resolve => setTimeout(resolve, 1500)),
    ]);
  } catch {
    // Segue para fallback de teste abaixo.
  }

  await new Promise<void>(resolve => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    const timeout = setTimeout(finish, 2000);
    setTimeout(() => {
      try {
        const appOpen = AppOpenAd.createForAdRequest(TestIds.APP_OPEN);
        const unsubLoaded = appOpen.addAdEventListener(AdEventType.LOADED, () => {
          clearTimeout(timeout);
          unsubLoaded();
          try {
            appOpen.show();
          } catch {
            finish();
          }
        });
        const unsubClosed = appOpen.addAdEventListener(AdEventType.CLOSED, () => {
          unsubClosed();
          trackEvent('ad_app_open_shown', { testMode: true });
          finish();
        });
        const unsubError = appOpen.addAdEventListener(AdEventType.ERROR, () => {
          clearTimeout(timeout);
          unsubError();
          finish();
        });
        appOpen.load();
      } catch {
        clearTimeout(timeout);
        finish();
      }
    }, 150);
  });
}

/** Pré-carrega um Interstitial de teste para a transição do quiz ao resultado. */
export function preloadQuizInterstitial(): void {
  if (interstitialInstance) return;
  ensureMobileAdsReady().then(() => {
    if (interstitialInstance) return;
    try {
      const ad = InterstitialAd.createForAdRequest(TestIds.INTERSTITIAL);
      interstitialInstance = ad;
      ad.addAdEventListener(AdEventType.LOADED, () => {
        interstitialLoaded = true;
      });
      ad.addAdEventListener(AdEventType.CLOSED, () => {
        interstitialLoaded = false;
        interstitialInstance = null;
      });
      ad.addAdEventListener(AdEventType.ERROR, () => {
        interstitialLoaded = false;
        interstitialInstance = null;
      });
      ad.load();
    } catch {
      interstitialInstance = null;
      interstitialLoaded = false;
    }
  });
}

/** Exibe o Interstitial (via Hotfy ou TestIds) ao concluir o quiz, sem bloquear em falha. */
export async function showQuizInterstitial(): Promise<void> {
  try {
    await showInterstitial('quiz_to_result');
  } catch {
    // Segue para o fallback local com TestIds.
  }

  if (!interstitialInstance || !interstitialLoaded) return;

  await new Promise<void>(resolve => {
    const ad = interstitialInstance;
    if (!ad) {
      resolve();
      return;
    }

    const timeout = setTimeout(resolve, 4000);
    const unsubscribeClosed = ad.addAdEventListener(AdEventType.CLOSED, () => {
      clearTimeout(timeout);
      unsubscribeClosed();
      trackEvent('ad_interstitial_shown', { placement: 'quiz_to_result', testMode: true });
      resolve();
    });

    try {
      ad.show();
    } catch {
      clearTimeout(timeout);
      unsubscribeClosed();
      resolve();
    }
  });
}
