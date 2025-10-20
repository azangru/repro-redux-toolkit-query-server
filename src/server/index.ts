import express from 'express';

import viewsRouter from './viewsRouter.ts';

const port = 3000;

const app = express();

app.get('*splat', viewsRouter);

app.listen(port, () => {
  // eslint-disable-next-line
  console.log(`Ensembl-client server listening at http://localhost:${port}`);
});