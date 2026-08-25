import { useSyncExternalStore, type ReactElement } from 'react';
import type { ConfirmProviderProps } from './types';
import { getCurrentRequest, subscribe } from './store';
import { DialogView } from './DialogView';

function getSnapshot(): ReturnType<typeof getCurrentRequest> {
  return getCurrentRequest();
}

function getServerSnapshot(): null {
  return null;
}

export function ConfirmProvider({ children }: ConfirmProviderProps): ReactElement {
  const request = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <>
      {children}
      {request ? <DialogView key={request.id} request={request} /> : null}
    </>
  );
}
