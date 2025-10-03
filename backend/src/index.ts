import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { createHandler } from './routes';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import { graphQLMiddleware } from './graphql';
import { InMemoryRepo } from './repo';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const repo = new InMemoryRepo();
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';

app.use('/api', createHandler({ repo, jwtSecret: JWT_SECRET }));
app.use('/graphql', graphQLMiddleware({ repo, jwtSecret: JWT_SECRET }));

const httpServer = createServer(app);
const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

wss.on('connection', (socket) => {
  socket.send(JSON.stringify({ type: 'welcome', message: 'Connected to SBKE collaboration hub' }));
  socket.on('message', (data) => {
    wss.clients.forEach((client) => {
      if (client.readyState === 1) client.send(String(data));
    });
  });
});

const PORT = Number(process.env.PORT || 4000);
httpServer.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});



