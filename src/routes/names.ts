import { Router, Request, Response } from 'express';
import names from '../data/names.json';

const router = Router();

// GET /names
router.get('/', (req: Request, res: Response) => {
  const { gender } = req.query;

  let result = names as typeof names;
  if (gender) result = result.filter(n => n.gender === gender);

  res.json({ count: result.length, names: result });
});

// GET /names/random
router.get('/random', (_req: Request, res: Response) => {
  const random = (names as typeof names)[Math.floor(Math.random() * names.length)];
  res.json(random);
});

// GET /names/:id
router.get('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const name = (names as typeof names).find(n => n.id === id);
  if (!name) {
    res.status(404).json({ error: 'Name not found' });
    return;
  }
  res.json(name);
});

export default router;
