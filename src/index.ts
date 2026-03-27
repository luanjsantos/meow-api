import express from 'express';
import cors from 'cors';
import breedsRouter from './breeds/breed.controller';
import factsRouter from './facts/fact.controller';
import namesRouter from './names/name.controller';

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors());
app.use(express.json());

// Root — API info
app.get('/', (_req, res) => {
  res.json({
    name: 'Meow API 🐱',
    version: '1.0.0',
    description: 'A free fake REST API about cats — for learning and testing',
    endpoints: {
      breeds: '/breeds',
      facts: '/facts',
      names: '/names',
    },
    examples: {
      'all breeds':              'GET /breeds',
      'filter by coat':          'GET /breeds?coat=short',
      'single breed':            'GET /breeds/1',
      'all facts':               'GET /facts',
      'random fact':             'GET /facts?random=true',
      'all names':               'GET /names',
      'female names':            'GET /names?gender=female',
      'random name':             'GET /names/random',
    },
  });
});

app.use('/breeds', breedsRouter);
app.use('/facts', factsRouter);
app.use('/names', namesRouter);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found 😿' });
});

app.listen(PORT, () => {
  console.log(`🐱 Meow API running at http://localhost:${PORT}`);
});
