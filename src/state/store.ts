import { configureStore } from '@reduxjs/toolkit';

import restApiSlice from './api-slices/restSlice.ts';

import createRootReducer from './rootReducer.ts';

// compared to the client-side store, the server-side store does not need
// the middleware for redux-observable
const middleware = [restApiSlice.middleware];

export const getServerSideReduxStore = () => {
  return configureStore({
    reducer: createRootReducer(),
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(middleware)
  });
};

type AppStore = ReturnType<typeof getServerSideReduxStore>;
export type AppDispatch = AppStore['dispatch'];

export type ServerSideReduxStore = ReturnType<typeof getServerSideReduxStore>;