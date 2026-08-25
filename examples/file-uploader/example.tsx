import { FileUploader } from '@react-toolkitshahan348/file-uploader';

/**
 * Minimal FileUploader usage.
 * Provide your own `onUpload` â€” the package does not upload to a server by itself.
 */
export function FileUploaderExample() {
  return (
    <FileUploader
      accept="image/*,.pdf"
      maxSize={5 * 1024 * 1024}
      maxFiles={5}
      multiple
      label="Drop files here or click to browse"
      hint="Images or PDFs up to 5 MB"
      onUpload={async (file, { onProgress }) => {
        // Replace with your upload logic (XHR, fetch, S3, etc.)
        for (let i = 0; i <= 100; i += 20) {
          onProgress(i);
          await new Promise((r) => setTimeout(r, 80));
        }
        console.log('Uploaded', file.name);
      }}
      onReject={(file, reason) => {
        console.warn(`${file.name}: ${reason}`);
      }}
    />
  );
}
