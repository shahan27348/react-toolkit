import type { ReactNode } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';

export default function CopyButtonDocsPage(): ReactNode {
  return (
    <>
      <h1>Copy Button</h1>
      <p className="lead">Accessible copy-to-clipboard button with idle / copied feedback.</p>

      <h2>Install</h2>
      <CodeBlock>{`npm install @react-toolkitshahan348/copy-button`}</CodeBlock>

      <h2>Basic usage</h2>
      <CodeBlock>{`import { CopyButton } from '@react-toolkitshahan348/copy-button';
import '@react-toolkitshahan348/copy-button/styles.css';

<CopyButton text="npm install @react-toolkitshahan348/copy-button" />`}</CodeBlock>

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
              <code>text</code>
            </td>
            <td>
              <code>string</code>
            </td>
            <td>Required. Value copied to the clipboard.</td>
          </tr>
          <tr>
            <td>
              <code>copyLabel</code> / <code>copiedLabel</code>
            </td>
            <td>
              <code>string</code>
            </td>
            <td>Button labels for idle / success states.</td>
          </tr>
          <tr>
            <td>
              <code>resetTimeout</code>
            </td>
            <td>
              <code>number</code>
            </td>
            <td>Ms before resetting (default 2000).</td>
          </tr>
          <tr>
            <td>
              <code>onCopy</code> / <code>onError</code>
            </td>
            <td>callbacks</td>
            <td>Success and failure hooks.</td>
          </tr>
          <tr>
            <td>
              <code>copyTextToClipboard</code>
            </td>
            <td>function</td>
            <td>Headless clipboard helper.</td>
          </tr>
        </tbody>
      </table>

      <h2>Customization</h2>
      <p>
        Pass icons via <code>copyIcon</code> / <code>copiedIcon</code>, or children. Style{' '}
        <code>.rt-copy-button</code> after importing CSS.
      </p>

      <h2>Accessibility</h2>
      <p>
        Implemented as a native button. Label changes communicate success. Requires a secure context
        for the Clipboard API in most browsers.
      </p>
    </>
  );
}
