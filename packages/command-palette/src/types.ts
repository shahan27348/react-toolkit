import type { CSSProperties, ReactNode } from 'react';

export interface CommandItem {
  /** Unique command id. */
  id: string;
  /** Primary label shown in the list. */
  label: string;
  /** Optional keyboard shortcut hint (display only). */
  shortcut?: string;
  /** Invoked when the command is selected. */
  action: () => void;
  /** Optional grouping label. */
  group?: string;
  /** Optional leading icon. */
  icon?: ReactNode;
  /** Optional keywords used for fuzzy matching. */
  keywords?: string[];
  /** Hide from the list when true. */
  disabled?: boolean;
}

export interface CommandPaletteProps {
  /** Available commands. */
  commands: CommandItem[];
  /** Controlled open state. */
  open?: boolean;
  /** Called when open state should change. */
  onOpenChange?: (open: boolean) => void;
  /** Uncontrolled initial open state. Default: false. */
  defaultOpen?: boolean;
  /** Search input placeholder. */
  placeholder?: string;
  /**
   * Keyboard shortcut that toggles the palette.
   * Default: `{ key: 'k', metaKey: true }` (Cmd/Ctrl+K).
   * Pass `null` to disable the global shortcut.
   */
  openShortcut?: CommandShortcut | null;
  /**
   * localStorage key used to persist recently used command ids.
   * Default: `rt-command-palette-recent`.
   */
  recentStorageKey?: string;
  /** Max recently used commands to show. Default: 5. */
  recentLimit?: number;
  /** Label for the recently used group. */
  recentLabel?: string;
  /** Empty-state message when no commands match. */
  emptyMessage?: string;
  /** Extra class name on the root. */
  className?: string;
  /** Inline styles on the dialog panel. */
  style?: CSSProperties;
  /** Called after a command action runs. */
  onSelect?: (command: CommandItem) => void;
}

export interface CommandShortcut {
  key: string;
  metaKey?: boolean;
  ctrlKey?: boolean;
  altKey?: boolean;
  shiftKey?: boolean;
}
