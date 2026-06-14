# ✈ AI Travel Planner (Groq Version)

A full-stack AI travel planning app built with HTML/CSS/JS + Python FastAPI + Groq AI (Llama 3.3 70B).

---

## 📁 Project Structure

```
tripplanner/
├── frontend/
│   ├── index.html      ← Main planner UI
│   ├── login.html      ← Sign in / Sign up page
│   ├── style.css       ← All styles
│   └── app.js          ← API calls & rendering
├── backend/
│   ├── main.py         ← FastAPI server + Groq integration
│   ├── requirements.txt
│   └── .env            ← Your API key goes here
├── .gitignore
└── README.md
```

---

## 🔑 Step 1 — Get Your FREE Groq API Key

1. Go to **https://console.groq.com**
2. Sign in or create a free account
3. Click **"API Keys"** → **"Create API Key"**
4. Copy the key

> Groq API has a **FREE tier** — no credit card needed, and it's extremely fast!

---

## 🚀 Step 2 — Set Up the Backend

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate it:
source venv/bin/activate        # Mac / Linux
venv\Scripts\activate           # Windows

# Install dependencies
pip install -r requirements.txt
```

Now open `backend/.env` and paste your key:
```
GROQ_API_KEY=your_key_here
```

---

## ▶ Step 3 — Run the Backend

```bash
uvicorn main:app --reload
```

You should see:
```
INFO: Uvicorn running on http://127.0.0.1:8000
```

---

## 🌐 Step 4 — Open the Frontend

Open `frontend/login.html` in your browser to sign in, which then redirects to the planner.

Or open `frontend/index.html` directly to skip login.

In VS Code: right-click `index.html` → **Open with Live Server**

---

## ✅ Test It

1. Sign in (or go directly to `index.html`)
2. Type **Dubai** in "Flying From"
3. Type **Paris** in "Destination"
4. Click **Generate My Trip Plan**
5. Groq AI will return flights, hotels, places, and a full itinerary!

---

## 🌍 Features

| Feature | Description |
|---|---|
| ✈ Flights | Cheapest, best value & fastest options |
| 🏨 Hotels | Budget → Luxury with per-night pricing |
| 📍 Places | Top attractions with insider tips |
| ☕ Food & Cafes | Sorted by price range ($, $$, $$$) |
| 📅 Itinerary | Detailed day-by-day hourly plan |
| 💡 Travel Tips | Visa, currency, transport, safety |
| 🔐 Auth UI | Sign in / Sign up page with Google login |
| 🕓 Search History | Saved in browser localStorage |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Python 3.10+, FastAPI |
| AI Model | Groq — Llama 3.3 70B (FREE & fast) |
| Deployment | Render / Railway (free tier) |

---

## ☁ Deploy FREE on Render

1. Push your project to GitHub
2. Go to **https://render.com** → New Web Service
3. Connect your GitHub repo
4. Set root directory to `backend/`
5. Build command: `pip install -r requirements.txt`
6. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
7. Add environment variable: `GROQ_API_KEY = your_key`
8. Deploy!
9. Update `API_BASE` in `frontend/app.js` to your Render URL

---

## 📚 LLM Concepts Demonstrated

- **Prompt Engineering** — Structured JSON output from LLM
- **LLM API Integration** — Groq API (Llama 3.3 70B)
- **Response Parsing** — Handling AI-generated structured JSON
- **Full-stack Architecture** — Frontend ↔ Backend ↔ AI
- **Error Handling** — Graceful fallbacks for API failures
- **CORS** — Cross-origin API communication
- **Environment Variables** — Secure API key management
