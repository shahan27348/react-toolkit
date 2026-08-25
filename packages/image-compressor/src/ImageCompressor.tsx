import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type ReactElement,
} from 'react';
import { compressImages, revokeCompressPreview } from './compressImage';
import type { CompressImageOptions, CompressImageResult, CompressMimeType } from './types';

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) {
    return '0 B';
  }
  if (bytes < 1024) {
    return `${String(bytes)} B`;
  }
  const units = ['KB', 'MB', 'GB'] as const;
  let value = bytes / 1024;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  return `${value.toFixed(value >= 10 || unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

function savingsPercent(original: number, compressed: number): number {
  if (original <= 0) {
    return 0;
  }
  return Math.max(0, Math.round(((original - compressed) / original) * 100));
}

export interface ImageCompressorProps {
  /** Compression options applied to every selected file. */
  options?: CompressImageOptions;
  /** Allow selecting multiple images. Default: true. */
  multiple?: boolean;
  /** Disable interactions. */
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
  /** Called after a batch finishes successfully. */
  onComplete?: (results: CompressImageResult[]) => void;
  /** Called when compression fails. */
  onError?: (error: Error) => void;
  /** Accessible name for the file picker control. */
  'aria-label'?: string;
}

interface PreviewPair {
  id: string;
  originalName: string;
  originalUrl: string;
  result: CompressImageResult;
}

export function ImageCompressor({
  options,
  multiple = true,
  disabled = false,
  className,
  style,
  onComplete,
  onError,
  'aria-label': ariaLabel = 'Choose images to compress',
}: ImageCompressorProps): ReactElement {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const pairsRef = useRef<PreviewPair[]>([]);
  const [pairs, setPairs] = useState<PreviewPair[]>([]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState({ completed: 0, total: 0 });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [quality, setQuality] = useState(options?.quality ?? 0.8);
  const [mimeType, setMimeType] = useState<CompressMimeType>(options?.mimeType ?? 'image/jpeg');
  const [maxWidth, setMaxWidth] = useState(options?.maxWidth ?? 1920);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      for (const pair of pairsRef.current) {
        URL.revokeObjectURL(pair.originalUrl);
        revokeCompressPreview(pair.result);
      }
    };
  }, []);

  const clearPairs = useCallback(() => {
    for (const pair of pairsRef.current) {
      URL.revokeObjectURL(pair.originalUrl);
      revokeCompressPreview(pair.result);
    }
    pairsRef.current = [];
    setPairs([]);
  }, []);

  const runCompression = useCallback(
    async (files: File[]) => {
      if (disabled || files.length === 0) {
        return;
      }

      clearPairs();
      setBusy(true);
      setErrorMessage(null);
      setProgress({ completed: 0, total: files.length });

      const merged: CompressImageOptions = {
        ...options,
        quality,
        mimeType,
        maxWidth: maxWidth > 0 ? maxWidth : undefined,
        includePreview: true,
      };

      try {
        const results = await compressImages(files, merged, (completed, total) => {
          if (mountedRef.current) {
            setProgress({ completed, total });
          }
        });

        if (!mountedRef.current) {
          for (const result of results) {
            revokeCompressPreview(result);
          }
          return;
        }

        const next: PreviewPair[] = results.map((result, index) => {
          const source = files[index];
          return {
            id: `rt-ic-${String(index)}-${String(Date.now())}`,
            originalName: source?.name ?? result.file.name,
            originalUrl: source ? URL.createObjectURL(source) : '',
            result,
          };
        });

        pairsRef.current = next;
        setPairs(next);
        onComplete?.(results);
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        if (mountedRef.current) {
          setErrorMessage(err.message);
        }
        onError?.(err);
      } finally {
        if (mountedRef.current) {
          setBusy(false);
        }
      }
    },
    [clearPairs, disabled, maxWidth, mimeType, onComplete, onError, options, quality],
  );

  const onInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const list = event.target.files;
    if (list && list.length > 0) {
      void runCompression(Array.from(list));
    }
    event.target.value = '';
  };

  const percent =
    progress.total > 0 ? Math.round((progress.completed / progress.total) * 100) : 0;

  return (
    <div
      className={['rt-image-compressor', className].filter(Boolean).join(' ')}
      style={style}
      data-busy={busy ? 'true' : 'false'}
    >
      <div className="rt-image-compressor__controls">
        <label className="rt-image-compressor__field">
          <span>Quality</span>
          <input
            type="range"
            min={0.1}
            max={1}
            step={0.05}
            value={quality}
            disabled={disabled || busy}
            onChange={(e) => {
              setQuality(Number(e.target.value));
            }}
            aria-label="Compression quality"
          />
          <span className="rt-image-compressor__field-value">{quality.toFixed(2)}</span>
        </label>

        <label className="rt-image-compressor__field">
          <span>Format</span>
          <select
            value={mimeType}
            disabled={disabled || busy}
            onChange={(e) => {
              setMimeType(e.target.value as CompressMimeType);
            }}
            aria-label="Output format"
          >
            <option value="image/jpeg">JPEG</option>
            <option value="image/png">PNG</option>
            <option value="image/webp">WebP</option>
          </select>
        </label>

        <label className="rt-image-compressor__field">
          <span>Max width</span>
          <input
            type="number"
            min={1}
            step={1}
            value={maxWidth}
            disabled={disabled || busy}
            onChange={(e) => {
              setMaxWidth(Number(e.target.value) || 0);
            }}
            aria-label="Maximum width"
          />
        </label>
      </div>

      <div className="rt-image-compressor__picker">
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept="image/*"
          multiple={multiple}
          disabled={disabled || busy}
          className="rt-image-compressor__input"
          aria-label={ariaLabel}
          onChange={onInputChange}
        />
        <button
          type="button"
          className="rt-image-compressor__browse"
          disabled={disabled || busy}
          onClick={() => {
            inputRef.current?.click();
          }}
        >
          {busy ? 'Compressing…' : 'Choose images'}
        </button>
      </div>

      {busy ? (
        <div
          className="rt-image-compressor__progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-label="Compression progress"
        >
          <div
            className="rt-image-compressor__progress-bar"
            style={{ width: `${String(percent)}%` }}
          />
          <span className="rt-image-compressor__progress-label">
            {String(progress.completed)} / {String(progress.total)}
          </span>
        </div>
      ) : null}

      {errorMessage ? (
        <p className="rt-image-compressor__error" role="alert">
          {errorMessage}
        </p>
      ) : null}

      {pairs.length > 0 ? (
        <ul className="rt-image-compressor__results" aria-label="Compression results">
          {pairs.map((pair) => (
            <li key={pair.id} className="rt-image-compressor__result">
              <div className="rt-image-compressor__compare">
                <figure className="rt-image-compressor__figure">
                  <img src={pair.originalUrl} alt={`Original ${pair.originalName}`} />
                  <figcaption>
                    Before · {formatBytes(pair.result.originalSize)}
                  </figcaption>
                </figure>
                <figure className="rt-image-compressor__figure">
                  <img
                    src={pair.result.previewUrl ?? ''}
                    alt={`Compressed ${pair.result.file.name}`}
                  />
                  <figcaption>
                    After · {formatBytes(pair.result.compressedSize)} ·{' '}
                    {String(pair.result.width)}×{String(pair.result.height)}
                  </figcaption>
                </figure>
              </div>
              <p className="rt-image-compressor__savings">
                Saved {String(savingsPercent(pair.result.originalSize, pair.result.compressedSize))}
                %
              </p>
              <a
                className="rt-image-compressor__download"
                href={pair.result.previewUrl}
                download={pair.result.file.name}
              >
                Download {pair.result.file.name}
              </a>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="rt-image-compressor__live" aria-live="polite" aria-atomic="true">
        {busy
          ? `Compressing ${String(progress.completed)} of ${String(progress.total)}`
          : pairs.length > 0
            ? `Compressed ${String(pairs.length)} image(s)`
            : ''}
      </div>
    </div>
  );
}
