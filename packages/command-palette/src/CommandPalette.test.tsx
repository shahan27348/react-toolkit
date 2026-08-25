import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest';
import { render, screen, cleanup, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CommandPalette } from './CommandPalette';
import { clearRecentIds, readRecentIds } from './recent';
import { fuzzyScore } from './fuzzy';
import type { CommandItem } from './types';

const storageKey = 'rt-cmdk-test-recent';

function makeCommands(): CommandItem[] {
  return [
    {
      id: 'new-file',
      label: 'New File',
      group: 'File',
      shortcut: '⌘N',
      action: vi.fn(),
    },
    {
      id: 'open-settings',
      label: 'Open Settings',
      group: 'Preferences',
      keywords: ['prefs', 'config'],
      action: vi.fn(),
    },
    {
      id: 'toggle-theme',
      label: 'Toggle Theme',
      group: 'Preferences',
      action: vi.fn(),
    },
  ];
}

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('fuzzyScore', () => {
  it('ranks exact and prefix matches higher', () => {
    expect(fuzzyScore('settings', 'Open Settings')).toBeGreaterThan(
      fuzzyScore('zzz', 'Open Settings'),
    );
    expect(fuzzyScore('open', 'Open Settings')).toBeGreaterThan(
      fuzzyScore('theme', 'Open Settings'),
    );
  });
});

describe('CommandPalette', () => {
  it('opens with Cmd+K by default', async () => {
    render(<CommandPalette commands={makeCommands()} />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'k', metaKey: true });

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });
  });

  it('filters commands with fuzzy search', async () => {
    const user = userEvent.setup();
    render(<CommandPalette commands={makeCommands()} open />);

    const input = screen.getByRole('combobox');
    await user.type(input, 'sett');

    expect(screen.getByText('Open Settings')).toBeInTheDocument();
    expect(screen.queryByText('New File')).not.toBeInTheDocument();
  });

  it('runs the active command on Enter and stores recent', async () => {
    const user = userEvent.setup();
    const commands = makeCommands();
    const onSelect = vi.fn();

    render(
      <CommandPalette
        commands={commands}
        open
        recentStorageKey={storageKey}
        onSelect={onSelect}
      />,
    );

    const input = screen.getByRole('combobox');
    await user.type(input, 'theme');
    await user.keyboard('{Enter}');

    expect(commands[2]?.action).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'toggle-theme' }));
    expect(readRecentIds(storageKey)).toEqual(['toggle-theme']);
  });

  it('navigates with arrow keys', async () => {
    const user = userEvent.setup();
    render(<CommandPalette commands={makeCommands()} open />);

    const input = screen.getByRole('combobox');
    await user.click(input);
    await user.keyboard('{ArrowDown}');

    const options = screen.getAllByRole('option');
    expect(options[1]).toHaveAttribute('aria-selected', 'true');
  });

  it('closes on Escape', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();

    render(<CommandPalette commands={makeCommands()} open onOpenChange={onOpenChange} />);

    const input = screen.getByRole('combobox');
    await user.click(input);
    await user.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('shows recently used group when idle', async () => {
    window.localStorage.setItem(storageKey, JSON.stringify(['open-settings']));

    render(
      <CommandPalette commands={makeCommands()} open recentStorageKey={storageKey} />,
    );

    expect(screen.getByText('Recently used')).toBeInTheDocument();
    expect(screen.getAllByText('Open Settings').length).toBeGreaterThan(0);
  });

  it('clearRecentIds removes persistence', () => {
    window.localStorage.setItem(storageKey, JSON.stringify(['a']));
    clearRecentIds(storageKey);
    expect(readRecentIds(storageKey)).toEqual([]);
  });
});
