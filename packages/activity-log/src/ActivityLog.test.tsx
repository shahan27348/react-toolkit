import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { ActivityLog } from './ActivityLog';
import {
  formatRelativeTime,
  groupEventsByDate,
  initialsFromName,
  toDate,
} from './format';
import type { ActivityEvent } from './types';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const events: ActivityEvent[] = [
  {
    id: '1',
    user: { name: 'Ada Lovelace' },
    action: 'created',
    target: 'Report A',
    timestamp: '2026-08-25T10:00:00.000Z',
    metadata: 'Initial draft',
  },
  {
    id: '2',
    user: { name: 'Grace Hopper', avatarUrl: 'https://example.com/g.png' },
    action: 'commented on',
    target: 'Report A',
    timestamp: '2026-08-24T15:00:00.000Z',
  },
  {
    id: '3',
    user: { name: 'Alan Turing' },
    action: 'archived',
    target: 'Legacy note',
    timestamp: new Date('2026-08-24T09:00:00.000Z'),
    icon: <span data-testid="custom-icon">★</span>,
  },
];

describe('format helpers', () => {
  it('toDate accepts Date, string, and number', () => {
    const base = new Date('2026-01-01T00:00:00.000Z');
    expect(toDate(base)).toBe(base);
    expect(toDate(base.toISOString()).toISOString()).toBe(base.toISOString());
    expect(toDate(base.getTime()).toISOString()).toBe(base.toISOString());
  });

  it('initialsFromName derives initials', () => {
    expect(initialsFromName('Ada Lovelace')).toBe('AL');
    expect(initialsFromName('Prince')).toBe('PR');
  });

  it('formatRelativeTime returns a relative string', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-08-25T10:05:00.000Z'));
    expect(formatRelativeTime(new Date('2026-08-25T10:00:00.000Z'))).toMatch(/minute/i);
  });

  it('groupEventsByDate groups by calendar day', () => {
    const groups = groupEventsByDate(events, 'en', new Date('2026-08-25T12:00:00.000Z'));
    expect(groups).toHaveLength(2);
    expect(groups[0]?.label).toBe('Today');
    expect(groups[1]?.label).toBe('Yesterday');
  });
});

describe('ActivityLog', () => {
  it('renders event summaries', () => {
    render(<ActivityLog events={events} />);

    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument();
    expect(screen.getByText('created')).toBeInTheDocument();
    expect(screen.getAllByText('Report A').length).toBeGreaterThan(0);
    expect(screen.getByText('Initial draft')).toBeInTheDocument();
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
  });

  it('groups by date when enabled', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-08-25T12:00:00.000Z'));

    render(<ActivityLog events={events} groupByDate />);

    expect(screen.getByText('Today')).toBeInTheDocument();
    expect(screen.getByText('Yesterday')).toBeInTheDocument();
  });

  it('supports custom renderEvent', () => {
    render(
      <ActivityLog
        events={events.slice(0, 1)}
        renderEvent={(event) => <div data-testid="custom-row">{event.id}</div>}
      />,
    );

    expect(screen.getByTestId('custom-row')).toHaveTextContent('1');
  });

  it('shows empty message when there are no events', () => {
    render(<ActivityLog events={[]} emptyMessage="Nothing here" />);
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
  });

  it('uses formatTimestamp when provided', () => {
    render(
      <ActivityLog
        events={events.slice(0, 1)}
        formatTimestamp={() => 'custom-time'}
      />,
    );
    expect(screen.getByText('custom-time')).toBeInTheDocument();
  });
});
