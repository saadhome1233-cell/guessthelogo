interface AdCallbacks {
  adStarted?: () => void;
  adFinished?: () => void;
  adError?: (error?: string) => void;
}

interface CrazyGamesSDK {
  SDK: {
    init(): Promise<void>;
    environment: 'local' | 'crazygames' | 'disabled';
    game: {
      gameplayStart(): void;
      gameplayStop(): void;
      happyTime(): void;
      loadingStart(): void;
      loadingStop(): void;
      sdkGameLoadingStart(): void;
      sdkGameLoadingStop(): void;
    };
    ad: {
      requestAd(type: 'midgame' | 'rewarded', callbacks?: AdCallbacks): void;
      hasAdblock(): Promise<boolean>;
    };
    user: {
      isUserAccountAvailable: boolean;
      getUser(): Promise<{ username: string; profilePictureUrl: string } | null>;
      getUserToken(): Promise<string>;
      showAuthPrompt(): Promise<{ username: string; profilePictureUrl: string }>;
      systemInfo: {
        browser: string;
        browserVersion: string;
        device: string;
        os: string;
        osVersion: string;
      };
    };
    data: {
      getItem<T>(key: string): Promise<T | null>;
      setItem<T>(key: string, value: T): Promise<void>;
    };
    invite: {
      getInviteLink(roomId: string): Promise<string>;
    };
  };
}

declare global {
  interface Window {
    CrazyGames?: CrazyGamesSDK;
  }
}

let initialized = false;
let initPromise: Promise<void> | null = null;

function getSDK() {
  return window.CrazyGames?.SDK;
}

export function isSDKAvailable(): boolean {
  return typeof window.CrazyGames !== 'undefined' && !!window.CrazyGames.SDK;
}

export function getEnvironment(): 'local' | 'crazygames' | 'disabled' | 'unknown' {
  try {
    return getSDK()?.environment ?? 'unknown';
  } catch {
    return 'unknown';
  }
}

export function isCrazyGames(): boolean {
  return getSDK()?.environment === 'crazygames';
}

export function isLocal(): boolean {
  return getSDK()?.environment === 'local';
}

export async function initCrazyGamesSDK(): Promise<void> {
  if (initialized) return;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      if (!isSDKAvailable()) {
        return;
      }
      await window.CrazyGames!.SDK.init();
      initialized = true;
    } catch {
      // SDK not available (not on CrazyGames)
    }
  })();

  return initPromise;
}

export function gameplayStart(): void {
  try {
    getSDK()?.game.gameplayStart();
  } catch {}
}

export function gameplayStop(): void {
  try {
    getSDK()?.game.gameplayStop();
  } catch {}
}

export function loadingStart(): void {
  try {
    getSDK()?.game.loadingStart();
  } catch {}
}

export function loadingStop(): void {
  try {
    getSDK()?.game.loadingStop();
  } catch {}
}

export function happyTime(): void {
  try {
    getSDK()?.game.happyTime();
  } catch {}
}

export function requestAd(type: 'midgame' | 'rewarded', callbacks?: AdCallbacks): void {
  const sdk = getSDK();
  if (!sdk) {
    callbacks?.adError?.('SDK not available');
    return;
  }
  try {
    sdk.ad.requestAd(type, callbacks);
  } catch {
    callbacks?.adError?.('SDK ad error');
  }
}

export function requestMidgameAd(callbacks?: AdCallbacks): void {
  requestAd('midgame', callbacks);
}

export function requestRewardedAd(callbacks?: AdCallbacks): void {
  requestAd('rewarded', callbacks);
}

export async function hasAdblock(): Promise<boolean> {
  try {
    return await getSDK()?.ad.hasAdblock() ?? false;
  } catch {
    return false;
  }
}

export async function getUser(): Promise<{ username: string; profilePictureUrl: string } | null> {
  try {
    const sdk = getSDK();
    if (!sdk || !sdk.user.isUserAccountAvailable) return null;
    return await sdk.user.getUser();
  } catch {
    return null;
  }
}

export function isUserAccountAvailable(): boolean {
  try {
    return getSDK()?.user.isUserAccountAvailable ?? false;
  } catch {
    return false;
  }
}

export async function getUserToken(): Promise<string | null> {
  try {
    const sdk = getSDK();
    if (!sdk) return null;
    return await sdk.user.getUserToken();
  } catch {
    return null;
  }
}

export async function showAuthPrompt(): Promise<{ username: string; profilePictureUrl: string } | null> {
  try {
    const sdk = getSDK();
    if (!sdk) return null;
    return await sdk.user.showAuthPrompt();
  } catch {
    return null;
  }
}

export async function getDataItem<T>(key: string): Promise<T | null> {
  try {
    const sdk = getSDK();
    if (!sdk) return null;
    return await sdk.data.getItem<T>(key);
  } catch {
    return null;
  }
}

export async function setDataItem<T>(key: string, value: T): Promise<void> {
  try {
    const sdk = getSDK();
    if (!sdk) return;
    await sdk.data.setItem(key, value);
  } catch {}
}

export async function inviteLink(roomId: string): Promise<string | null> {
  try {
    const sdk = getSDK();
    if (!sdk) return null;
    return await sdk.invite.getInviteLink(roomId);
  } catch {
    return null;
  }
}
