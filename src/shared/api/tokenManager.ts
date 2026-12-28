type SessionExpiredListener = () => void;

let accessToken: string | null = null;

let sessionVersion = 0;

const listeners = new Set<SessionExpiredListener>();

export function setAccessToken(token: string): void {
  accessToken = token;
  sessionVersion++;
}

export function getAccessToken(): string | null {
  return accessToken;
}

export function getSessionVersion(): number {
  return sessionVersion;
}

export function clearAccessToken(): void {
  accessToken = null;
  sessionVersion++;
}

export function subscribeToSessionExpired(
  listener: SessionExpiredListener,
): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function notifySessionExpired(requestSessionVersion: number): void {
  if (!accessToken || requestSessionVersion !== sessionVersion) {
    return;
  }

  for (const listener of listeners) {
    listener();
  }
}
