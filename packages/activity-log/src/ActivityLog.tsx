import { useMemo, type ReactElement, type ReactNode } from 'react';
import {
  formatRelativeTime,
  groupEventsByDate,
  initialsFromName,
  toDate,
} from './format';
import type { ActivityEvent, ActivityLogProps } from './types';

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

function EventAvatar({ event }: { event: ActivityEvent }): ReactElement {
  if (event.icon) {
    return (
      <span className="rt-activity__icon" aria-hidden="true">
        {event.icon}
      </span>
    );
  }

  if (event.user.avatarUrl) {
    return (
      <img
        className="rt-activity__avatar"
        src={event.user.avatarUrl}
        alt=""
        width={36}
        height={36}
      />
    );
  }

  return (
    <span className="rt-activity__avatar rt-activity__avatar--fallback" aria-hidden="true">
      {initialsFromName(event.user.name)}
    </span>
  );
}

function DefaultEvent({
  event,
  formattedTime,
}: {
  event: ActivityEvent;
  formattedTime: string;
}): ReactElement {
  return (
    <li className="rt-activity__item">
      <div className="rt-activity__rail">
        <EventAvatar event={event} />
        <span className="rt-activity__line" aria-hidden="true" />
      </div>

      <div className="rt-activity__body">
        <div className="rt-activity__header">
          <p className="rt-activity__summary">
            <span className="rt-activity__user">{event.user.name}</span>{' '}
            <span className="rt-activity__action">{event.action}</span>
            {event.target ? (
              <>
                {' '}
                <span className="rt-activity__target">{event.target}</span>
              </>
            ) : null}
          </p>
          <time
            className="rt-activity__time"
            dateTime={toDate(event.timestamp).toISOString()}
            title={toDate(event.timestamp).toLocaleString()}
          >
            {formattedTime}
          </time>
        </div>

        {event.metadata ? (
          <div className="rt-activity__metadata">{event.metadata}</div>
        ) : null}
      </div>
    </li>
  );
}

export function ActivityLog({
  events,
  groupByDate = false,
  locale = 'en',
  formatTimestamp,
  renderEvent,
  emptyMessage = 'No activity yet.',
  className,
  style,
}: ActivityLogProps): ReactElement {
  const formatTime = (event: ActivityEvent): string => {
    const date = toDate(event.timestamp);
    return formatTimestamp ? formatTimestamp(date) : formatRelativeTime(date, new Date(), locale);
  };

  const renderRow = (event: ActivityEvent): ReactNode => {
    const formattedTime = formatTime(event);
    if (renderEvent) {
      return (
        <li key={event.id} className="rt-activity__item rt-activity__item--custom">
          {renderEvent(event, formattedTime)}
        </li>
      );
    }
    return <DefaultEvent key={event.id} event={event} formattedTime={formattedTime} />;
  };

  const groups = useMemo(
    () => (groupByDate ? groupEventsByDate(events, locale) : null),
    [events, groupByDate, locale],
  );

  if (events.length === 0) {
    return (
      <div
        className={cx('rt-activity', 'rt-activity--empty', className)}
        style={style}
        data-testid="activity-log"
      >
        <p className="rt-activity__empty">{emptyMessage}</p>
      </div>
    );
  }

  if (groups) {
    return (
      <div className={cx('rt-activity', className)} style={style} data-testid="activity-log">
        {groups.map((group) => (
          <section key={group.key} className="rt-activity__day">
            <h3 className="rt-activity__day-label">{group.label}</h3>
            <ol className="rt-activity__list">{group.events.map(renderRow)}</ol>
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className={cx('rt-activity', className)} style={style} data-testid="activity-log">
      <ol className="rt-activity__list">{events.map(renderRow)}</ol>
    </div>
  );
}
