import type { ReactNode } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';

export default function CommandPaletteDocsPage(): ReactNode {
  return (
    <>
      <h1>Command Palette</h1>
      <p className="lead">Accessible Cmd/Ctrl+K command palette with fuzzy search and recents.</p>

      <h2>Install</h2>
      <CodeBlock>{`npm install @react-toolkitshahan348/command-palette`}</CodeBlock>

      <h2>Basic usage</h2>
      <CodeBlock>{`import { CommandPalette } from '@react-toolkitshahan348/command-palette';
import '@react-toolkitshahan348/command-palette/styles.css';

<CommandPalette
  commands={[
    { id: 'new', label: 'New file', shortcut: 'N', action: () => console.log('new'), group: 'File' },
    { id: 'save', label: 'Save', action: () => alert('Saved'), group: 'File' },
  ]}
/>`}</CodeBlock>

      <h2>Key props / API</h2>
      <table className="api-table">
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>commands</code>
            </td>
            <td>
              <code>CommandItem[]</code>
            </td>
            <td>id, label, action, optional group / shortcut / keywords.</td>
          </tr>
          <tr>
            <td>
              <code>open</code> / <code>onOpenChange</code>
            </td>
            <td>controlled</td>
            <td>Or use <code>defaultOpen</code>.</td>
          </tr>
          <tr>
            <td>
              <code>openShortcut</code>
            </td>
            <td>
              <code>CommandShortcut | null</code>
            </td>
            <td>Default Cmd/Ctrl+K; pass null to disable.</td>
          </tr>
          <tr>
            <td>
              <code>recentStorageKey</code> / <code>recentLimit</code>
            </td>
            <td>string / number</td>
            <td>Persist recently used commands.</td>
          </tr>
        </tbody>
      </table>

      <h2>Customization</h2>
      <p>
        Customize placeholder, empty message, and recent label. Style{' '}
        <code>.rt-command-palette</code> after importing styles. Icons can be passed per command.
      </p>

      <h2>Accessibility</h2>
      <p>
        Opens as a dialog; arrow keys move selection and Enter runs the command. Escape closes.
        Prefer unique, descriptive labels.
      </p>
    </>
  );
}
