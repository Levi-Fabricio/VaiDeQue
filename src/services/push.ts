import { requireOptionalNativeModule } from 'expo-modules-core';
import type * as NotificationsTypes from 'expo-notifications';
import { Hotfy } from '@hotfyllc/sdk';
import { trackEvent } from './analytics';

type NotificationsModule = typeof NotificationsTypes;
type PushRouteResolver = (params: Record<string, unknown>) => string | null;
type AttachPushOptions = Parameters<typeof Hotfy.attachPush>[0];
type HotfyNotificationsAdapter = AttachPushOptions['notifications'];

const pushRoutes: Record<string, PushRouteResolver> = {
  home: () => '/home',
  quiz: () => '/quiz',
  resultado: params =>
    typeof params.vehicle_id === 'string' ? `/resultado?id=${params.vehicle_id}` : '/home',
  detalhe: params =>
    typeof params.vehicle_id === 'string' ? `/detalhe?id=${params.vehicle_id}` : '/home',
};

function toResponseLike(response: NotificationsTypes.NotificationResponse) {
  return {
    notification: {
      request: {
        identifier: response.notification.request.identifier,
        content: {
          data: response.notification.request.content.data ?? {},
        },
      },
    },
  };
}

function loadNotificationsModule(): NotificationsModule | null {
  if (!requireOptionalNativeModule('ExpoPushTokenManager')) {
    console.info('[Push] Módulo nativo expo-notifications aguarda nova build Android.');
    return null;
  }

  try {
    // Carregamento sob demanda para não quebrar builds antigas sem o módulo nativo.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('expo-notifications') as NotificationsModule;
  } catch {
    return null;
  }
}

function createAdapter(mod: NotificationsModule): HotfyNotificationsAdapter {
  return {
    requestPermissionsAsync: () => mod.requestPermissionsAsync(),
    getDevicePushTokenAsync: () => mod.getDevicePushTokenAsync(),
    setNotificationHandler: handler =>
      mod.setNotificationHandler(handler as NotificationsTypes.NotificationHandler | null),
    addNotificationResponseReceivedListener: listener =>
      mod.addNotificationResponseReceivedListener(response => {
        listener(toResponseLike(response));
      }),
    getLastNotificationResponseAsync: async () => {
      const response = await mod.getLastNotificationResponseAsync();
      return response ? toResponseLike(response) : null;
    },
  };
}

/** Conecta o módulo de notificações ao SDK da Hotfy para registro de token e deep link. */
export function attachHotfyPush(navigate: (path: string) => void): () => void {
  const mod = loadNotificationsModule();
  if (!mod) return () => {};

  try {
    return Hotfy.attachPush({
      notifications: createAdapter(mod),
      navigate,
      routes: pushRoutes,
      requestPermission: true,
      foreground: 'banner',
      coldStart: 'track',
      onOpen: data => {
        trackEvent('push_opened', {
          campaignId: data.campaignId,
          targetScreen: data.targetScreen ?? null,
        });
      },
    });
  } catch {
    return () => {};
  }
}

/** Recupera o destino de push caso o app tenha sido aberto por uma notificação. */
export async function getInitialPushPath(): Promise<string | null> {
  try {
    const dest = await Hotfy.getLaunchPushDestination();
    return dest?.path ?? null;
  } catch {
    return null;
  }
}
