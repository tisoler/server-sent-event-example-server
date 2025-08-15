import express, { Router, Express } from 'express';
import SSE from 'express-sse-ts';
import cors from 'cors';

const app: Express = express();
app.use(express.json());

app.use(cors())

const sseRouter: Router = express.Router();

const sse = new SSE();
sseRouter.get("/stream", sse.init);

app.use(sseRouter);

const port = 3033;
app.listen(port, () => {
  console.log(`⚡️[Server]: Server running in http://localhost:${port}`);
});

setInterval(() => {
    sse.send(JSON.stringify({ message: 'This is a put event' }), "put_event")
}, 1000);

setInterval(() => {
    sse.send(JSON.stringify({ message: 'This is a message' }))
}, 1000);
