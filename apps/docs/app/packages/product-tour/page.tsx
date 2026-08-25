import type { ReactNode } from 'react';
import { CodeBlock } from '../../../components/CodeBlock';

export default function ProductTourDocsPage(): ReactNode {
  return (
    <>
      <h1>Product Tour</h1>
      <p className="lead">Step-by-step product tour and onboarding with spotlight targets.</p>

      <h2>Install</h2>
      <CodeBlock>{`npm install @react-toolkitshahan348/product-tour`}</CodeBlock>

      <h2>Basic usage</h2>
      <CodeBlock>{`import { ProductTour } from '@react-toolkitshahan348/product-tour';
import '@react-toolkitshahan348/product-tour/styles.css';

<div id="tour-nav">Navigation</div>
<div id="tour-actions">Actions</div>

<ProductTour
  storageKey="demo-tour"
  steps={[
    { target: '#tour-nav', title: 'Navigation', description: 'Find pages here.' },
    { target: '#tour-actions', title: 'Actions', description: 'Primary actions live here.' },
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
              <code>steps</code>
            </td>
            <td>
              <code>TourStep[]</code>
            </td>
            <td>
              <code>target</code> CSS selector, title, description, placement.
            </td>
          </tr>
          <tr>
            <td>
              <code>open</code> / <code>defaultOpen</code>
            </td>
            <td>
              <code>boolean</code>
            </td>
            <td>Controlled or uncontrolled.</td>
          </tr>
          <tr>
            <td>
              <code>storageKey</code>
            </td>
            <td>
              <code>string</code>
            </td>
            <td>Persists completion in localStorage.</td>
          </tr>
          <tr>
            <td>
              <code>onComplete</code> / <code>onSkip</code>
            </td>
            <td>callbacks</td>
            <td>Lifecycle hooks.</td>
          </tr>
          <tr>
            <td>
              <code>labels</code>
            </td>
            <td>object</td>
            <td>next / previous / skip / finish strings.</td>
          </tr>
        </tbody>
      </table>

      <h2>Customization</h2>
      <p>
        Style the tooltip via package CSS and <code>className</code>. Use <code>labels</code> and{' '}
        <code>footer</code> for copy and extra controls. Ensure target elements exist when the tour
        opens.
      </p>

      <h2>Accessibility</h2>
      <p>
        Step actions are keyboard operable. Provide concise titles and descriptions. Offer skip so
        users can dismiss the tour at any time.
      </p>
    </>
  );
}
