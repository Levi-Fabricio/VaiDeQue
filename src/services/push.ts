import * as Notifications from 'expo-notifications';
import { Hotfy } from '@hotfyllc/sdk';
import { trackEvent } from './analytics';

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

function toResponseLike(response: Notifications.NotificationResponse) {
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

const notificationsAdapter: HotfyNotificationsAdapter = {
  requestPermissionsAsync: () => Notifications.requestPermissionsAsync(),
  getDevicePushTokenAsync: () => Notifications.getDevicePushTokenAsync(),
  setNotificationHandler: handler =>
    Notifications.setNotificationHandler(handler as Notifications.NotificationHandler | null),
  addNotificationResponseReceivedListener: listener =>
    Notifications.addNotificationResponseReceivedListener(response => {
      listener(toResponseLike(response));
    }),
  getLastNotificationResponseAsync: async () => {
    const response = await Notifications.getLastNotificationResponseAsync();
    return response ? toResponseLike(response) : null;
  },
};

/** Conecta o módulo de notificações ao SDK da Hotfy para registro de token e deep link. */
export function attachHotfyPush(navigate: (path: string) => void): () => void {
  try {
    return Hotfy.attachPush({
      notifications: notificationsAdapter,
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
