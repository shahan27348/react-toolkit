import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from 'react';
import { copyTextToClipboard } from './clipboard';

export interface CopyButtonProps
  extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'onClick' | 'children' | 'onError' | 'onCopy'
  > {
  /** Text to copy to the clipboard. */
  text: string;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Label shown before a successful copy. Default: "Copy". */
  copyLabel?: string;
  /** Label shown after a successful copy. Default: "Copied". */
  copiedLabel?: string;
  /** Optional icon shown before a successful copy. */
  copyIcon?: ReactNode;
  /** Optional icon shown after a successful copy. */
  copiedIcon?: ReactNode;
  /** Milliseconds before resetting to the idle state. Default: 2000. */
  resetTimeout?: number;
  /** Called after a successful copy. */
  onCopy?: (text: string) => void;
  /** Called when copying fails. */
  onError?: (error: Error) => void;
}

export function CopyButton({
  text,
  children,
  className,
  style,
  copyLabel = 'Copy',
  copiedLabel = 'Copied',
  copyIcon,
  copiedIcon,
  resetTimeout = 2000,
  onCopy,
  onError,
  type = 'button',
  disabled,
  ...rest
}: CopyButtonProps): ReactElement {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleClick = useCallback(async () => {
    try {
      await copyTextToClipboard(text);
      if (!mountedRef.current) {
        return;
      }

      setCopied(true);
      onCopy?.(text);

      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        if (mountedRef.current) {
          setCopied(false);
        }
      }, resetTimeout);
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));
      onError?.(err);
    }
  }, [text, onCopy, onError, resetTimeout]);

  const label = copied ? copiedLabel : copyLabel;
  const icon = copied ? copiedIcon : copyIcon;

  return (
    <button
      type={type}
      className={['rt-copy-button', copied ? 'rt-copy-button--copied' : null, className]
        .filter(Boolean)
        .join(' ')}
      style={style}
      disabled={disabled}
      aria-label={label}
      data-state={copied ? 'copied' : 'idle'}
      onClick={() => {
        void handleClick();
      }}
      {...rest}
    >
      {icon ? <span className="rt-copy-button__icon" aria-hidden="true">{icon}</span> : null}
      {children ?? <span className="rt-copy-button__label">{label}</span>}
      <span className="rt-copy-button__live" aria-live="polite" aria-atomic="true">
        {copied ? copiedLabel : ''}
      </span>
    </button>
  );
}
