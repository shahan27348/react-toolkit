import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SignaturePad } from './SignaturePad';
import type { SignaturePadHandle } from './types';

function mockCanvasContext(): CanvasRenderingContext2D {
  return {
    setTransform: vi.fn(),
    clearRect: vi.fn(),
    fillRect: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    lineCap: 'round',
    lineJoin: 'round',
  } as unknown as CanvasRenderingContext2D;
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

beforeEach(() => {
  HTMLCanvasElement.prototype.getContext = vi.fn(() => mockCanvasContext()) as never;
  HTMLCanvasElement.prototype.toDataURL = vi.fn(() => 'data:image/png;base64,abc');
  HTMLCanvasElement.prototype.toBlob = vi.fn((cb: BlobCallback) => {
    cb(new Blob(['x'], { type: 'image/png' }));
  }) as never;
  HTMLCanvasElement.prototype.setPointerCapture = vi.fn();
  HTMLCanvasElement.prototype.releasePointerCapture = vi.fn();
  HTMLCanvasElement.prototype.getBoundingClientRect = vi.fn(() => ({
    x: 0,
    y: 0,
    top: 0,
    left: 0,
    bottom: 200,
    right: 400,
    width: 400,
    height: 200,
    toJSON: () => ({}),
  }));
});

function drawStroke(canvas: HTMLElement): void {
  fireEvent.pointerDown(canvas, {
    pointerId: 1,
    clientX: 10,
    clientY: 10,
    pressure: 0.5,
    buttons: 1,
  });
  fireEvent.pointerMove(canvas, {
    pointerId: 1,
    clientX: 40,
    clientY: 30,
    pressure: 0.6,
    buttons: 1,
  });
  fireEvent.pointerUp(canvas, {
    pointerId: 1,
    clientX: 40,
    clientY: 30,
    pressure: 0.6,
  });
}

describe('SignaturePad', () => {
  it('clears strokes via imperative handle and Clear button', () => {
    const ref = createRef<SignaturePadHandle>();
    const onChange = vi.fn();
    render(<SignaturePad ref={ref} onChange={onChange} />);

    const canvas = screen.getByRole('img', { name: 'Signature pad' });
    drawStroke(canvas);

    expect(ref.current?.isEmpty()).toBe(false);
    expect(onChange).toHaveBeenLastCalledWith(false);

    ref.current?.clear();
    expect(ref.current?.isEmpty()).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);

    drawStroke(canvas);
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(ref.current?.isEmpty()).toBe(true);
  });

  it('supports undo and redo', () => {
    const ref = createRef<SignaturePadHandle>();
    render(<SignaturePad ref={ref} />);

    const canvas = screen.getByRole('img', { name: 'Signature pad' });
    drawStroke(canvas);
    drawStroke(canvas);

    expect(ref.current?.getStrokes()).toHaveLength(2);

    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(ref.current?.getStrokes()).toHaveLength(1);

    fireEvent.click(screen.getByRole('button', { name: 'Redo' }));
    expect(ref.current?.getStrokes()).toHaveLength(2);

    ref.current?.undo();
    ref.current?.undo();
    expect(ref.current?.isEmpty()).toBe(true);
  });

  it('exports data URL, blob, and SVG', async () => {
    const ref = createRef<SignaturePadHandle>();
    render(<SignaturePad ref={ref} penColor="#112233" background="transparent" />);

    const canvas = screen.getByRole('img', { name: 'Signature pad' });
    drawStroke(canvas);

    expect(ref.current?.toDataURL()).toBe('data:image/png;base64,abc');
    const blob = await ref.current?.toBlob();
    expect(blob).toBeInstanceOf(Blob);

    const svg = ref.current?.toSVG() ?? '';
    expect(svg).toContain('<svg');
    expect(svg).toContain('stroke="#112233"');
    expect(svg).toContain('<path');
  });
});
