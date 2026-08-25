'use client';

import { clearTourCompleted, ProductTour } from '@react-toolkitshahan348/product-tour';
import { useState, type ReactElement } from 'react';

import '@react-toolkitshahan348/product-tour/styles.css';

const STORAGE_KEY = 'rt-playground-product-tour';

export default function ProductTourDemoPage(): ReactElement {
  const [open, setOpen] = useState(false);

  return (
    <>
      <h1>Product Tour</h1>
      <p className="lead">Highlight on-page targets with a guided tour.</p>

      <div className="pg-panel">
        <div id="tour-welcome" className="pg-target">
          <strong>Welcome card</strong>
          <div>This is the first tour target.</div>
        </div>
        <div id="tour-sidebar-hint" className="pg-target">
          <strong>Sidebar</strong>
          <div>Use the left nav to jump between demos.</div>
        </div>
        <div id="tour-actions" className="pg-target">
          <strong>Actions</strong>
          <div className="pg-row">
            <button
              type="button"
              className="pg-btn pg-btn--primary"
              onClick={() => {
                clearTourCompleted(STORAGE_KEY);
                setOpen(true);
              }}
            >
              Start tour
            </button>
          </div>
        </div>
      </div>

      <ProductTour
        open={open}
        onComplete={() => setOpen(false)}
        onSkip={() => setOpen(false)}
        storageKey={STORAGE_KEY}
        steps={[
          {
            target: '#tour-welcome',
            title: 'Welcome',
            description: 'Tours spotlight real elements on the page.',
            placement: 'bottom',
          },
          {
            target: '#tour-sidebar-hint',
            title: 'Navigate demos',
            description: 'Each package has its own interactive page.',
            placement: 'right',
          },
          {
            target: '#tour-actions',
            title: 'Restart anytime',
            description: 'Clear completion and open the tour again from here.',
            placement: 'top',
          },
        ]}
      />
    </>
  );
}
