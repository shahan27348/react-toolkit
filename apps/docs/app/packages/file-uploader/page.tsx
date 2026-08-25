import type { ReactNode } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';

export default function FileUploaderDocsPage(): ReactNode {
  return (
    <>
      <h1>File Uploader</h1>
      <p className="lead">
        Drag-and-drop file uploader with progress, previews, validation, and a developer-supplied
        upload function.
      </p>

      <h2>Install</h2>
      <CodeBlock>{`npm install @react-toolkitshahan348/file-uploader`}</CodeBlock>

      <h2>Basic usage</h2>
      <CodeBlock>{`import { FileUploader } from '@react-toolkitshahan348/file-uploader';
import '@react-toolkitshahan348/file-uploader/styles.css';

<FileUploader
  accept="image/*,.pdf"
  maxSize={5 * 1024 * 1024}
  onUpload={async (file, { onProgress }) => {
    for (let i = 0; i <= 100; i += 20) {
      await new Promise((r) => setTimeout(r, 150));
      onProgress(i);
    }
  }}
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
              <code>onUpload</code>
            </td>
            <td>
              <code>(file, helpers) =&gt; Promise&lt;void&gt;</code>
            </td>
            <td>Required. Call <code>helpers.onProgress(0â€“100)</code>.</td>
          </tr>
          <tr>
            <td>
              <code>accept</code>
            </td>
            <td>
              <code>string</code>
            </td>
            <td>MIME types / extensions for the input.</td>
          </tr>
          <tr>
            <td>
              <code>maxSize</code> / <code>maxFiles</code>
            </td>
            <td>
              <code>number</code>
            </td>
            <td>Size in bytes; max file count.</td>
          </tr>
          <tr>
            <td>
              <code>multiple</code> / <code>autoUpload</code>
            </td>
            <td>
              <code>boolean</code>
            </td>
            <td>Defaults true.</td>
          </tr>
          <tr>
            <td>
              <code>validate</code> / <code>onReject</code>
            </td>
            <td>functions</td>
            <td>Custom validation and rejection handler.</td>
          </tr>
          <tr>
            <td>
              <code>slots</code>
            </td>
            <td>
              <code>FileUploaderSlots</code>
            </td>
            <td>Override dropzone / file item UI.</td>
          </tr>
        </tbody>
      </table>

      <h2>Customization</h2>
      <p>
        Use <code>label</code>, <code>hint</code>, <code>className</code>, and <code>slots</code> to
        match your design system. Override <code>.rt-file-uploader</code> styles after importing
        the package CSS.
      </p>

      <h2>Accessibility</h2>
      <p>
        The dropzone exposes an accessible name via <code>aria-label</code> (default:{' '}
        &quot;File upload dropzone&quot;). Ensure rejected files surface clear error text for
        assistive tech.
      </p>
    </>
  );
}
