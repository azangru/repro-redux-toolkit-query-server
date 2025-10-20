import { combineReducers } from 'redux';

import restApiSlice from './api-slices/restSlice.ts';

const createRootReducer = () =>
  combineReducers({
    [restApiSlice.reducerPath]: restApiSlice.reducer
  });

export default createRootReducer;