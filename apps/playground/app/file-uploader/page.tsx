'use client';

import { FileUploader } from '@react-toolkitshahan348/file-uploader';
import type { ReactElement } from 'react';

import '@react-toolkitshahan348/file-uploader/styles.css';

async function simulateUpload(
  _file: File,
  { onProgress }: { onProgress: (percent: number) => void },
): Promise<void> {
  for (let i = 0; i <= 100; i += 10) {
    await new Promise((resolve) => setTimeout(resolve, 120));
    onProgress(i);
  }
}

export default function FileUploaderDemoPage(): ReactElement {
  return (
    <>
      <h1>File Uploader</h1>
      <p className="lead">Drop files to simulate upload progress with setTimeout.</p>
      <div className="pg-panel">
        <FileUploader
          accept="image/*,.pdf,.txt"
          maxSize={8 * 1024 * 1024}
          maxFiles={5}
          label="Drop files here or click to browse"
          hint="Images, PDF, or text Â· max 8 MB"
          onUpload={simulateUpload}
        />
      </div>
    </>
  );
}
