# ScholarFetch AI — API Usage Guide

## Endpoints

### `POST /search`

Fetch papers and send results via email.

**Request Body:**
```json
{
  "keyword": "quantum computing",
  "email": "you@example.com",
  "sources": ["arxiv", "semantic", "core"],
  "maxResults": 5
}
```

| Field | Type | Required | Description |
|---|---|---|---|
| `keyword` | string | ✅ | The research topic to search |
| `email` | string | ✅ | Recipient email address |
| `sources` | string[] | ❌ | Which APIs to query (default: all three) |
| `maxResults` | number | ❌ | Papers per source, 1–10 (default: 5) |

**Success Response (`200`):**
```json
{
  "success": true,
  "message": "Found 12 papers. Email sent to you@example.com!",
  "count": 12
}
```

**Error Response (`400 / 404 / 500`):**
```json
{
  "error": "Please provide a valid email address."
}
```

---

### `GET /health`

Check if the server is running.

```json
{ "status": "ok", "timestamp": "2024-01-01T00:00:00.000Z" }
```

---

## External APIs Used

### arXiv
- **Base URL:** `https://export.arxiv.org/api/query`
- **Auth:** None required
- **Docs:** https://arxiv.org/help/api

### Semantic Scholar
- **Base URL:** `https://api.semanticscholar.org/graph/v1/paper/search`
- **Auth:** None (rate limited without key)
- **Docs:** https://api.semanticscholar.org/

### CORE
- **Base URL:** `https://api.core.ac.uk/v3/search/works`
- **Auth:** Bearer token required — get a free key at https://core.ac.uk/services/api
- **Set in:** `.env` as `CORE_API_KEY`
