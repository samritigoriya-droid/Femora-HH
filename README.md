# Femora — Full-Stack Hormonal & Reproductive Health Hub

A full-stack, clinically validated web application consisting of a React + TypeScript frontend and a Node.js + Express REST API backend, developed from the Google Stitch "Femora Hormonal Wellness" design specifications.

---

## 🏗 Project Architecture

```
stitch_hormone_reproductive_health_hub (1)/
├── backend/                        # Node.js + Express REST API (Port 5000)
│   ├── src/
│   │   ├── config/env.js           # Environment configuration
│   │   ├── controllers/            # Controller logic (specialists, symptoms, etc.)
│   │   ├── data/
│   │   │   ├── db.js               # Database access & persistence layer
│   │   │   ├── db.json             # Persistent data file (appointments, etc.)
│   │   │   └── mockData.js         # Verified clinical reference data
│   │   ├── middleware/             # Error handling & request logging
│   │   ├── routes/                 # Express API routes
│   │   └── server.js               # Express application entrypoint
│   ├── package.json
│   └── .env
│
├── frontend/                       # React 19 + TypeScript + Vite + Tailwind (Port 3000)
│   ├── src/
│   │   ├── components/             # Reusable UI (Header, Footer, BottomNav, Modals)
│   │   ├── data/                   # Client-side definitions & fallback datasets
│   │   ├── pages/                  # 7 core views matching Stitch templates
│   │   ├── services/api.ts         # REST API client with graceful fallback
│   │   ├── types.ts                # TypeScript interfaces
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts              # Configured with proxy to http://localhost:5000
│
└── stitch_hormone_reproductive_health_hub/ # Original Google Stitch designs & assets
```

---

## 📡 Backend REST API Endpoints (`http://localhost:5000`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | API Discovery & service status |
| `GET` | `/api/health` | Health check & uptime |
| `GET` | `/api/specialists` | Directory of verified medical specialists (filters: `category`, `search`, `telehealth`) |
| `GET` | `/api/specialists/:id` | Specialist profile details |
| `GET` | `/api/appointments` | List booked consultations & appointments |
| `POST` | `/api/appointments` | Book a consultation with a specialist (persists to `db.json`) |
| `GET` | `/api/symptoms` | Standard symptom catalog (optional filter: `category`) |
| `POST` | `/api/symptoms/match` | Clinical triage engine: correlates selected symptoms to conditions & generates doctor questions |
| `GET` | `/api/guides/hormonal` | Hormonal conditions (Thyroid, PCOS, Insulin Resistance, Acne) |
| `GET` | `/api/guides/reproductive` | Female & male reproductive care pathways |
| `GET` | `/api/guides/:id` | Detailed condition pathophysiology |
| `GET` | `/api/diagnostics` | Diagnostic procedures & lab panels (Hormone Panels, Ultrasound, etc.) |
| `GET` | `/api/diagnostics/red-flags` | Urgent clinical red flags requiring prompt medical attention |
| `GET` | `/api/faqs` | Searchable patient questions & clinical answers |
| `GET` | `/api/toolkits` | Downloadable clinical guides & protocols |
| `POST` | `/api/toolkits/:id/download` | Record & track toolkit downloads |

---

## 🚀 Running the Full-Stack Application

### 1. Start the Backend API (Port 5000)
```powershell
cd backend
npm run dev
# Or from root: npm run dev:backend
```

### 2. Start the Frontend (Port 3000)
```powershell
cd frontend
npm run dev
# Or from root: npm run dev:frontend
```

Both servers will now be running:
- **Frontend App**: [http://localhost:3000/](http://localhost:3000/)
- **Backend REST API**: [http://localhost:5000/](http://localhost:5000/)
*(Frontend requests to `/api/*` are automatically proxied to port 5000)*

# Femora-HH
