import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { aiRouter } from './ai';

export interface Repo {
  createUser(email: string, passwordHash: string, name: string): Promise<any>;
  findUserByEmail(email: string): Promise<any | null>;
  listPublications(): Promise<any[]>;
  listExperiments(): Promise<any[]>;
}

export function createHandler({ repo, jwtSecret }: { repo: Repo, jwtSecret: string }){
  const router = express.Router();

  router.post('/auth/register', async (req, res) => {
    const { email, password, name } = req.body;
    const existing = await repo.findUserByEmail(email);
    if (existing) return res.status(409).json({ error: 'Email in use' });
    const hash = await bcrypt.hash(password, 10);
    const user = await repo.createUser(email, hash, name);
    const token = jwt.sign({ sub: user.id, email: user.email }, jwtSecret, { expiresIn: '7d' });
    res.json({ token, user });
  });

  router.post('/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await repo.findUserByEmail(email);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ sub: user.id, email: user.email }, jwtSecret, { expiresIn: '7d' });
    res.json({ token, user });
  });

  router.get('/publications', async (_req, res) => {
    res.json(await repo.listPublications());
  });

  router.get('/experiments', async (_req, res) => {
    res.json(await repo.listExperiments());
  });

  router.use('/ai', aiRouter());

  return router;
}


