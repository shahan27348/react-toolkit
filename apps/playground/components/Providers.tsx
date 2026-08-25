'use client';

import { ConfirmProvider } from '@react-toolkit/confirm-dialog';
import { Toaster } from '@react-toolkit/toast';
import type { ReactElement, ReactNode } from 'react';

import '@react-toolkit/confirm-dialog/styles.css';
import '@react-toolkit/toast/styles.css';

export function Providers({ children }: { children: ReactNode }): ReactElement {
  return (
    <ConfirmProvider>
      {children}
      <Toaster position="top-right" />
    </ConfirmProvider>
  );
}
