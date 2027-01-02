const INTRO_KEY = "portfolio-intro-dismissed";
const INTRO_EVENT = "portfolio-intro-dismissed";

export function subscribeIntro(onStoreChange: () => void) {
  window.addEventListener(INTRO_EVENT, onStoreChange);
  return () => window.removeEventListener(INTRO_EVENT, onStoreChange);
}

export function isIntroDismissed() {
  if (window.self !== window.top) return true;
  return sessionStorage.getItem(INTRO_KEY) === "1";
}

export function dismissIntro() {
  sessionStorage.setItem(INTRO_KEY, "1");
  window.dispatchEvent(new Event(INTRO_EVENT));
}

export function getIntroServerSnapshot() {
  return false;
}
