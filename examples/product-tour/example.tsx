import { ProductTour } from '@react-toolkitshahan348/product-tour';

/**
 * Minimal ProductTour usage.
 * Completion can be persisted with `storageKey` (localStorage, client-side only).
 */
export function ProductTourExample() {
  return (
    <div>
      <header id="tour-header">App header</header>
      <main id="tour-main">Main content</main>
      <aside id="tour-sidebar">Sidebar</aside>

      <ProductTour
        storageKey="rt-demo-tour"
        steps={[
          {
            target: '#tour-header',
            title: 'Welcome',
            description: 'This is your app header.',
            placement: 'bottom',
          },
          {
            target: '#tour-main',
            title: 'Workspace',
            description: 'Your primary content lives here.',
            placement: 'auto',
          },
          {
            target: '#tour-sidebar',
            title: 'Navigation',
            description: 'Jump between sections from the sidebar.',
            placement: 'left',
          },
        ]}
        onComplete={() => console.log('Tour completed')}
        onSkip={() => console.log('Tour skipped')}
      />
    </div>
  );
}
