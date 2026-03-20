import { Router, Request, Response } from 'express';
import breeds from '../data/breeds.json';

const router = Router();

// GET /breeds
router.get('/', (_req: Request, res: Response) => {
  const { coat, origin } = _req.query;

  let result = breeds as typeof breeds;
  if (coat) result = result.filter(b => b.coat === coat);
  if (origin) result = result.filter(b => b.origin.toLowerCase() === String(origin).toLowerCase());

  res.json({
    count: result.length,
    breeds: result,
  });
});

// GET /breeds/:id
router.get('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const breed = (breeds as typeof breeds).find(b => b.id === id);
  if (!breed) {
    res.status(404).json({ error: 'Breed not found' });
    return;
  }
  res.json(breed);
});

export default router;
