# @react-toolkitshahan348/file-uploader

Drag-and-drop file uploader for React with progress, previews, and validation.

## Install

```bash
npm install @react-toolkitshahan348/file-uploader
```

## Usage

```tsx
import { FileUploader } from '@react-toolkitshahan348/file-uploader';
import '@react-toolkitshahan348/file-uploader/styles.css';

<FileUploader
  accept="image/*"
  maxSize={5 * 1024 * 1024}
  onUpload={async (file, { onProgress }) => {
    // upload anywhere you want
  }}
/>
```

## Docs

https://github.com/shahan27348/react-toolkit/tree/main/packages/file-uploader
