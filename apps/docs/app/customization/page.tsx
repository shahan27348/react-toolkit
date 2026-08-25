import type { ReactNode } from 'react';
import { CodeBlock } from '../../components/CodeBlock';

export default function CustomizationPage(): ReactNode {
  return (
    <>
      <h1>Customization</h1>
      <p className="lead">
        Style via the shipped CSS, className/style props, and CSS variables or overrides on package
        class prefixes (typically <code>rt-*</code>).
      </p>

      <h2>Import order</h2>
      <p>Load package CSS before your theme overrides so you can redefine rules:</p>
      <CodeBlock>{`import '@react-toolkitshahan348/toast/styles.css';
import './app-theme.css';`}</CodeBlock>

      <h2>className and style</h2>
      <p>
        Most components accept <code>className</code> and <code>style</code> on the root. Prefer
        these for layout spacing; use CSS for deeper theming.
      </p>

      <h2>Slots and render props</h2>
      <p>
        Some packages (for example File Uploader) expose <code>slots</code> to replace dropzone or
        file rows without forking the package.
      </p>

      <h2>Labels and copy</h2>
      <p>
        Override button labels, empty states, and aria labels through props so you can localize
        without touching CSS.
      </p>

      <h2>Dark mode</h2>
      <p>
        Packages ship light-oriented defaults. For dark UIs, override background, border, and text
        colors on the <code>rt-*</code> selectors in your app stylesheet.
      </p>
    </>
  );
}
