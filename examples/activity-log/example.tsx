import { ActivityLog, type ActivityEvent } from '@react-toolkitshahan348/activity-log';

/**
 * Minimal ActivityLog usage.
 * Pass events; optionally group by day. Rendering is fully client-side.
 */
const events: ActivityEvent[] = [
  {
    id: '1',
    user: { name: 'Alex Kim' },
    action: 'created',
    target: 'Invoice #1042',
    timestamp: Date.now() - 1000 * 60 * 12,
  },
  {
    id: '2',
    user: { name: 'Sam Rivera', avatarUrl: 'https://i.pravatar.cc/64?u=sam' },
    action: 'updated',
    target: 'Project brief',
    timestamp: Date.now() - 1000 * 60 * 60 * 5,
    metadata: 'Changed due date to Friday',
  },
  {
    id: '3',
    user: { name: 'Alex Kim' },
    action: 'commented on',
    target: 'Design review',
    timestamp: Date.now() - 1000 * 60 * 60 * 28,
  },
];

export function ActivityLogExample() {
  return (
    <ActivityLog
      events={events}
      groupByDate
      emptyMessage="No activity yet"
    />
  );
}
