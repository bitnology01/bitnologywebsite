import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const VISITOR_KEY_STORAGE = 'bitnology_visitor_key';
const SESSION_KEY_STORAGE = 'bitnology_session_key';
function resolveApiV1(): string {
  const raw = (import.meta.env.VITE_API_BASE_URL || '/api/v1').trim().replace(/\/+$/, '');
  return raw.endsWith('/api/v1') ? raw : `${raw}/api/v1`;
}

const API_V1 = resolveApiV1();
const TRACK_ENDPOINT = `${API_V1}/visitors/track`;

function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function getVisitorKey(): string {
  try {
    let key = localStorage.getItem(VISITOR_KEY_STORAGE);
    if (!key) {
      key = createId();
      localStorage.setItem(VISITOR_KEY_STORAGE, key);
    }
    return key;
  } catch {
    return createId();
  }
}

function getSessionKey(): string {
  try {
    let key = sessionStorage.getItem(SESSION_KEY_STORAGE);
    if (!key) {
      key = createId();
      sessionStorage.setItem(SESSION_KEY_STORAGE, key);
    }
    return key;
  } catch {
    return createId();
  }
}

function sendTrackingPayload(
  payload: {
    visitor_key: string;
    session_key: string;
    path: string;
    referrer: string;
    attention_delta_seconds: number;
  },
  useBeacon = false
) {
  const body = JSON.stringify(payload);
  if (useBeacon && typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
    const blob = new Blob([body], { type: 'application/json' });
    if (navigator.sendBeacon(TRACK_ENDPOINT, blob)) {
      return;
    }
  }
  fetch(TRACK_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: useBeacon,
  }).catch(() => {
    // Ignore tracking network errors silently
  });
}

export function VisitorTracker() {
  const location = useLocation();
  const pathRef = useRef(location.pathname);
  const visibleSinceRef = useRef<number | null>(
    typeof document !== 'undefined' && document.visibilityState === 'visible' ? Date.now() : null
  );
  const pendingSecondsRef = useRef(0);

  useEffect(() => {
    pathRef.current = location.pathname;
    const visitorKey = getVisitorKey();
    const sessionKey = getSessionKey();
    sendTrackingPayload({
      visitor_key: visitorKey,
      session_key: sessionKey,
      path: location.pathname,
      referrer: typeof document !== 'undefined' ? document.referrer : '',
      attention_delta_seconds: 0,
    });
  }, [location.pathname]);

  useEffect(() => {
    const visitorKey = getVisitorKey();
    const sessionKey = getSessionKey();

    const collectElapsed = () => {
      if (visibleSinceRef.current !== null) {
        const elapsed = Math.floor((Date.now() - visibleSinceRef.current) / 1000);
        if (elapsed > 0) {
          pendingSecondsRef.current += Math.min(elapsed, 300);
          visibleSinceRef.current = Date.now();
        }
      }
    };

    const flush = (useBeacon = false) => {
      collectElapsed();
      const delta = pendingSecondsRef.current;
      if (delta <= 0) return;
      pendingSecondsRef.current = 0;
      sendTrackingPayload(
        {
          visitor_key: visitorKey,
          session_key: sessionKey,
          path: pathRef.current,
          referrer: typeof document !== 'undefined' ? document.referrer : '',
          attention_delta_seconds: delta,
        },
        useBeacon
      );
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        visibleSinceRef.current = Date.now();
      } else {
        flush(true);
        visibleSinceRef.current = null;
      }
    };

    const onPageHide = () => {
      flush(true);
      visibleSinceRef.current = null;
    };

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        flush(false);
      }
    }, 15000);

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pagehide', onPageHide);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', onPageHide);
      flush(true);
    };
  }, []);

  return null;
}
