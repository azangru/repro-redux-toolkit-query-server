import type { ServerSideReduxStore, AppDispatch } from '../state/store.ts';

import { testEndpoint } from '../state/api-slices/testSlice.ts';

export const serverFetch = async ({
  store
}: {
  store: ServerSideReduxStore;
}) => {
  const dispatch: AppDispatch = store.dispatch;

  const queryPromise = dispatch(testEndpoint.initiate());

  // Intentionally forgot to unsubscribe to produce the bug

  await queryPromise;
};