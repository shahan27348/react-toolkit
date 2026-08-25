import type { ReactNode } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';

export default function ImageCompressorDocsPage(): ReactNode {
  return (
    <>
      <h1>Image Compressor</h1>
      <p className="lead">
        Browser-based image compression with resize, quality control, and JPEG / PNG / WebP output.
      </p>

      <h2>Install</h2>
      <CodeBlock>{`npm install @react-toolkitshahan348/image-compressor`}</CodeBlock>

      <h2>Basic usage</h2>
      <CodeBlock>{`import { ImageCompressor } from '@react-toolkitshahan348/image-compressor';
import '@react-toolkitshahan348/image-compressor/styles.css';

<ImageCompressor
  options={{ quality: 0.8, maxWidth: 1600, mimeType: 'image/webp' }}
  onComplete={(results) => console.log(results)}
/>`}</CodeBlock>

      <h2>Key props / API</h2>
      <table className="api-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>options</code>
            </td>
            <td>
              <code>CompressImageOptions</code>
            </td>
            <td>
              <code>quality</code>, <code>maxWidth</code>, <code>maxHeight</code>,{' '}
              <code>mimeType</code>, <code>includePreview</code>
            </td>
          </tr>
          <tr>
            <td>
              <code>multiple</code>
            </td>
            <td>
              <code>boolean</code>
            </td>
            <td>Default true.</td>
          </tr>
          <tr>
            <td>
              <code>onComplete</code> / <code>onError</code>
            </td>
            <td>callbacks</td>
            <td>Batch success and failure.</td>
          </tr>
          <tr>
            <td>
              <code>compressImage</code> / <code>compressImages</code>
            </td>
            <td>functions</td>
            <td>Headless helpers exported from the package.</td>
          </tr>
        </tbody>
      </table>

      <h2>Customization</h2>
      <p>
        Pass compression <code>options</code> and style the root with <code>className</code>. The UI
        includes quality and MIME controls; override CSS under <code>.rt-image-compressor</code>.
      </p>

      <h2>Accessibility</h2>
      <p>
        Provide a clear <code>aria-label</code> for the file picker. Progress and error messages are
        shown in the component UI â€” keep them visible.
      </p>
    </>
  );
}
