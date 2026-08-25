import {
  useId,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
} from 'react';
import { createPortal } from 'react-dom';
import type { ConfirmButton, ConfirmOptions, DialogRequest } from './types';
import { settle } from './store';
import { useFocusTrap } from './useFocusTrap';

function resolveButtons(request: DialogRequest): ConfirmButton[] {
  const { mode, options } = request;

  if (mode === 'alert') {
    const alertOptions = options as ConfirmOptions;
    return [
      {
        label: alertOptions.confirmText ?? 'OK',
        confirm: true,
        variant: 'default',
        autoFocus: true,
      },
    ];
  }

  const confirmOptions = options as ConfirmOptions;

  if (confirmOptions.buttons && confirmOptions.buttons.length > 0) {
    return confirmOptions.buttons;
  }

  return [
    {
      label: confirmOptions.cancelText ?? 'Cancel',
      confirm: false,
      variant: 'cancel',
    },
    {
      label: confirmOptions.confirmText ?? 'Confirm',
      confirm: true,
      variant: confirmOptions.destructive ? 'destructive' : 'default',
      autoFocus: true,
    },
  ];
}

export interface DialogViewProps {
  request: DialogRequest;
}

export function DialogView({ request }: DialogViewProps): ReactElement {
  const titleId = useId();
  const descriptionId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const options = request.options as ConfirmOptions;
  const buttons = resolveButtons(request);
  const hasDescription = Boolean(options.description);

  useFocusTrap(panelRef, true);

  const close = (confirmed: boolean): void => {
    settle(request.id, confirmed);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>): void => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close(false);
    }
  };

  const onBackdropClick = (event: ReactMouseEvent<HTMLDivElement>): void => {
    if (event.target === event.currentTarget) {
      close(false);
    }
  };

  const dialog = (
    <div
      className="rt-confirm-backdrop"
      data-testid="confirm-backdrop"
      onClick={onBackdropClick}
      onKeyDown={onKeyDown}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={hasDescription ? descriptionId : undefined}
        className={['rt-confirm-dialog', options.className].filter(Boolean).join(' ')}
        style={options.style}
        data-destructive={options.destructive ? 'true' : undefined}
        data-mode={request.mode}
      >
        {options.title ? (
          <h2 id={titleId} className="rt-confirm-title">
            {options.title}
          </h2>
        ) : (
          <h2 id={titleId} className="rt-confirm-title rt-confirm-title--sr">
            {request.mode === 'alert' ? 'Alert' : 'Confirm'}
          </h2>
        )}

        {hasDescription ? (
          <p id={descriptionId} className="rt-confirm-description">
            {options.description}
          </p>
        ) : null}

        <div className="rt-confirm-actions">
          {buttons.map((button, index) => {
            const isConfirm = button.confirm ?? index === buttons.length - 1;
            const variant =
              button.variant ??
              (isConfirm
                ? options.destructive
                  ? 'destructive'
                  : 'default'
                : 'cancel');

            return (
              <button
                key={`${button.label}-${String(index)}`}
                type="button"
                className={`rt-confirm-button rt-confirm-button--${variant}`}
                data-autofocus={button.autoFocus ? 'true' : undefined}
                onClick={() => {
                  close(isConfirm);
                }}
              >
                {button.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (typeof document === 'undefined') {
    return dialog;
  }

  return createPortal(dialog, document.body);
}
