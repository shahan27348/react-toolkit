'use client';

import { ConfirmProvider } from '@react-toolkitshahan348/confirm-dialog';
import { Toaster } from '@react-toolkitshahan348/toast';
import type { ReactElement, ReactNode } from 'react';

import '@react-toolkitshahan348/confirm-dialog/styles.css';
import '@react-toolkitshahan348/toast/styles.css';

export function Providers({ children }: { children: ReactNode }): ReactElement {
  return (
    <ConfirmProvider>
      {children}
      <Toaster position="top-right" />
    </ConfirmProvider>
  );
}
