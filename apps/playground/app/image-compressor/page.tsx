'use client';

import { ImageCompressor } from '@react-toolkitshahan348/image-compressor';
import type { ReactElement } from 'react';

import '@react-toolkitshahan348/image-compressor/styles.css';

export default function ImageCompressorDemoPage(): ReactElement {
  return (
    <>
      <h1>Image Compressor</h1>
      <p className="lead">Compress images in the browser with quality and format controls.</p>
      <div className="pg-panel">
        <ImageCompressor
          options={{ quality: 0.8, maxWidth: 1600, mimeType: 'image/jpeg', includePreview: true }}
          onComplete={(results) => {
            console.log(
              'Compressed',
              results.map((r) => ({
                name: r.file.name,
                original: r.originalSize,
                compressed: r.compressedSize,
              })),
            );
          }}
        />
      </div>
    </>
  );
}
