import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactElement,
} from 'react';
import { createPortal } from 'react-dom';
import { fuzzyFilter } from './fuzzy';
import { pushRecentId, readRecentIds } from './recent';
import type { CommandItem, CommandPaletteProps, CommandShortcut } from './types';

const DEFAULT_SHORTCUT: CommandShortcut = { key: 'k', metaKey: true };

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

function matchesShortcut(event: KeyboardEvent, shortcut: CommandShortcut): boolean {
  const keyMatches = event.key.toLowerCase() === shortcut.key.toLowerCase();
  if (!keyMatches) {
    return false;
  }

  const wantsMeta = Boolean(shortcut.metaKey);
  const wantsCtrl = Boolean(shortcut.ctrlKey);
  const wantsAlt = Boolean(shortcut.altKey);
  const wantsShift = Boolean(shortcut.shiftKey);

  // Treat Cmd (meta) and Ctrl as interchangeable when metaKey is requested.
  if (wantsMeta) {
    const modifierOk = event.metaKey || event.ctrlKey;
    if (!modifierOk) {
      return false;
    }
  } else if (event.metaKey) {
    return false;
  }

  if (wantsCtrl && !wantsMeta && !event.ctrlKey) {
    return false;
  }
  if (!wantsCtrl && !wantsMeta && event.ctrlKey) {
    return false;
  }
  if (wantsAlt !== event.altKey) {
    return false;
  }
  if (wantsShift !== event.shiftKey) {
    return false;
  }

  return true;
}

function commandSearchText(command: CommandItem): string {
  const parts = [command.label, command.group ?? '', ...(command.keywords ?? [])];
  return parts.join(' ');
}

interface FlatEntry {
  command: CommandItem;
  group: string;
}

function buildFlatList(
  commands: CommandItem[],
  query: string,
  recentIds: string[],
  recentLabel: string,
): FlatEntry[] {
  const enabled = commands.filter((command) => !command.disabled);
  const filtered = fuzzyFilter(enabled, query, commandSearchText).map(
    (result) => result.item,
  );

  if (!query && recentIds.length > 0) {
    const byId = new Map(enabled.map((command) => [command.id, command]));
    const recentCommands = recentIds
      .map((id) => byId.get(id))
      .filter((command): command is CommandItem => Boolean(command));

    const recentIdsSet = new Set(recentCommands.map((command) => command.id));
    const rest = filtered.filter((command) => !recentIdsSet.has(command.id));

    return [
      ...recentCommands.map((command) => ({ command, group: recentLabel })),
      ...rest.map((command) => ({
        command,
        group: command.group ?? 'Commands',
      })),
    ];
  }

  return filtered.map((command) => ({
    command,
    group: command.group ?? 'Commands',
  }));
}

function groupEntries(entries: FlatEntry[]): Array<{ group: string; items: FlatEntry[] }> {
  const groups: Array<{ group: string; items: FlatEntry[] }> = [];
  const indexByName = new Map<string, number>();

  for (const entry of entries) {
    const existing = indexByName.get(entry.group);
    if (existing === undefined) {
      indexByName.set(entry.group, groups.length);
      groups.push({ group: entry.group, items: [entry] });
    } else {
      groups[existing]?.items.push(entry);
    }
  }

  return groups;
}

export function CommandPalette({
  commands,
  open: openProp,
  onOpenChange,
  defaultOpen = false,
  placeholder = 'Type a command or search…',
  openShortcut = DEFAULT_SHORTCUT,
  recentStorageKey = 'rt-command-palette-recent',
  recentLimit = 5,
  recentLabel = 'Recently used',
  emptyMessage = 'No commands found.',
  className,
  style,
  onSelect,
}: CommandPaletteProps): ReactElement | null {
  const listboxId = useId();
  const labelId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [recentIds, setRecentIds] = useState<string[]>(() =>
    readRecentIds(recentStorageKey, recentLimit),
  );

  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : uncontrolledOpen;

  const setOpen = useCallback(
    (next: boolean): void => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const flat = useMemo(
    () => buildFlatList(commands, query, recentIds, recentLabel),
    [commands, query, recentIds, recentLabel],
  );
  const groups = useMemo(() => groupEntries(flat), [flat]);

  useEffect(() => {
    if (!open) {
      return;
    }
    setQuery('');
    setActiveIndex(0);
    setRecentIds(readRecentIds(recentStorageKey, recentLimit));
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [open, recentStorageKey, recentLimit]);

  useEffect(() => {
    setActiveIndex((current) => {
      if (flat.length === 0) {
        return 0;
      }
      return Math.min(current, flat.length - 1);
    });
  }, [flat.length]);

  useEffect(() => {
    if (openShortcut === null) {
      return;
    }

    const shortcut = openShortcut ?? DEFAULT_SHORTCUT;

    const onKeyDown = (event: KeyboardEvent): void => {
      if (matchesShortcut(event, shortcut)) {
        event.preventDefault();
        setOpen(!open);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openShortcut, open, setOpen]);

  const runCommand = useCallback(
    (command: CommandItem): void => {
      const nextRecent = pushRecentId(command.id, recentStorageKey, recentLimit);
      setRecentIds(nextRecent);
      setOpen(false);
      command.action();
      onSelect?.(command);
    },
    [recentStorageKey, recentLimit, setOpen, onSelect],
  );

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) => (flat.length === 0 ? 0 : (current + 1) % flat.length));
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) =>
        flat.length === 0 ? 0 : (current - 1 + flat.length) % flat.length,
      );
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const entry = flat[activeIndex];
      if (entry) {
        runCommand(entry.command);
      }
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
    }
  };

  if (!open) {
    return null;
  }

  let optionIndex = -1;

  const panel = (
    <div
      className={cx('rt-cmdk', className)}
      data-testid="command-palette"
    >
      <button
        type="button"
        className="rt-cmdk__backdrop"
        aria-label="Close command palette"
        onClick={() => {
          setOpen(false);
        }}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelId}
        className="rt-cmdk__panel"
        style={style}
      >
        <label id={labelId} className="rt-cmdk__label rt-cmdk__label--sr" htmlFor={`${listboxId}-input`}>
          Command palette
        </label>
        <div className="rt-cmdk__search">
          <input
            ref={inputRef}
            id={`${listboxId}-input`}
            className="rt-cmdk__input"
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={
              flat[activeIndex] ? `${listboxId}-option-${activeIndex}` : undefined
            }
            placeholder={placeholder}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeyDown}
          />
        </div>

        <div
          id={listboxId}
          role="listbox"
          className="rt-cmdk__list"
          aria-label="Commands"
        >
          {flat.length === 0 ? (
            <p className="rt-cmdk__empty">{emptyMessage}</p>
          ) : (
            groups.map((group) => (
              <div key={group.group} className="rt-cmdk__group" role="group" aria-label={group.group}>
                <div className="rt-cmdk__group-label">{group.group}</div>
                {group.items.map((entry) => {
                  optionIndex += 1;
                  const index = optionIndex;
                  const active = index === activeIndex;
                  return (
                    <div
                      key={entry.command.id}
                      id={`${listboxId}-option-${index}`}
                      role="option"
                      aria-selected={active}
                      className={cx('rt-cmdk__item', active && 'rt-cmdk__item--active')}
                      onMouseEnter={() => {
                        setActiveIndex(index);
                      }}
                      onClick={() => {
                        runCommand(entry.command);
                      }}
                    >
                      {entry.command.icon ? (
                        <span className="rt-cmdk__icon" aria-hidden="true">
                          {entry.command.icon}
                        </span>
                      ) : null}
                      <span className="rt-cmdk__item-label">{entry.command.label}</span>
                      {entry.command.shortcut ? (
                        <kbd className="rt-cmdk__shortcut">{entry.command.shortcut}</kbd>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  if (typeof document === 'undefined') {
    return panel;
  }

  return createPortal(panel, document.body);
}
