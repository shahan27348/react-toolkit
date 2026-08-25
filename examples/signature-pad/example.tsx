import { useRef } from 'react';
import {
  SignaturePad,
  type SignaturePadHandle,
} from '@react-toolkitshahan348/signature-pad';

/**
 * Minimal SignaturePad usage.
 * Drawing and export (PNG / SVG / Blob) happen on the client via Canvas.
 */
export function SignaturePadExample() {
  const padRef = useRef<SignaturePadHandle>(null);

  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
      <SignaturePad
        ref={padRef}
        width={400}
        height={200}
        penColor="#0f172a"
        background="#ffffff"
        aria-label="Sign here"
        onChange={(isEmpty) => console.log('empty?', isEmpty)}
      />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" onClick={() => padRef.current?.undo()}>
          Undo
        </button>
        <button type="button" onClick={() => padRef.current?.redo()}>
          Redo
        </button>
        <button type="button" onClick={() => padRef.current?.clear()}>
          Clear
        </button>
        <button
          type="button"
          onClick={() => {
            const dataUrl = padRef.current?.toDataURL('image/png');
            console.log(dataUrl);
          }}
        >
          Export PNG
        </button>
      </div>
    </div>
  );
}
