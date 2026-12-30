import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Handles a release asset download (APK on Android, installer on Windows). GitHub answers release
 * downloads with a Content-Disposition attachment, so the page itself never navigates away.
 * The short "starting" state only exists to acknowledge the click.
 */
export function useDownload(url?: string) {
  const [busy, setBusy] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const trigger = useCallback(() => {
    if (!url) return;
    setBusy(true);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.rel = 'noopener';
    anchor.download = url.split('/').pop() ?? 'download';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    timer.current = window.setTimeout(() => setBusy(false), 1800);
  }, [url]);

  return { busy, trigger };
}
