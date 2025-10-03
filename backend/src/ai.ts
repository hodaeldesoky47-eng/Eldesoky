import type { Request, Response } from 'express';
import express from 'express';

export function aiRouter(){
  const router = express.Router();

  router.post('/chat', async (req: Request, res: Response) => {
    const { message, offline } = req.body as { message: string, offline?: boolean };
    if (offline) {
      // Offline simple echo with basic patterning
      const reply = `Offline AI: You said: ${message}. In microgravity, cells alter cytoskeleton dynamics.`;
      return res.json({ reply });
    }
    // Placeholder online mode
    const reply = `Mock AI: Considering radiation and gravity effects on: ${message}`;
    res.json({ reply });
  });

  return router;
}



