import type { ReactNode } from 'react';
import { CodeBlock } from '../../components/CodeBlock';

export default function QuickStartPage(): ReactNode {
  return (
    <>
      <h1>Quick start</h1>
      <p className="lead">Add a toaster and fire a toast in a few lines.</p>

      <h2>1. Install and import styles</h2>
      <CodeBlock>{`npm install @react-toolkitshahan348/toast`}</CodeBlock>
      <CodeBlock>{`import '@react-toolkitshahan348/toast/styles.css';`}</CodeBlock>

      <h2>2. Mount the Toaster</h2>
      <CodeBlock>{`import { Toaster } from '@react-toolkitshahan348/toast';

export function App() {
  return (
    <>
      <YourApp />
      <Toaster position="top-right" />
    </>
  );
}`}</CodeBlock>

      <h2>3. Call toast from anywhere</h2>
      <CodeBlock>{`import { toast } from '@react-toolkitshahan348/toast';

toast.success('Saved');
toast.error('Something went wrong');

await toast.promise(save(), {
  loading: 'Savingâ€¦',
  success: 'Saved',
  error: 'Save failed',
});`}</CodeBlock>

      <h2>Next steps</h2>
      <ul>
        <li>Browse package pages for props and patterns</li>
        <li>Run the playground for interactive demos</li>
        <li>Read Accessibility and Customization guides</li>
      </ul>
    </>
  );
}
