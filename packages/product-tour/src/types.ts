import type { CSSProperties, ReactNode } from 'react';

export type TourPlacement =
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'auto';

export interface TourStep {
  /** CSS selector for the element to highlight. */
  target: string;
  /** Tooltip title. */
  title: string;
  /** Tooltip body copy. */
  description?: string;
  /** Preferred tooltip placement relative to the target. Default: `auto`. */
  placement?: TourPlacement;
  /** Optional padding around the spotlight hole in pixels. Default: 8. */
  padding?: number;
  /** Optional step-specific class name for the tooltip. */
  className?: string;
}

export interface ProductTourProps {
  /** Ordered tour steps. */
  steps: TourStep[];
  /** Controlled open state. */
  open?: boolean;
  /** Uncontrolled initial open state. Default: `true` when not completed. */
  defaultOpen?: boolean;
  /** Called when the tour finishes on the last step. */
  onComplete?: () => void;
  /** Called when the user skips or closes the tour. */
  onSkip?: () => void;
  /** Called whenever the active step index changes. */
  onStepChange?: (index: number) => void;
  /**
   * When set, completion is persisted in `localStorage` under this key.
   * The tour will not auto-open if already completed.
   */
  storageKey?: string;
  /** Starting step index. Default: 0. */
  initialStep?: number;
  /** Extra class name on the root portal container. */
  className?: string;
  /** Inline styles on the root portal container. */
  style?: CSSProperties;
  /** Labels for action buttons. */
  labels?: {
    next?: string;
    previous?: string;
    skip?: string;
    finish?: string;
  };
  /** Optional custom content rendered inside the tooltip footer. */
  footer?: ReactNode;
}
