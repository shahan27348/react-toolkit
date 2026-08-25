'use client';

import { ActivityLog, type ActivityEvent } from '@react-toolkitshahan348/activity-log';
import type { ReactElement } from 'react';

import '@react-toolkitshahan348/activity-log/styles.css';

const now = Date.now();

const events: ActivityEvent[] = [
  {
    id: '1',
    user: { name: 'Ada Lovelace' },
    action: 'created',
    target: 'Invoice #1042',
    timestamp: now - 20 * 60_000,
    metadata: 'Amount: $240.00',
  },
  {
    id: '2',
    user: { name: 'Grace Hopper' },
    action: 'commented on',
    target: 'Pull request #88',
    timestamp: now - 3 * 60 * 60_000,
    metadata: 'â€œLooks good â€” ship it.â€',
  },
  {
    id: '3',
    user: { name: 'Alan Turing' },
    action: 'updated',
    target: 'Project settings',
    timestamp: now - 26 * 60 * 60_000,
  },
  {
    id: '4',
    user: { name: 'Katherine Johnson' },
    action: 'invited',
    target: 'morgan@example.com',
    timestamp: now - 50 * 60 * 60_000,
  },
];

export default function ActivityLogDemoPage(): ReactElement {
  return (
    <>
      <h1>Activity Log</h1>
      <p className="lead">Sample timeline events grouped by day.</p>
      <div className="pg-panel">
        <ActivityLog events={events} groupByDate />
      </div>
    </>
  );
}
