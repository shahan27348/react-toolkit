import type { ReactNode } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';

export default function ToastDocsPage(): ReactNode {
  return (
    <>
      <h1>Toast</h1>
      <p className="lead">Promise-aware toast notifications with positions, actions, and types.</p>

      <h2>Install</h2>
      <CodeBlock>{`npm install @react-toolkitshahan348/toast`}</CodeBlock>

      <h2>Basic usage</h2>
      <CodeBlock>{`import { toast, Toaster } from '@react-toolkitshahan348/toast';
import '@react-toolkitshahan348/toast/styles.css';

<>
  <Toaster position="top-right" />
  <button onClick={() => toast.success('Saved')}>Save</button>
  <button
    onClick={() =>
      toast.promise(fetch('/api'), {
        loading: 'Loadingâ€¦',
        success: 'Done',
        error: 'Failed',
      })
    }
  >
    Run
  </button>
</>`}</CodeBlock>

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
              <code>toast.success / error / warning / info / loading</code>
            </td>
            <td>Typed helpers; return toast id.</td>
          </tr>
          <tr>
            <td>
              <code>toast.promise</code>
            </td>
            <td>loading â†’ success/error messaging.</td>
          </tr>
          <tr>
            <td>
              <code>toast.dismiss / clear / update</code>
            </td>
            <td>Lifecycle helpers.</td>
          </tr>
          <tr>
            <td>
              <code>Toaster</code> props
            </td>
            <td>
              <code>position</code>, <code>maxVisible</code>, <code>duration</code>,{' '}
              <code>gap</code>, <code>offset</code>, <code>toastOptions</code>
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Customization</h2>
      <p>
        Pass <code>icon</code>, <code>description</code>, <code>action</code>, and{' '}
        <code>className</code> per toast. Theme via <code>.rt-toast</code> CSS after importing
        styles.
      </p>

      <h2>Accessibility</h2>
      <p>
        Toasts use a live region pattern. Keep messages short. Prefer dismissible toasts for errors
        that need acknowledgment.
      </p>
    </>
  );
}
