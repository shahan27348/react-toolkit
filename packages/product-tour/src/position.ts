import type { TourPlacement } from './types';

export interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
  bottom: number;
  right: number;
}

export interface TooltipPosition {
  top: number;
  left: number;
  placement: Exclude<TourPlacement, 'auto'>;
}

const TOOLTIP_GAP = 12;
const VIEWPORT_PADDING = 12;

export function getElementRect(selector: string): Rect | null {
  if (typeof document === 'undefined') {
    return null;
  }

  const el = document.querySelector(selector);
  if (!(el instanceof HTMLElement)) {
    return null;
  }

  const rect = el.getBoundingClientRect();
  return {
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height,
    bottom: rect.bottom,
    right: rect.right,
  };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function scorePlacement(
  placement: Exclude<TourPlacement, 'auto'>,
  target: Rect,
  tooltipWidth: number,
  tooltipHeight: number,
  viewportWidth: number,
  viewportHeight: number,
): number {
  const space = {
    top: target.top - VIEWPORT_PADDING,
    bottom: viewportHeight - target.bottom - VIEWPORT_PADDING,
    left: target.left - VIEWPORT_PADDING,
    right: viewportWidth - target.right - VIEWPORT_PADDING,
  };

  const needed = {
    top: tooltipHeight + TOOLTIP_GAP,
    bottom: tooltipHeight + TOOLTIP_GAP,
    left: tooltipWidth + TOOLTIP_GAP,
    right: tooltipWidth + TOOLTIP_GAP,
  };

  return space[placement] - needed[placement];
}

export function resolvePlacement(
  preferred: TourPlacement | undefined,
  target: Rect,
  tooltipWidth: number,
  tooltipHeight: number,
  viewportWidth: number,
  viewportHeight: number,
): Exclude<TourPlacement, 'auto'> {
  const candidates: Exclude<TourPlacement, 'auto'>[] = [
    'bottom',
    'top',
    'right',
    'left',
  ];

  if (preferred && preferred !== 'auto') {
    const preferredScore = scorePlacement(
      preferred,
      target,
      tooltipWidth,
      tooltipHeight,
      viewportWidth,
      viewportHeight,
    );
    if (preferredScore >= 0) {
      return preferred;
    }
  }

  let best: Exclude<TourPlacement, 'auto'> = 'bottom';
  let bestScore = Number.NEGATIVE_INFINITY;

  for (const candidate of candidates) {
    const score = scorePlacement(
      candidate,
      target,
      tooltipWidth,
      tooltipHeight,
      viewportWidth,
      viewportHeight,
    );
    if (score > bestScore) {
      bestScore = score;
      best = candidate;
    }
  }

  return best;
}

export function computeTooltipPosition(
  target: Rect,
  tooltipWidth: number,
  tooltipHeight: number,
  preferred: TourPlacement | undefined,
  viewportWidth: number,
  viewportHeight: number,
): TooltipPosition {
  const placement = resolvePlacement(
    preferred,
    target,
    tooltipWidth,
    tooltipHeight,
    viewportWidth,
    viewportHeight,
  );

  let top = 0;
  let left = 0;

  switch (placement) {
    case 'top':
      top = target.top - tooltipHeight - TOOLTIP_GAP;
      left = target.left + target.width / 2 - tooltipWidth / 2;
      break;
    case 'bottom':
      top = target.bottom + TOOLTIP_GAP;
      left = target.left + target.width / 2 - tooltipWidth / 2;
      break;
    case 'left':
      top = target.top + target.height / 2 - tooltipHeight / 2;
      left = target.left - tooltipWidth - TOOLTIP_GAP;
      break;
    case 'right':
      top = target.top + target.height / 2 - tooltipHeight / 2;
      left = target.right + TOOLTIP_GAP;
      break;
  }

  left = clamp(
    left,
    VIEWPORT_PADDING,
    Math.max(VIEWPORT_PADDING, viewportWidth - tooltipWidth - VIEWPORT_PADDING),
  );
  top = clamp(
    top,
    VIEWPORT_PADDING,
    Math.max(VIEWPORT_PADDING, viewportHeight - tooltipHeight - VIEWPORT_PADDING),
  );

  return { top, left, placement };
}

export function paddedRect(rect: Rect, padding: number): Rect {
  return {
    top: rect.top - padding,
    left: rect.left - padding,
    width: rect.width + padding * 2,
    height: rect.height + padding * 2,
    bottom: rect.bottom + padding,
    right: rect.right + padding,
  };
}
