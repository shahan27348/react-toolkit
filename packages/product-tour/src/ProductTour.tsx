import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type DependencyList,
  type EffectCallback,
  type ReactElement,
} from 'react';
import { createPortal } from 'react-dom';
import {
  computeTooltipPosition,
  getElementRect,
  paddedRect,
  type Rect,
  type TooltipPosition,
} from './position';
import { isTourCompleted, markTourCompleted } from './storage';
import type { ProductTourProps, TourStep } from './types';

function useIsomorphicLayoutEffect(
  effect: EffectCallback,
  deps: DependencyList,
): void {
  const useEffectHook =
    typeof window !== 'undefined' ? useLayoutEffect : useEffect;
  useEffectHook(effect, deps);
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

function getDefaultOpen(
  open: boolean | undefined,
  defaultOpen: boolean | undefined,
  storageKey: string | undefined,
): boolean {
  if (open !== undefined) {
    return open;
  }
  if (isTourCompleted(storageKey)) {
    return false;
  }
  return defaultOpen ?? true;
}

export function ProductTour({
  steps,
  open: openProp,
  defaultOpen,
  onComplete,
  onSkip,
  onStepChange,
  storageKey,
  initialStep = 0,
  className,
  style,
  labels,
  footer,
}: ProductTourProps): ReactElement | null {
  const titleId = useId();
  const descriptionId = useId();
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(() =>
    getDefaultOpen(openProp, defaultOpen, storageKey),
  );
  const [stepIndex, setStepIndex] = useState(() =>
    Math.min(Math.max(initialStep, 0), Math.max(steps.length - 1, 0)),
  );
  const [targetRect, setTargetRect] = useState<Rect | null>(null);
  const [tooltipPos, setTooltipPos] = useState<TooltipPosition | null>(null);

  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : uncontrolledOpen;

  const setOpen = useCallback(
    (next: boolean): void => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
    },
    [isControlled],
  );

  const step: TourStep | undefined = steps[stepIndex];
  const isLast = stepIndex >= steps.length - 1;
  const isFirst = stepIndex <= 0;

  const nextLabel = labels?.next ?? 'Next';
  const previousLabel = labels?.previous ?? 'Previous';
  const skipLabel = labels?.skip ?? 'Skip';
  const finishLabel = labels?.finish ?? 'Finish';

  const measure = useCallback((): void => {
    if (!step) {
      setTargetRect(null);
      setTooltipPos(null);
      return;
    }

    const rect = getElementRect(step.target);
    if (!rect) {
      setTargetRect(null);
      setTooltipPos(null);
      return;
    }

    const padding = step.padding ?? 8;
    const hole = paddedRect(rect, padding);
    setTargetRect(hole);

    const tooltipEl = tooltipRef.current;
    const tooltipWidth = tooltipEl?.offsetWidth ?? 280;
    const tooltipHeight = tooltipEl?.offsetHeight ?? 160;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    setTooltipPos(
      computeTooltipPosition(
        hole,
        tooltipWidth,
        tooltipHeight,
        step.placement,
        viewportWidth,
        viewportHeight,
      ),
    );
  }, [step]);

  useIsomorphicLayoutEffect(() => {
    if (!open || !step) {
      return;
    }

    measure();

    const target = document.querySelector(step.target);
    if (
      target instanceof HTMLElement &&
      typeof target.scrollIntoView === 'function'
    ) {
      target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }

    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (target instanceof HTMLElement) {
      observer?.observe(target);
    }

    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
      observer?.disconnect();
    };
  }, [open, step, measure, stepIndex]);

  useEffect(() => {
    if (open) {
      onStepChange?.(stepIndex);
    }
  }, [open, stepIndex, onStepChange]);

  const finish = useCallback((): void => {
    markTourCompleted(storageKey);
    setOpen(false);
    onComplete?.();
  }, [storageKey, setOpen, onComplete]);

  const skip = useCallback((): void => {
    markTourCompleted(storageKey);
    setOpen(false);
    onSkip?.();
  }, [storageKey, setOpen, onSkip]);

  const goNext = useCallback((): void => {
    if (isLast) {
      finish();
      return;
    }
    setStepIndex((current) => Math.min(current + 1, steps.length - 1));
  }, [isLast, finish, steps.length]);

  const goPrevious = useCallback((): void => {
    setStepIndex((current) => Math.max(current - 1, 0));
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault();
        skip();
        return;
      }
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        event.preventDefault();
        goNext();
        return;
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        event.preventDefault();
        goPrevious();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, skip, goNext, goPrevious]);

  useEffect(() => {
    if (steps.length === 0) {
      return;
    }
    setStepIndex((current) => Math.min(current, steps.length - 1));
  }, [steps.length]);

  if (!open || steps.length === 0 || !step) {
    return null;
  }

  const holeStyle: CSSProperties | undefined = targetRect
    ? {
        top: targetRect.top,
        left: targetRect.left,
        width: targetRect.width,
        height: targetRect.height,
      }
    : undefined;

  const tooltipStyle: CSSProperties | undefined = tooltipPos
    ? {
        top: tooltipPos.top,
        left: tooltipPos.left,
      }
    : undefined;

  const content = (
    <div
      className={cx('rt-tour', className)}
      style={style}
      data-testid="product-tour"
      data-step={stepIndex}
      data-placement={tooltipPos?.placement}
    >
      <div className="rt-tour__overlay" aria-hidden="true">
        <div className="rt-tour__spotlight" style={holeStyle} />
      </div>

      <div
        ref={tooltipRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={step.description ? descriptionId : undefined}
        className={cx(
          'rt-tour__tooltip',
          step.className,
          tooltipPos ? `rt-tour__tooltip--${tooltipPos.placement}` : null,
        )}
        style={tooltipStyle}
      >
        <div className="rt-tour__progress" aria-hidden="true">
          <div
            className="rt-tour__progress-bar"
            style={{
              width: `${((stepIndex + 1) / steps.length) * 100}%`,
            }}
          />
        </div>

        <p className="rt-tour__step-count">
          {stepIndex + 1} / {steps.length}
        </p>

        <h2 id={titleId} className="rt-tour__title">
          {step.title}
        </h2>

        {step.description ? (
          <p id={descriptionId} className="rt-tour__description">
            {step.description}
          </p>
        ) : null}

        <div className="rt-tour__actions">
          <button
            type="button"
            className="rt-tour__button rt-tour__button--ghost"
            onClick={skip}
          >
            {skipLabel}
          </button>

          <div className="rt-tour__nav">
            <button
              type="button"
              className="rt-tour__button rt-tour__button--secondary"
              onClick={goPrevious}
              disabled={isFirst}
            >
              {previousLabel}
            </button>
            <button
              type="button"
              className="rt-tour__button rt-tour__button--primary"
              onClick={goNext}
              data-autofocus="true"
            >
              {isLast ? finishLabel : nextLabel}
            </button>
          </div>
        </div>

        {footer ? <div className="rt-tour__footer">{footer}</div> : null}
      </div>
    </div>
  );

  if (typeof document === 'undefined') {
    return content;
  }

  return createPortal(content, document.body);
}
