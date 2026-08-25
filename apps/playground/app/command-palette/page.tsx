'use client';

import { CommandPalette, type CommandItem } from '@react-toolkitshahan348/command-palette';
import { useMemo, useState, type ReactElement } from 'react';

import '@react-toolkitshahan348/command-palette/styles.css';

export default function CommandPaletteDemoPage(): ReactElement {
  const [open, setOpen] = useState(false);
  const [lastRun, setLastRun] = useState<string>('None yet');

  const commands = useMemo<CommandItem[]>(
    () => [
      {
        id: 'alert-hello',
        label: 'Say hello',
        group: 'Actions',
        shortcut: 'H',
        keywords: ['greet', 'hi'],
        action: () => {
          setLastRun('Say hello');
          alert('Hello from the command palette');
        },
      },
      {
        id: 'log-time',
        label: 'Log current time',
        group: 'Actions',
        keywords: ['console', 'time'],
        action: () => {
          const now = new Date().toISOString();
          setLastRun(`Log current time (${now})`);
          console.log('[command-palette]', now);
        },
      },
      {
        id: 'copy-tip',
        label: 'Show tip',
        group: 'Help',
        action: () => {
          setLastRun('Show tip');
          alert('Press Cmd/Ctrl+K anywhere on this page to reopen the palette.');
        },
      },
    ],
    [],
  );

  return (
    <>
      <h1>Command Palette</h1>
      <p className="lead">Press Cmd/Ctrl+K or open manually. Commands alert or console.log.</p>

      <div className="pg-panel">
        <div className="pg-row">
          <button type="button" className="pg-btn pg-btn--primary" onClick={() => setOpen(true)}>
            Open palette
          </button>
        </div>
        <p className="pg-status">Last command: {lastRun}</p>
      </div>

      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        commands={commands}
        placeholder="Type a commandâ€¦"
        onSelect={(command) => console.log('selected', command.id)}
      />
    </>
  );
}
