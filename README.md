# 🎓 ScholarFetch AI

> Search academic papers across **arXiv**, **Semantic Scholar**, and **CORE** simultaneously. Get curated results with PDF links delivered straight to your inbox.

---

## ✨ Features

- 🔍 **Multi-source search** — queries three major academic APIs in parallel
- 📄 **PDF links** — direct download links included where available
- 📬 **Email delivery** — polished HTML email with paper cards
- ⚡ **Fast** — parallel fetching, typical response in under 10 seconds
- 🎛️ **Configurable** — choose sources, set max results per source

---

## 🗂️ Project Structure

```
ScholarFetch-AI/
├── server/              # Node.js + Express backend
│   ├── server.js        # Main entry point
│   ├── config.js        # Email + API config
│   ├── fetchers/        # One module per API source
│   ├── utils/           # XML parser, email builder
│   └── routes/          # POST /search endpoint
├── frontend/            # React frontend
│   └── src/App.jsx      # Main UI component
├── docs/                # API docs + screenshots
└── scripts/
    └── start-dev.sh     # Start everything at once
```

---

## 🚀 Getting Started

### 1. Clone & install

```bash
git clone https://github.com/your-username/ScholarFetch-AI.git
cd ScholarFetch-AI
```

### 2. Configure environment

```bash
cp .env.example .env
# Fill in EMAIL_USER, EMAIL_PASS, and optionally CORE_API_KEY
```

For Gmail, you'll need an **App Password** (not your regular password):  
Settings → Security → 2-Step Verification → App Passwords

### 3. Start development

```bash
cd scripts
bash start-dev.sh
```

Or manually:

```bash
# Terminal 1 — backend
cd server && npm install && npm run dev

# Terminal 2 — frontend
cd frontend && npm install && npm start
```

Frontend: http://localhost:3000  
Backend: http://localhost:5000

---

## 🔑 API Keys

| Source | Key Required | Where to Get |
|---|---|---|
| arXiv | ❌ No | — |
| Semantic Scholar | ❌ No (rate limited) | https://www.semanticscholar.org/product/api |
| CORE | ✅ Yes (free) | https://core.ac.uk/services/api |

Set `CORE_API_KEY` in your `.env` file. CORE will be skipped if no key is provided.

---

## 📮 How It Works

1. User enters a keyword + email in the React UI
2. Frontend POSTs to `/search` on the Express backend
3. Backend calls arXiv, Semantic Scholar, and CORE APIs in parallel
4. Results are parsed and structured into paper objects
5. A polished HTML email is generated and sent via Nodemailer
6. User receives an email with paper titles, abstracts, and PDF links

---

## 📄 License

MIT
