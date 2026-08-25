import type { CSSProperties, ReactNode } from 'react';

export interface ActivityUser {
  name: string;
  avatarUrl?: string;
}

export interface ActivityEvent {
  id: string;
  user: ActivityUser;
  /** Verb describing what happened, e.g. "created", "updated". */
  action: string;
  /** Optional object of the action, e.g. "Invoice #42". */
  target?: string;
  /** Event time as Date, ISO string, or epoch ms. */
  timestamp: Date | string | number;
  /** Optional free-form metadata shown beneath the event. */
  metadata?: ReactNode;
  /** Optional leading icon overriding the avatar. */
  icon?: ReactNode;
}

export interface ActivityLogProps {
  /** Events to render, newest or oldest — order is preserved. */
  events: ActivityEvent[];
  /** When true, events are grouped under day headings. Default: false. */
  groupByDate?: boolean;
  /** Locale used for date/time formatting. */
  locale?: string;
  /** Custom relative/absolute time formatter. */
  formatTimestamp?: (timestamp: Date) => string;
  /** Override rendering for a single event row. */
  renderEvent?: (event: ActivityEvent, formattedTime: string) => ReactNode;
  /** Empty-state content when there are no events. */
  emptyMessage?: ReactNode;
  /** Extra class name on the root. */
  className?: string;
  /** Inline styles on the root. */
  style?: CSSProperties;
}

export interface ActivityDayGroup {
  key: string;
  label: string;
  events: ActivityEvent[];
}
