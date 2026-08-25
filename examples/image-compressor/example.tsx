import { ImageCompressor, compressImage } from '@react-toolkitshahan348/image-compressor';

/**
 * Minimal ImageCompressor usage (UI) and programmatic compressImage helper.
 * Compression runs entirely in the browser â€” no API keys required.
 */
export function ImageCompressorExample() {
  return (
    <ImageCompressor
      multiple
      options={{
        maxWidth: 1600,
        maxHeight: 1600,
        quality: 0.8,
        mimeType: 'image/webp',
        includePreview: true,
      }}
      onComplete={(results) => {
        for (const result of results) {
          console.log(
            result.file.name,
            `${result.originalSize} â†’ ${result.compressedSize} bytes`,
            result.previewUrl,
          );
        }
      }}
      onError={(error) => console.error(error)}
    />
  );
}

/** Programmatic compression without the UI component. */
export async function compressSelectedFile(file: File) {
  const result = await compressImage(file, {
    maxWidth: 1200,
    quality: 0.75,
    mimeType: 'image/jpeg',
  });
  return result;
}
