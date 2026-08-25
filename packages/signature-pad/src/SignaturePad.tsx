import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
} from 'react';
import type { Point, SignaturePadHandle, SignaturePadProps, Stroke } from './types';

function cloneStrokes(strokes: Stroke[]): Stroke[] {
  return strokes.map((stroke) => stroke.map((point) => ({ ...point })));
}

function strokesToSvgPath(stroke: Stroke): string {
  if (stroke.length === 0) {
    return '';
  }
  const first = stroke[0];
  if (!first) {
    return '';
  }
  let d = `M ${String(first.x)} ${String(first.y)}`;
  for (let i = 1; i < stroke.length; i += 1) {
    const point = stroke[i];
    if (!point) {
      continue;
    }
    d += ` L ${String(point.x)} ${String(point.y)}`;
  }
  return d;
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const SignaturePad = forwardRef<SignaturePadHandle, SignaturePadProps>(
  function SignaturePad(
    {
      width = 400,
      height = 200,
      penWidth = 2.5,
      penColor = '#0f172a',
      background = 'transparent',
      className,
      style,
      disabled = false,
      onChange,
      onSave,
      'aria-label': ariaLabel = 'Signature pad',
    },
    ref,
  ): ReactElement {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const strokesRef = useRef<Stroke[]>([]);
    const redoStackRef = useRef<Stroke[]>([]);
    const currentStrokeRef = useRef<Stroke | null>(null);
    const drawingRef = useRef(false);
    const dprRef = useRef(1);
    const onChangeRef = useRef(onChange);
    const onSaveRef = useRef(onSave);
    const [revision, setRevision] = useState(0);
    const isEmpty = strokesRef.current.length === 0;

    useEffect(() => {
      onChangeRef.current = onChange;
    }, [onChange]);

    useEffect(() => {
      onSaveRef.current = onSave;
    }, [onSave]);

    const notifyChange = useCallback(() => {
      setRevision((value) => value + 1);
      onChangeRef.current?.(strokesRef.current.length === 0);
    }, []);

    const paint = useCallback(() => {
      const canvas = canvasRef.current;
      if (!canvas) {
        return;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return;
      }

      const dpr = dprRef.current;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (background !== 'transparent') {
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = penColor;

      const allStrokes = [...strokesRef.current];
      if (currentStrokeRef.current && currentStrokeRef.current.length > 0) {
        allStrokes.push(currentStrokeRef.current);
      }

      for (const stroke of allStrokes) {
        if (stroke.length === 0) {
          continue;
        }
        ctx.beginPath();
        const first = stroke[0];
        if (!first) {
          continue;
        }
        ctx.moveTo(first.x, first.y);
        for (let i = 1; i < stroke.length; i += 1) {
          const point = stroke[i];
          if (!point) {
            continue;
          }
          ctx.lineWidth = penWidth * (0.5 + point.pressure);
          ctx.lineTo(point.x, point.y);
        }
        if (stroke.length === 1) {
          ctx.lineWidth = penWidth * (0.5 + first.pressure);
          ctx.lineTo(first.x + 0.01, first.y);
        }
        ctx.stroke();
      }
    }, [background, height, penColor, penWidth, width]);

    const resizeCanvas = useCallback(() => {
      const canvas = canvasRef.current;
      if (!canvas) {
        return;
      }
      const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
      dprRef.current = dpr;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${String(width)}px`;
      canvas.style.height = `${String(height)}px`;
      paint();
    }, [height, paint, width]);

    useEffect(() => {
      resizeCanvas();
    }, [resizeCanvas]);

    useEffect(() => {
      const onWindowResize = () => {
        resizeCanvas();
      };
      window.addEventListener('resize', onWindowResize);
      return () => {
        window.removeEventListener('resize', onWindowResize);
      };
    }, [resizeCanvas]);

    const getPoint = (event: ReactPointerEvent<HTMLCanvasElement>): Point => {
      const canvas = canvasRef.current;
      if (!canvas) {
        return { x: 0, y: 0, pressure: 0.5 };
      }
      const rect = canvas.getBoundingClientRect();
      const scaleX = width / rect.width;
      const scaleY = height / rect.height;
      const pressure =
        typeof event.pressure === 'number' && event.pressure > 0 ? event.pressure : 0.5;
      return {
        x: (event.clientX - rect.left) * scaleX,
        y: (event.clientY - rect.top) * scaleY,
        pressure,
      };
    };

    const clear = useCallback(() => {
      strokesRef.current = [];
      redoStackRef.current = [];
      currentStrokeRef.current = null;
      drawingRef.current = false;
      paint();
      notifyChange();
    }, [notifyChange, paint]);

    const undo = useCallback(() => {
      const stroke = strokesRef.current.pop();
      if (!stroke) {
        return;
      }
      redoStackRef.current.push(stroke);
      paint();
      notifyChange();
    }, [notifyChange, paint]);

    const redo = useCallback(() => {
      const stroke = redoStackRef.current.pop();
      if (!stroke) {
        return;
      }
      strokesRef.current.push(stroke);
      paint();
      notifyChange();
    }, [notifyChange, paint]);

    const toDataURL = useCallback(
      (type = 'image/png', quality?: number) => {
        const canvas = canvasRef.current;
        if (!canvas) {
          return '';
        }
        return canvas.toDataURL(type, quality);
      },
      [],
    );

    const toBlob = useCallback((type = 'image/png', quality?: number): Promise<Blob> => {
      return new Promise((resolve, reject) => {
        const canvas = canvasRef.current;
        if (!canvas) {
          reject(new Error('Canvas is not available'));
          return;
        }
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Failed to export signature blob'));
              return;
            }
            resolve(blob);
          },
          type,
          quality,
        );
      });
    }, []);

    const toSVG = useCallback(() => {
      const bg =
        background === 'transparent'
          ? ''
          : `<rect width="100%" height="100%" fill="${escapeXml(background)}" />`;
      const paths = strokesRef.current
        .map((stroke) => {
          const d = strokesToSvgPath(stroke);
          if (!d) {
            return '';
          }
          return `<path d="${d}" fill="none" stroke="${escapeXml(penColor)}" stroke-width="${String(penWidth)}" stroke-linecap="round" stroke-linejoin="round" />`;
        })
        .join('');

      return `<svg xmlns="http://www.w3.org/2000/svg" width="${String(width)}" height="${String(height)}" viewBox="0 0 ${String(width)} ${String(height)}">${bg}${paths}</svg>`;
    }, [background, height, penColor, penWidth, width]);

    useImperativeHandle(
      ref,
      (): SignaturePadHandle => ({
        clear,
        undo,
        redo,
        isEmpty: () => strokesRef.current.length === 0,
        toDataURL,
        toBlob,
        toSVG,
        getStrokes: () => cloneStrokes(strokesRef.current),
      }),
      [clear, redo, toBlob, toDataURL, toSVG, undo],
    );

    const onPointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
      if (disabled) {
        return;
      }
      event.preventDefault();
      const canvas = canvasRef.current;
      canvas?.setPointerCapture(event.pointerId);
      drawingRef.current = true;
      redoStackRef.current = [];
      currentStrokeRef.current = [getPoint(event)];
      paint();
    };

    const onPointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
      if (!drawingRef.current || disabled) {
        return;
      }
      event.preventDefault();
      const stroke = currentStrokeRef.current;
      if (!stroke) {
        return;
      }
      stroke.push(getPoint(event));
      paint();
    };

    const endStroke = (event: ReactPointerEvent<HTMLCanvasElement>) => {
      if (!drawingRef.current) {
        return;
      }
      event.preventDefault();
      drawingRef.current = false;
      try {
        canvasRef.current?.releasePointerCapture(event.pointerId);
      } catch {
        // Pointer may already be released.
      }
      const stroke = currentStrokeRef.current;
      currentStrokeRef.current = null;
      if (stroke && stroke.length > 0) {
        strokesRef.current.push(stroke);
        notifyChange();
      }
      paint();
    };

    const handleSaveClick = () => {
      const dataUrl = toDataURL('image/png');
      onSaveRef.current?.(dataUrl);
    };

    return (
      <div
        className={['rt-signature-pad', disabled ? 'rt-signature-pad--disabled' : null, className]
          .filter(Boolean)
          .join(' ')}
        style={style}
        data-empty={isEmpty ? 'true' : 'false'}
        data-revision={revision}
      >
        <canvas
          ref={canvasRef}
          className="rt-signature-pad__canvas"
          role="img"
          aria-label={ariaLabel}
          width={width}
          height={height}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
          onPointerLeave={(event) => {
            if (drawingRef.current) {
              endStroke(event);
            }
          }}
          style={{
            width,
            height,
            touchAction: 'none',
            cursor: disabled ? 'not-allowed' : 'crosshair',
          }}
        />
        <div className="rt-signature-pad__toolbar">
          <button
            type="button"
            className="rt-signature-pad__btn"
            onClick={undo}
            disabled={disabled || isEmpty}
            aria-label="Undo"
          >
            Undo
          </button>
          <button
            type="button"
            className="rt-signature-pad__btn"
            onClick={redo}
            disabled={disabled || redoStackRef.current.length === 0}
            aria-label="Redo"
          >
            Redo
          </button>
          <button
            type="button"
            className="rt-signature-pad__btn"
            onClick={clear}
            disabled={disabled || isEmpty}
            aria-label="Clear"
          >
            Clear
          </button>
          {onSave ? (
            <button
              type="button"
              className="rt-signature-pad__btn rt-signature-pad__btn--primary"
              onClick={handleSaveClick}
              disabled={disabled}
              aria-label="Save signature"
            >
              Save
            </button>
          ) : null}
        </div>
      </div>
    );
  },
);

SignaturePad.displayName = 'SignaturePad';

export type { SignaturePadHandle, SignaturePadProps, Point, Stroke };
