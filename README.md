# 🐱 Meow API

A **free fake REST API** about cats — built for learning, testing and practicing HTTP requests.

> Think *JSONPlaceholder* but for cats 🐈

**Base URL (local):** `http://localhost:3000`

---

## Getting Started

**Node.js 22 LTS** recommended. Minimum: 18.

```bash
node --version  # v22.x.x
npm install
npm run dev
# Server running at http://localhost:3000
```

---

## Endpoints

### `GET /` — API info

```json
{
  "name": "Meow API 🐱",
  "version": "1.0.0",
  "endpoints": { ... }
}
```

---

### `GET /breeds` — List all breeds

**Query params:**
| Param | Example | Description |
|---|---|---|
| `coat` | `?coat=short` | Filter by coat type (`short`, `long`, `hairless`) |
| `origin` | `?origin=canada` | Filter by origin country |

**Response:**
```json
{
  "count": 8,
  "breeds": [
    {
      "id": 1,
      "name": "Persian",
      "origin": "Iran",
      "temperament": ["gentle", "calm", "affectionate"],
      "lifespan": "14-15 years",
      "weight_kg": { "min": 3.2, "max": 5.4 },
      "coat": "long",
      "image": "https://..."
    }
  ]
}
```

### `GET /breeds/:id`

```bash
GET /breeds/3
```

---

### `GET /facts` — List cat facts

**Query params:**
| Param | Example | Description |
|---|---|---|
| `random` | `?random=true` | Returns a single random fact |
| `limit` | `?limit=5` | Limit number of facts returned |

**Response (random):**
```json
{ "id": 6, "fact": "The first cat in space was Félicette, a French cat, in 1963." }
```

---

### `GET /names` — Cat name suggestions

**Query params:**
| Param | Example | Description |
|---|---|---|
| `gender` | `?gender=female` | Filter by `male` or `female` |

### `GET /names/random`

Returns a random cat name.

```json
{ "id": 10, "name": "Mochi", "gender": "female", "origin": "Japanese" }
```

---

## Tech Stack

- **Node.js** + **TypeScript**
- **Express**
- **CORS** enabled (use from browser freely)

## License

MIT
