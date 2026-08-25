import type { ReactNode } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';

export default function PasswordStrengthDocsPage(): ReactNode {
  return (
    <>
      <h1>Password Strength</h1>
      <p className="lead">Accessible password strength meter with rule checklist scoring.</p>

      <h2>Install</h2>
      <CodeBlock>{`npm install @react-toolkitshahan348/password-strength`}</CodeBlock>

      <h2>Basic usage</h2>
      <CodeBlock>{`import { useState } from 'react';
import { PasswordStrength } from '@react-toolkitshahan348/password-strength';
import '@react-toolkitshahan348/password-strength/styles.css';

function Example() {
  const [password, setPassword] = useState('');
  return (
    <>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <PasswordStrength password={password} options={{ minLength: 10 }} />
    </>
  );
}`}</CodeBlock>

      <h2>Key props / API</h2>
      <table className="api-table">
        <thead>
          <tr>
            <th>API</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>password</code>
            </td>
            <td>Controlled value to evaluate.</td>
          </tr>
          <tr>
            <td>
              <code>options</code>
            </td>
            <td>
              minLength, uppercase/lowercase/numbers/symbols flags, common password checks, custom{' '}
              <code>scoreFn</code>.
            </td>
          </tr>
          <tr>
            <td>
              <code>hideLabel</code> / <code>hideFeedback</code>
            </td>
            <td>Toggle label and checklist.</td>
          </tr>
          <tr>
            <td>
              <code>evaluatePassword</code>
            </td>
            <td>Headless evaluation helper.</td>
          </tr>
        </tbody>
      </table>

      <h2>Customization</h2>
      <p>
        Tune rules via <code>options</code>. Style score colors with <code>[data-score]</code>{' '}
        selectors under <code>.rt-password-strength</code>.
      </p>

      <h2>Accessibility</h2>
      <p>
        The meter exposes an accessible name (<code>aria-label</code>). Pair with a properly labeled
        password input in your form.
      </p>
    </>
  );
}
