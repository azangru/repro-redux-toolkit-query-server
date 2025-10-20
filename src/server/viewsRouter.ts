import type { Request, Response } from 'express';

import { getServerSideReduxStore } from '../state/store.ts';

import { serverFetch } from '../pages/index.ts';

const viewRouter = async (req: Request, res: Response) => {
  const reduxStore = getServerSideReduxStore();

  let statusCode = 200;

  await serverFetch({ store: reduxStore });

  const state = reduxStore.getState();
  const serializedState = JSON.stringify(state, null, 2);

  res.send(`<pre>${serializedState}</pre>`);
};

export default viewRouter;