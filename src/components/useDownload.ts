import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Hands the APK to the browser. GitHub answers release downloads with a
 * Content-Disposition attachment, so the page itself never navigates away.
 * The short "starting" state only exists to acknowledge the click.
 */
export function useDownload(apkUrl?: string) {
  const [busy, setBusy] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const trigger = useCallback(() => {
    if (!apkUrl) return;
    setBusy(true);

    const anchor = document.createElement('a');
    anchor.href = apkUrl;
    anchor.rel = 'noopener';
    anchor.download = apkUrl.split('/').pop() ?? 'app.apk';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    timer.current = window.setTimeout(() => setBusy(false), 1800);
  }, [apkUrl]);

  return { busy, trigger };
}
