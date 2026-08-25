import { useState } from 'react';
import { CommandPalette, type CommandItem } from '@react-toolkitshahan348/command-palette';

/**
 * Minimal CommandPalette usage.
 * Opens with Cmd/Ctrl+K by default; fuzzy search and recent commands are client-side.
 */
export function CommandPaletteExample() {
  const [open, setOpen] = useState(false);

  const commands: CommandItem[] = [
    {
      id: 'new-file',
      label: 'New file',
      shortcut: 'N',
      group: 'File',
      keywords: ['create', 'document'],
      action: () => console.log('New file'),
    },
    {
      id: 'save',
      label: 'Save',
      shortcut: 'âŒ˜S',
      group: 'File',
      action: () => console.log('Save'),
    },
    {
      id: 'toggle-theme',
      label: 'Toggle theme',
      group: 'View',
      keywords: ['dark', 'light'],
      action: () => console.log('Toggle theme'),
    },
  ];

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Open command palette
      </button>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        commands={commands}
        placeholder="Type a commandâ€¦"
        onSelect={(cmd) => console.log('Selected', cmd.id)}
      />
    </>
  );
}
