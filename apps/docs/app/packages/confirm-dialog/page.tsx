import type { ReactNode } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';

export default function ConfirmDialogDocsPage(): ReactNode {
  return (
    <>
      <h1>Confirm Dialog</h1>
      <p className="lead">Promise-based confirm and alert dialogs for React.</p>

      <h2>Install</h2>
      <CodeBlock>{`npm install @react-toolkitshahan348/confirm-dialog`}</CodeBlock>

      <h2>Basic usage</h2>
      <CodeBlock>{`import { ConfirmProvider, confirm, alert } from '@react-toolkitshahan348/confirm-dialog';
import '@react-toolkitshahan348/confirm-dialog/styles.css';

<ConfirmProvider>
  <App />
</ConfirmProvider>

// anywhere under the provider:
const ok = await confirm({
  title: 'Delete item?',
  description: 'This cannot be undone.',
  destructive: true,
});
if (ok) { /* â€¦ */ }

await alert({ title: 'Done', description: 'Your changes were saved.' });`}</CodeBlock>

      <h2>Key props / API</h2>
      <table className="api-table">
        <thead>
          <tr>
            <th>API</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>ConfirmProvider</code>
            </td>
            <td>Wrap your app once.</td>
          </tr>
          <tr>
            <td>
              <code>confirm(options)</code>
            </td>
            <td>
              Resolves <code>true</code> / <code>false</code>. Supports title, description,
              destructive, custom buttons.
            </td>
          </tr>
          <tr>
            <td>
              <code>alert(options)</code>
            </td>
            <td>Single dismiss action; resolves when closed.</td>
          </tr>
        </tbody>
      </table>

      <h2>Customization</h2>
      <p>
        Override confirm/cancel labels, use <code>buttons</code> for custom actions, and style{' '}
        <code>.rt-confirm-dialog</code> after importing CSS.
      </p>

      <h2>Accessibility</h2>
      <p>
        Modal dialog with Escape and backdrop cancel for confirm. Focus is managed while open. Use
        clear titles for destructive actions.
      </p>
    </>
  );
}
