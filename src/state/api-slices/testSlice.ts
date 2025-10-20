import restApiSlice from './restSlice.ts';

type TestResponse = {
  foo: string;
}

const testApiSlice = restApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    test: builder.query<TestResponse, void>({

      // Slow query function - if called in quick succession, will leak redux state between requests
      queryFn: async () => {
        const randomNumber = Math.floor(Math.random() * 1000);
        const promise = new Promise(resolve => {
          setTimeout(resolve, 2000);
        });

        await promise;

        return {
          data: {
            foo: `bar - ${randomNumber}`
          }
        }
      }


      // Fast query function - does not result in leakage of redux state
      // queryFn: async () => {
      //   const randomNumber = Math.floor(Math.random() * 1000);
      //   return {
      //     data: {
      //       foo: `bar - ${randomNumber}`
      //     }
      //   }
      // }
    })
  })
});

export const { test: testEndpoint } = testApiSlice.endpoints;