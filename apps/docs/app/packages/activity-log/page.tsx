import type { ReactNode } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';

export default function ActivityLogDocsPage(): ReactNode {
  return (
    <>
      <h1>Activity Log</h1>
      <p className="lead">Activity and audit log timeline with optional day grouping.</p>

      <h2>Install</h2>
      <CodeBlock>{`npm install @react-toolkitshahan348/activity-log`}</CodeBlock>

      <h2>Basic usage</h2>
      <CodeBlock>{`import { ActivityLog } from '@react-toolkitshahan348/activity-log';
import '@react-toolkitshahan348/activity-log/styles.css';

<ActivityLog
  groupByDate
  events={[
    {
      id: '1',
      user: { name: 'Ada Lovelace' },
      action: 'created',
      target: 'Invoice #42',
      timestamp: Date.now() - 3600_000,
    },
  ]}
/>`}</CodeBlock>

      <h2>Key props / API</h2>
      <table className="api-table">
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>events</code>
            </td>
            <td>
              <code>ActivityEvent[]</code>
            </td>
            <td>id, user, action, optional target / metadata / icon.</td>
          </tr>
          <tr>
            <td>
              <code>groupByDate</code>
            </td>
            <td>
              <code>boolean</code>
            </td>
            <td>Group under day headings.</td>
          </tr>
          <tr>
            <td>
              <code>locale</code> / <code>formatTimestamp</code>
            </td>
            <td>string / fn</td>
            <td>Formatting control.</td>
          </tr>
          <tr>
            <td>
              <code>renderEvent</code>
            </td>
            <td>fn</td>
            <td>Custom row rendering.</td>
          </tr>
        </tbody>
      </table>

      <h2>Customization</h2>
      <p>
        Use <code>renderEvent</code>, <code>emptyMessage</code>, and CSS under{' '}
        <code>.rt-activity-log</code>. Helpers like <code>formatRelativeTime</code> are exported for
        headless use.
      </p>

      <h2>Accessibility</h2>
      <p>
        Provide readable action/target text. Avatars should have meaningful names via{' '}
        <code>user.name</code>. Prefer chronological clarity over decorative noise.
      </p>
    </>
  );
}
