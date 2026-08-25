import type { ReactNode } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';

export default function SignaturePadDocsPage(): ReactNode {
  return (
    <>
      <h1>Signature Pad</h1>
      <p className="lead">
        Digital signature pad with mouse, touch, and pen support. Imperative clear / undo / export
        via ref.
      </p>

      <h2>Install</h2>
      <CodeBlock>{`npm install @react-toolkitshahan348/signature-pad`}</CodeBlock>

      <h2>Basic usage</h2>
      <CodeBlock>{`import { useRef } from 'react';
import { SignaturePad, type SignaturePadHandle } from '@react-toolkitshahan348/signature-pad';
import '@react-toolkitshahan348/signature-pad/styles.css';

function Example() {
  const ref = useRef<SignaturePadHandle>(null);
  return (
    <>
      <SignaturePad ref={ref} width={480} height={200} />
      <button onClick={() => ref.current?.undo()}>Undo</button>
      <button onClick={() => ref.current?.clear()}>Clear</button>
      <button
        onClick={() => {
          const dataUrl = ref.current?.toDataURL();
          console.log(dataUrl);
        }}
      >
        Save
      </button>
    </>
  );
}`}</CodeBlock>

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
              <code>width</code> / <code>height</code>
            </td>
            <td>Logical canvas size (defaults 400Ã—200).</td>
          </tr>
          <tr>
            <td>
              <code>penWidth</code> / <code>penColor</code> / <code>background</code>
            </td>
            <td>Stroke and canvas appearance.</td>
          </tr>
          <tr>
            <td>
              <code>SignaturePadHandle</code>
            </td>
            <td>
              <code>clear</code>, <code>undo</code>, <code>redo</code>, <code>toDataURL</code>,{' '}
              <code>toBlob</code>, <code>toSVG</code>, <code>isEmpty</code>
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Customization</h2>
      <p>
        Adjust pen settings and wrap with your own toolbar. Style{' '}
        <code>.rt-signature-pad</code> for borders and background.
      </p>

      <h2>Accessibility</h2>
      <p>
        Set <code>aria-label</code> on the pad. Expose clear/undo/save as labeled buttons outside
        the canvas for keyboard users who cannot draw.
      </p>
    </>
  );
}
