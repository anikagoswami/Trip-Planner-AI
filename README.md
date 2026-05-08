# ✈ AI Travel Planner (Gemini Version)

A full-stack AI travel planning app built with HTML/CSS/JS + Python FastAPI + Google Gemini AI.

---

## 📁 Project Structure

```
travel-planner-gemini/
├── frontend/
│   ├── index.html      ← Main UI
│   ├── style.css       ← All styles
│   └── app.js          ← API calls & rendering
├── backend/
│   ├── main.py         ← FastAPI server + Gemini integration
│   ├── requirements.txt
│   └── .env.example    ← Copy to .env
├── .gitignore
└── README.md
```

---

## 🔑 Step 1 — Get Your FREE Gemini API Key

1. Go to **https://aistudio.google.com/app/apikey**
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key (starts with `AIza...`)

> Gemini API has a **FREE tier** — no credit card needed!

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

# Create your .env file
cp .env.example .env
```

Now open `.env` and paste your key:
```
GEMINI_API_KEY=AIzaSy...your_key_here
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

Just open `frontend/index.html` in your browser.

Or in VS Code: right-click `index.html` → **Open with Live Server**

---

## ✅ Test It

1. Type **Dubai** in "Flying From"
2. Type **Paris** in "Destination"
3. Click **Generate My Trip Plan**
4. Gemini AI will return flights, hotels, places, and a full itinerary!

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
| 🕓 Search History | Saved in browser localStorage |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Python 3.10+, FastAPI |
| AI Model | Google Gemini 1.5 Flash (FREE) |
| Deployment | Render / Railway (free tier) |

---

## ☁ Deploy FREE on Render

1. Push your project to GitHub
2. Go to **https://render.com** → New Web Service
3. Connect your GitHub repo
4. Set root directory to `backend/`
5. Build command: `pip install -r requirements.txt`
6. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
7. Add environment variable: `GEMINI_API_KEY = your_key`
8. Deploy!
9. Update `API_BASE` in `frontend/app.js` to your Render URL

---

## 📚 LLM Concepts Demonstrated (for your class)

- **Prompt Engineering** — Structured JSON output from LLM
- **LLM API Integration** — Google Gemini API
- **Response Parsing** — Handling AI-generated structured JSON
- **Full-stack Architecture** — Frontend ↔ Backend ↔ AI
- **Error Handling** — Graceful fallbacks for API failures
- **CORS** — Cross-origin API communication
- **Environment Variables** — Secure API key management
