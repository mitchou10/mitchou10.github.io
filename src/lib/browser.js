// Safari (macOS and iOS) never contains "Chrome" in its user agent, but every other WebKit/Blink browser
// that says "Safari" does, or carries its own token (CriOS, FxiOS, EdgiOS, Edg, OPR...).
const NOT_SAFARI = /chrome|chromium|crios|fxios|edgios|edg\/|opr\/|opios|android|fennec|samsungbrowser/i;

export function isSafari(userAgent) {
  return /safari/i.test(userAgent) && !NOT_SAFARI.test(userAgent);
}

// `?titlebar=mac` forces the macOS title bar and `?titlebar=default` the regular one, to preview from any browser.
export function prefersMacTitleBar(env = globalThis) {
  const forced = new URLSearchParams(env.location?.search ?? '').get('titlebar');
  if (forced === 'mac') return true;
  if (forced === 'default') return false;
  return isSafari(env.navigator?.userAgent ?? '');
}
