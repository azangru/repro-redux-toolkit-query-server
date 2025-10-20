import { createApi, fetchBaseQuery, retry } from '@reduxjs/toolkit/query/react';

import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchArgs } from '@reduxjs/toolkit/dist/query';

// all queries will retry up to 5 times upon server error with the status code within the 500 range
// see docs: https://redux-toolkit.js.org/rtk-query/usage/customizing-queries#automatic-retries
const staggeredBaseQueryWithBailout = retry(
  async (args: string | FetchArgs, api, extraOptions) => {
    const result = await fetchBaseQuery({ baseUrl: '/' })(
      args,
      api,
      extraOptions
    );

    // bail out of re-tries immediately if the error is in the 400 range (client's fault);
    // this is unlikely to change; and subsequent retries will be redundant
    if (Number(result.error?.status) < 500) {
      retry.fail(result.error);
    }

    return result;
  },
  {
    maxRetries: 5
  }
);

export const isMissingResourceError = (
  error?: SerializedError | FetchBaseQueryError
): boolean => {
  const hasErrorStatus = error && 'status' in error;
  if (!hasErrorStatus) {
    return false;
  }

  const errorStatus = error.status;
  return errorStatus === 404;
};

export default createApi({
  reducerPath: 'restApi',
  baseQuery: staggeredBaseQueryWithBailout,
  endpoints: () => ({}) // will inject endpoints in other files
});