import { Platform } from 'react-native';
import { requireOptionalNativeModule } from 'expo-modules-core';
import type * as NotificationsTypes from 'expo-notifications';
import { Hotfy } from '@hotfyllc/sdk';
import { trackEvent } from './analytics';

type NotificationsModule = typeof NotificationsTypes;
type PushRouteResolver = (params: Record<string, unknown>) => string | null;
type AttachPushOptions = Parameters<typeof Hotfy.attachPush>[0];
type HotfyNotificationsAdapter = AttachPushOptions['notifications'];

export type PushPermissionState = 'granted' | 'denied' | 'undetermined' | 'unavailable';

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

/** Conecta o módulo de notificações ao SDK da Hotfy sem pedir permissão logo no boot. */
export function attachHotfyPush(navigate: (path: string) => void): () => void {
  const mod = loadNotificationsModule();
  if (!mod) return () => {};

  let cleanup: (() => void) | null = null;
  const timer = setTimeout(() => {
    try {
      cleanup = Hotfy.attachPush({
        notifications: createAdapter(mod),
        navigate,
        routes: pushRoutes,
        requestPermission: false,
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
      cleanup = null;
    }
  }, 250);

  return () => {
    clearTimeout(timer);
    cleanup?.();
  };
}

/** Consulta o status atual da permissão de notificações sem abrir o prompt do sistema. */
export async function getPushPermissionStatus(): Promise<PushPermissionState> {
  const mod = loadNotificationsModule();
  if (!mod) return 'unavailable';
  try {
    const { status } = await mod.getPermissionsAsync();
    return status;
  } catch {
    return 'unavailable';
  }
}

/** Solicita permissão de notificação em momento contextual e sincroniza o token na Hotfy. */
export async function requestPushPermission(): Promise<boolean> {
  const mod = loadNotificationsModule();
  if (!mod) return false;

  try {
    const { status } = await mod.requestPermissionsAsync();
    if (status !== 'granted') return false;

    const { data: token } = await mod.getDevicePushTokenAsync();
    if (typeof token === 'string' && token.length > 0) {
      Hotfy.setNativeToken(token, Platform.OS === 'ios' ? 'ios' : 'android');
    }
    trackEvent('push_permission_granted');
    return true;
  } catch {
    return false;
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
