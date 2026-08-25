import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type CSSProperties,
  type DragEvent,
  type KeyboardEvent,
  type ReactElement,
} from 'react';
import type { FileUploaderProps, UploadFileItem, UploadStatus } from './types';
import {
  clampProgress,
  createFileId,
  createPreviewUrl,
  formatBytes,
  isImageFile,
  revokePreviewUrl,
  validateFile,
} from './utils';

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export function FileUploader({
  accept,
  maxSize,
  maxFiles,
  multiple = true,
  disabled = false,
  validate,
  onUpload,
  onChange,
  onReject,
  className,
  style,
  'aria-label': ariaLabel = 'File upload dropzone',
  label = 'Drag & drop files here, or click to browse',
  hint,
  autoUpload = true,
  slots,
}: FileUploaderProps): ReactElement {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const itemsRef = useRef<UploadFileItem[]>([]);
  const [items, setItems] = useState<UploadFileItem[]>([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const dragDepthRef = useRef(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      for (const item of itemsRef.current) {
        revokePreviewUrl(item.previewUrl);
      }
    };
  }, []);

  const commitItems = useCallback(
    (next: UploadFileItem[] | ((prev: UploadFileItem[]) => UploadFileItem[])) => {
      setItems((prev) => {
        const resolved = typeof next === 'function' ? next(prev) : next;
        itemsRef.current = resolved;
        onChange?.(resolved);
        return resolved;
      });
    },
    [onChange],
  );

  const updateItem = useCallback(
    (id: string, patch: Partial<UploadFileItem>) => {
      commitItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      );
    },
    [commitItems],
  );

  const runUpload = useCallback(
    async (id: string, file: File) => {
      updateItem(id, { status: 'uploading', progress: 0, error: null });

      try {
        await onUpload(file, {
          onProgress: (percent) => {
            if (!mountedRef.current) {
              return;
            }
            updateItem(id, { progress: clampProgress(percent), status: 'uploading' });
          },
        });

        if (!mountedRef.current) {
          return;
        }
        updateItem(id, { status: 'success', progress: 100, error: null });
      } catch (error) {
        if (!mountedRef.current) {
          return;
        }
        const message = error instanceof Error ? error.message : String(error);
        updateItem(id, { status: 'error', error: message, progress: 0 });
      }
    },
    [onUpload, updateItem],
  );

  const ingestFiles = useCallback(
    (incoming: FileList | File[]) => {
      if (disabled) {
        return;
      }

      const list = Array.from(incoming);
      if (list.length === 0) {
        return;
      }

      const current = itemsRef.current;
      let base = current;

      if (!multiple) {
        for (const existing of current) {
          revokePreviewUrl(existing.previewUrl);
        }
        base = [];
      }

      const remaining =
        maxFiles !== undefined ? Math.max(0, maxFiles - base.length) : Number.POSITIVE_INFINITY;

      if (remaining === 0) {
        for (const file of list) {
          onReject?.(file, `Maximum of ${String(maxFiles)} file(s) allowed`);
        }
        return;
      }

      const limit = multiple ? remaining : 1;
      const candidates = list.slice(0, Number.isFinite(limit) ? limit : list.length);
      const overflow = list.slice(candidates.length);

      for (const file of overflow) {
        onReject?.(
          file,
          maxFiles !== undefined
            ? `Maximum of ${String(maxFiles)} file(s) allowed`
            : 'Only one file is allowed',
        );
      }

      const accepted: UploadFileItem[] = [];
      for (const file of candidates) {
        const reason = validateFile(file, { accept, maxSize, validate });
        if (reason) {
          onReject?.(file, reason);
          continue;
        }
        accepted.push({
          id: createFileId(),
          file,
          status: 'idle',
          progress: 0,
          error: null,
          previewUrl: createPreviewUrl(file),
        });
      }

      if (accepted.length === 0) {
        if (!multiple) {
          commitItems([]);
        }
        return;
      }

      const next = [...base, ...accepted];
      commitItems(next);

      if (autoUpload) {
        for (const item of accepted) {
          void runUpload(item.id, item.file);
        }
      }
    },
    [
      accept,
      autoUpload,
      commitItems,
      disabled,
      maxFiles,
      maxSize,
      multiple,
      onReject,
      runUpload,
      validate,
    ],
  );

  const openFileDialog = useCallback(() => {
    if (disabled) {
      return;
    }
    inputRef.current?.click();
  }, [disabled]);

  const removeItem = useCallback(
    (id: string) => {
      commitItems((prev) => {
        const target = prev.find((item) => item.id === id);
        if (target) {
          revokePreviewUrl(target.previewUrl);
        }
        return prev.filter((item) => item.id !== id);
      });
    },
    [commitItems],
  );

  const retryItem = useCallback(
    (id: string) => {
      const item = itemsRef.current.find((entry) => entry.id === id);
      if (!item || disabled) {
        return;
      }
      void runUpload(item.id, item.file);
    },
    [disabled, runUpload],
  );

  const onInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      ingestFiles(files);
    }
    event.target.value = '';
  };

  const onDragEnter = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (disabled) {
      return;
    }
    dragDepthRef.current += 1;
    setIsDragActive(true);
  };

  const onDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
    if (dragDepthRef.current === 0) {
      setIsDragActive(false);
    }
  };

  const onDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!disabled) {
      event.dataTransfer.dropEffect = 'copy';
    }
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    dragDepthRef.current = 0;
    setIsDragActive(false);
    if (disabled) {
      return;
    }
    if (event.dataTransfer.files.length > 0) {
      ingestFiles(event.dataTransfer.files);
    }
  };

  const onPaste = (event: ClipboardEvent<HTMLDivElement>) => {
    if (disabled) {
      return;
    }
    const files = Array.from(event.clipboardData.files);
    if (files.length === 0) {
      return;
    }
    event.preventDefault();
    ingestFiles(files);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openFileDialog();
    }
  };

  const rootStatus: UploadStatus = disabled
    ? 'disabled'
    : items.some((i) => i.status === 'error')
      ? 'error'
      : items.some((i) => i.status === 'uploading')
        ? 'uploading'
        : items.length > 0 && items.every((i) => i.status === 'success')
          ? 'success'
          : 'idle';

  const defaultHint =
    hint ??
    [
      accept ? `Accepted: ${accept}` : null,
      maxSize ? `Max size: ${formatBytes(maxSize)}` : null,
      maxFiles ? `Max files: ${String(maxFiles)}` : null,
    ]
      .filter(Boolean)
      .join(' · ');

  return (
    <div
      className={cx('rt-file-uploader', `rt-file-uploader--${rootStatus}`, className)}
      style={style}
      data-state={rootStatus}
    >
      <div
        className={cx(
          'rt-file-uploader__dropzone',
          isDragActive && 'rt-file-uploader__dropzone--active',
          disabled && 'rt-file-uploader__dropzone--disabled',
        )}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
        aria-describedby={defaultHint ? `${inputId}-hint` : undefined}
        onClick={openFileDialog}
        onKeyDown={onKeyDown}
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onPaste={onPaste}
      >
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          className="rt-file-uploader__input"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={onInputChange}
          tabIndex={-1}
          aria-hidden="true"
        />

        {slots?.dropzone ? (
          slots.dropzone({ isDragActive, disabled, openFileDialog })
        ) : (
          <div className="rt-file-uploader__dropzone-content">
            <p className="rt-file-uploader__label">{label}</p>
            {defaultHint ? (
              <p id={`${inputId}-hint`} className="rt-file-uploader__hint">
                {defaultHint}
              </p>
            ) : null}
            <p className="rt-file-uploader__paste-hint">Paste files when focused</p>
          </div>
        )}
      </div>

      {items.length > 0 ? (
        <ul className="rt-file-uploader__list" aria-label="Selected files">
          {items.map((item) => {
            const actions = {
              remove: () => {
                removeItem(item.id);
              },
              retry: () => {
                retryItem(item.id);
              },
            };

            if (slots?.fileItem) {
              return (
                <li key={item.id} className="rt-file-uploader__item-slot">
                  {slots.fileItem(item, actions)}
                </li>
              );
            }

            return (
              <li
                key={item.id}
                className={cx(
                  'rt-file-uploader__item',
                  `rt-file-uploader__item--${item.status}`,
                )}
                data-status={item.status}
              >
                <div className="rt-file-uploader__preview" aria-hidden="true">
                  {item.previewUrl && isImageFile(item.file) ? (
                    <img
                      src={item.previewUrl}
                      alt=""
                      className="rt-file-uploader__preview-img"
                    />
                  ) : (
                    <span className="rt-file-uploader__preview-icon">FILE</span>
                  )}
                </div>

                <div className="rt-file-uploader__meta">
                  <span className="rt-file-uploader__name" title={item.file.name}>
                    {item.file.name}
                  </span>
                  <span className="rt-file-uploader__size">{formatBytes(item.file.size)}</span>

                  {item.status === 'uploading' || item.status === 'success' ? (
                    <div
                      className="rt-file-uploader__progress"
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={item.progress}
                      aria-label={`Upload progress for ${item.file.name}`}
                    >
                      <div
                        className="rt-file-uploader__progress-bar"
                        style={{ width: `${String(item.progress)}%` } satisfies CSSProperties}
                      />
                    </div>
                  ) : null}

                  {item.status === 'error' && item.error ? (
                    <span className="rt-file-uploader__error" role="alert">
                      {item.error}
                    </span>
                  ) : null}

                  {item.status === 'success' ? (
                    <span className="rt-file-uploader__success">Uploaded</span>
                  ) : null}
                </div>

                <div className="rt-file-uploader__actions">
                  {item.status === 'error' ? (
                    <button
                      type="button"
                      className="rt-file-uploader__btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        actions.retry();
                      }}
                      disabled={disabled}
                    >
                      Retry
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="rt-file-uploader__btn rt-file-uploader__btn--danger"
                    onClick={(e) => {
                      e.stopPropagation();
                      actions.remove();
                    }}
                    disabled={disabled || item.status === 'uploading'}
                    aria-label={`Remove ${item.file.name}`}
                  >
                    Remove
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      ) : null}

      <div className="rt-file-uploader__live" aria-live="polite" aria-atomic="true">
        {items.some((i) => i.status === 'uploading')
          ? 'Uploading files…'
          : items.some((i) => i.status === 'error')
            ? 'Some uploads failed'
            : items.length > 0 && items.every((i) => i.status === 'success')
              ? 'All files uploaded'
              : ''}
      </div>
    </div>
  );
}

export type {
  FileUploaderProps,
  UploadFileItem,
  OnUpload,
  FileValidateFn,
  UploadHelpers,
  FileUploaderSlots,
  UploadStatus,
} from './types';
