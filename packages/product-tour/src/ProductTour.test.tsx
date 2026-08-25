import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProductTour } from './ProductTour';
import { clearTourCompleted, isTourCompleted } from './storage';
import type { TourStep } from './types';

const steps: TourStep[] = [
  {
    target: '#tour-target-a',
    title: 'First step',
    description: 'Look at A',
  },
  {
    target: '#tour-target-b',
    title: 'Second step',
    description: 'Look at B',
  },
];

function mountTargets(): void {
  const a = document.createElement('div');
  a.id = 'tour-target-a';
  a.textContent = 'A';
  Object.defineProperty(a, 'getBoundingClientRect', {
    value: () => ({
      top: 40,
      left: 40,
      width: 100,
      height: 40,
      bottom: 80,
      right: 140,
      x: 40,
      y: 40,
      toJSON: () => ({}),
    }),
  });

  const b = document.createElement('div');
  b.id = 'tour-target-b';
  b.textContent = 'B';
  Object.defineProperty(b, 'getBoundingClientRect', {
    value: () => ({
      top: 120,
      left: 60,
      width: 120,
      height: 40,
      bottom: 160,
      right: 180,
      x: 60,
      y: 120,
      toJSON: () => ({}),
    }),
  });

  document.body.append(a, b);
}

beforeEach(() => {
  mountTargets();
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

describe('ProductTour', () => {
  it('renders the first step when open', () => {
    render(<ProductTour steps={steps} open />);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('First step')).toBeInTheDocument();
    expect(screen.getByText('Look at A')).toBeInTheDocument();
    expect(screen.getByText('1 / 2')).toBeInTheDocument();
  });

  it('navigates with Next and Previous', async () => {
    const user = userEvent.setup();
    const onStepChange = vi.fn();

    render(<ProductTour steps={steps} open onStepChange={onStepChange} />);

    await user.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByText('Second step')).toBeInTheDocument();
    expect(screen.getByText('2 / 2')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Previous' }));
    expect(screen.getByText('First step')).toBeInTheDocument();
  });

  it('calls onComplete and persists storageKey on Finish', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    const storageKey = 'rt-tour-test';

    render(
      <ProductTour
        steps={steps}
        open
        storageKey={storageKey}
        onComplete={onComplete}
        initialStep={1}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Finish' }));
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(isTourCompleted(storageKey)).toBe(true);
  });

  it('calls onSkip when Skip is clicked', async () => {
    const user = userEvent.setup();
    const onSkip = vi.fn();

    render(<ProductTour steps={steps} open onSkip={onSkip} />);
    await user.click(screen.getByRole('button', { name: 'Skip' }));
    expect(onSkip).toHaveBeenCalledTimes(1);
  });

  it('supports keyboard navigation and Escape', () => {
    const onSkip = vi.fn();
    const onStepChange = vi.fn();

    render(
      <ProductTour steps={steps} open onSkip={onSkip} onStepChange={onStepChange} />,
    );

    fireEvent.keyDown(document, { key: 'ArrowRight' });
    expect(screen.getByText('Second step')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'ArrowLeft' });
    expect(screen.getByText('First step')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onSkip).toHaveBeenCalledTimes(1);
  });

  it('does not auto-open when storageKey is already completed', () => {
    const storageKey = 'rt-tour-done';
    window.localStorage.setItem(storageKey, '1');

    render(<ProductTour steps={steps} storageKey={storageKey} defaultOpen />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('clearTourCompleted resets persistence', () => {
    const storageKey = 'rt-tour-clear';
    window.localStorage.setItem(storageKey, '1');
    expect(isTourCompleted(storageKey)).toBe(true);
    clearTourCompleted(storageKey);
    expect(isTourCompleted(storageKey)).toBe(false);
  });
});
