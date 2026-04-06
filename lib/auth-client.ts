export const ACCESS_TOKEN_KEY = "accessToken";
const SESSION_COOKIE = "auth=1; path=/; max-age=604800; samesite=lax";
const CLEAR_COOKIE = "auth=; path=/; max-age=0; samesite=lax";

export function getAccessToken() {
  return window.localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function hasAccessToken() {
  return Boolean(getAccessToken());
}

export function persistSession(token: string) {
  window.localStorage.setItem(ACCESS_TOKEN_KEY, token);
  document.cookie = SESSION_COOKIE;
  window.dispatchEvent(new Event("auth-state-change"));
}

export function syncSessionCookie() {
  document.cookie = hasAccessToken() ? SESSION_COOKIE : CLEAR_COOKIE;
}

export function clearSession() {
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  document.cookie = CLEAR_COOKIE;
  window.dispatchEvent(new Event("auth-state-change"));
}

export function createDemoToken(email: string) {
  return `${email}:${Date.now()}`;
}
