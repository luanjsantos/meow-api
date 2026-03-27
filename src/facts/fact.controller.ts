import { Router, Request, Response } from 'express';
import facts from '../data/facts.json';

const router = Router();

// GET /facts — list all or random
router.get('/', (req: Request, res: Response) => {
  const { random, limit } = req.query;

  let result = facts as typeof facts;

  if (limit) {
    const n = Math.min(parseInt(String(limit)), result.length);
    result = result.slice(0, n);
  }

  if (random === 'true') {
    const shuffled = [...facts].sort(() => Math.random() - 0.5);
    const n = limit ? Math.min(parseInt(String(limit)), shuffled.length) : 1;
    res.json(n === 1 ? shuffled[0] : shuffled.slice(0, n));
    return;
  }

  res.json({ count: result.length, facts: result });
});

// GET /facts/:id
router.get('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const fact = (facts as typeof facts).find(f => f.id === id);
  if (!fact) {
    res.status(404).json({ error: 'Fact not found' });
    return;
  }
  res.json(fact);
});

export default router;
