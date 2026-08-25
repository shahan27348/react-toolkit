'use client';

import { SignaturePad, type SignaturePadHandle } from '@react-toolkitshahan348/signature-pad';
import { useRef, useState, type ReactElement } from 'react';

import '@react-toolkitshahan348/signature-pad/styles.css';

export default function SignaturePadDemoPage(): ReactElement {
  const padRef = useRef<SignaturePadHandle>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [empty, setEmpty] = useState(true);

  return (
    <>
      <h1>Signature Pad</h1>
      <p className="lead">Draw a signature, then clear, undo, or save as a data URL.</p>

      <div className="pg-panel">
        <SignaturePad
          ref={padRef}
          width={520}
          height={220}
          background="#ffffff"
          onChange={(isEmpty) => setEmpty(isEmpty)}
        />
        <div className="pg-row">
          <button type="button" className="pg-btn" onClick={() => padRef.current?.undo()}>
            Undo
          </button>
          <button
            type="button"
            className="pg-btn"
            onClick={() => {
              padRef.current?.clear();
              setPreview(null);
            }}
          >
            Clear
          </button>
          <button
            type="button"
            className="pg-btn pg-btn--primary"
            disabled={empty}
            onClick={() => {
              const dataUrl = padRef.current?.toDataURL('image/png');
              if (dataUrl) {
                setPreview(dataUrl);
              }
            }}
          >
            Save
          </button>
        </div>
        {preview ? (
          <div className="pg-status">
            <div>Saved preview:</div>
            <img src={preview} alt="Saved signature preview" style={{ maxWidth: 320, marginTop: 8 }} />
          </div>
        ) : null}
      </div>
    </>
  );
}
