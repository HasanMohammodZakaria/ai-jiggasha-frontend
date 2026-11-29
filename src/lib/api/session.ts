/**
 * Bridge between the HTTP client and the React tree. The client reports an expired
 * session here; the query provider registers the handler that clears the cache.
 * The flag lets AuthGate tell "session expired" apart from a normal sign-out.
 */
let handler: (() => void) | null = null;
let expired = false;

export function setSessionExpiredHandler(next: (() => void) | null): void {
  handler = next;
}

export function notifySessionExpired(): void {
  expired = true;
  handler?.();
}

/** Returns true once after a session expiry, then resets. */
export function consumeSessionExpiredFlag(): boolean {
  const value = expired;
  expired = false;
  return value;
}
