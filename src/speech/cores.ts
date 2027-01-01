// Turns on the use of several processor cores (see public/sw.js). It takes effect when the page is next loaded.
const TRIED = 'cores-tried';

const once = (): boolean => {
  try {
    if (sessionStorage.getItem(TRIED)) return false;
    sessionStorage.setItem(TRIED, '1');
    return true;
  } catch {
    return false;
  }
};

/** Loads the page again if that is needed, at most once. True if it is about to. Without it, recognition is slower but works. */
export const useAllCores = async (): Promise<boolean> => {
  if (globalThis.crossOriginIsolated || !('serviceWorker' in navigator)) return false;
  try {
    await navigator.serviceWorker.register('./sw.js');
    await navigator.serviceWorker.ready;
  } catch (e) {
    console.warn('Speech recognition will use one core', e);
    return false;
  }
  if (!once()) return false;
  location.reload();
  return true;
};
