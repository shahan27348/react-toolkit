import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { store } from './store';
import type { ToastItem, ToastPosition, ToasterProps, ToastType } from './types';

const POSITIONS: ToastPosition[] = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
];

function DefaultIcon({ type }: { type: ToastType }): ReactElement {
  const common = {
    viewBox: '0 0 24 24',
    width: 18,
    height: 18,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  switch (type) {
    case 'success':
      return (
        <svg {...common}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      );
    case 'error':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M15 9l-6 6M9 9l6 6" />
        </svg>
      );
    case 'warning':
      return (
        <svg {...common}>
          <path d="M12 3 2 20h20L12 3z" />
          <path d="M12 10v4M12 17h.01" />
        </svg>
      );
    case 'loading':
      return (
        <svg {...common} className="rt-toast__spinner">
          <circle cx="12" cy="12" r="9" opacity="0.25" />
          <path d="M21 12a9 9 0 0 0-9-9" />
        </svg>
      );
    case 'info':
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8h.01M11 12h1v5h1" />
        </svg>
      );
  }
}

interface ToastCardProps {
  toast: ToastItem;
}

function ToastCard({ toast }: ToastCardProps): ReactElement {
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(100);
  const duration = toast.duration;
  const showProgress = Number.isFinite(duration) && duration > 0;
  const remainingRef = useRef(showProgress ? duration : Infinity);
  const startedAtRef = useRef<number | null>(null);
  const frameRef = useRef<number | null>(null);

  const dismiss = useCallback(
    (auto = false) => {
      if (auto) {
        toast.onAutoClose?.(toast.id);
      }
      store.dismiss(toast.id);
    },
    [toast],
  );

  useEffect(() => {
    remainingRef.current = Number.isFinite(toast.duration) && toast.duration > 0 ? toast.duration : Infinity;
    setProgress(100);
  }, [toast.id, toast.duration]);

  useEffect(() => {
    if (!showProgress || toast.dismissed) {
      return;
    }

    const tick = (now: number): void => {
      if (startedAtRef.current === null) {
        startedAtRef.current = now;
      }

      if (paused) {
        frameRef.current = requestAnimationFrame(tick);
        return;
      }

      const elapsed = now - startedAtRef.current;
      startedAtRef.current = now;
      remainingRef.current = Math.max(0, remainingRef.current - elapsed);
      setProgress(Math.max(0, (remainingRef.current / duration) * 100));

      if (remainingRef.current <= 0) {
        dismiss(true);
        return;
      }

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
      startedAtRef.current = null;
    };
  }, [dismiss, duration, paused, showProgress, toast.dismissed, toast.id]);

  const role = toast.type === 'error' || toast.type === 'warning' ? 'alert' : 'status';

  return (
    <div
      className={[
        'rt-toast',
        `rt-toast--${toast.type}`,
        toast.dismissed ? 'rt-toast--exiting' : 'rt-toast--entering',
        toast.className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={toast.style}
      role={role}
      aria-live={toast.type === 'error' ? 'assertive' : 'polite'}
      aria-atomic="true"
      data-type={toast.type}
      data-dismissed={toast.dismissed ? 'true' : undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="rt-toast__icon" aria-hidden={toast.icon === undefined ? undefined : true}>
        {toast.icon ?? <DefaultIcon type={toast.type} />}
      </div>

      <div className="rt-toast__content">
        <div className="rt-toast__message">{toast.message}</div>
        {toast.description != null ? (
          <div className="rt-toast__description">{toast.description}</div>
        ) : null}
      </div>

      {toast.action ? (
        <button
          type="button"
          className="rt-toast__action"
          onClick={() => {
            toast.action?.onClick();
            dismiss(false);
          }}
        >
          {toast.action.label}
        </button>
      ) : null}

      {toast.dismissible ? (
        <button
          type="button"
          className="rt-toast__close"
          aria-label="Dismiss notification"
          onClick={() => dismiss(false)}
        >
          <svg
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      ) : null}

      {showProgress ? (
        <div className="rt-toast__progress" aria-hidden="true">
          <div
            className="rt-toast__progress-bar"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      ) : null}
    </div>
  );
}

function groupByPosition(
  toasts: readonly ToastItem[],
  fallback: ToastPosition,
): Record<ToastPosition, ToastItem[]> {
  const groups = Object.fromEntries(POSITIONS.map((p) => [p, [] as ToastItem[]])) as Record<
    ToastPosition,
    ToastItem[]
  >;

  for (const toast of toasts) {
    const position = toast.position ?? fallback;
    groups[position].push(toast);
  }

  return groups;
}

function isTop(position: ToastPosition): boolean {
  return position.startsWith('top');
}

export function Toaster({
  position = 'top-right',
  maxVisible = 5,
  duration = 4000,
  gap = 12,
  offset = 16,
  className,
  style,
  toastOptions,
}: ToasterProps): ReactNode {
  const toasts = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    store.setMaxVisible(maxVisible);
  }, [maxVisible]);

  useEffect(() => {
    store.setDefaultPosition(position);
  }, [position]);

  useEffect(() => {
    store.setDefaultDuration(toastOptions?.duration ?? duration);
  }, [duration, toastOptions?.duration]);

  if (!mounted) {
    return null;
  }

  const offsetValue = typeof offset === 'number' ? `${offset}px` : offset;
  const groups = groupByPosition(toasts, position);

  const portals = POSITIONS.map((pos) => {
    const items = groups[pos];
    if (items.length === 0) {
      return null;
    }

    const ordered = isTop(pos) ? [...items].reverse() : items;

    const regionStyle: CSSProperties = {
      '--rt-toast-gap': `${gap}px`,
      '--rt-toast-offset': offsetValue,
      ...style,
    } as CSSProperties;

    return (
      <div
        key={pos}
        className={['rt-toaster', `rt-toaster--${pos}`, className].filter(Boolean).join(' ')}
        style={regionStyle}
        data-position={pos}
      >
        {ordered.map((item) => {
          const merged: ToastItem = {
            ...item,
            dismissible: toastOptions?.dismissible ?? item.dismissible,
            className:
              [toastOptions?.className, item.className].filter(Boolean).join(' ') || undefined,
            style: { ...toastOptions?.style, ...item.style },
            icon: item.icon ?? toastOptions?.icon,
          };

          return <ToastCard key={item.id} toast={merged} />;
        })}
      </div>
    );
  });

  return createPortal(<>{portals}</>, document.body);
}
