"""
AI Travel Planner - FastAPI Backend (Groq Version - FREE & Fast!)
Run with: uvicorn main:app --reload
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq
import json
import os
from pathlib import Path
from dotenv import load_dotenv

# ── Load .env ─────────────────────────────────────────
env_path = Path(__file__).parent / ".env"
load_dotenv(dotenv_path=env_path)

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

if not GROQ_API_KEY or GROQ_API_KEY == "paste_your_groq_api_key_here":
    raise RuntimeError(
        "\n\n❌ GROQ_API_KEY not found!\n"
        "Get your FREE key at: https://console.groq.com\n"
        "Then add it to backend/.env\n"
    )

# ── Groq Client ───────────────────────────────────────
client = Groq(api_key=GROQ_API_KEY)

# ── FastAPI App ───────────────────────────────────────
app = FastAPI(title="AI Travel Planner API (Groq)", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Request Schema ────────────────────────────────────
class TripRequest(BaseModel):
    origin: str
    destination: str
    budget: str = "mid"
    days: int = 3


# ── Main Endpoint ─────────────────────────────────────
@app.post("/plan")
async def plan_trip(req: TripRequest):

    prompt = f"""You are an expert travel planner. Create a detailed travel plan.

Trip: From {req.origin} to {req.destination}, {req.budget} budget, {req.days} days.

Return ONLY valid JSON, no markdown, no backticks, no explanation. Start with {{ and end with }}.

{{
  "summary": {{
    "est_flight_price": "from $XXX",
    "est_hotel_night": "from $XX/night",
    "best_season": "e.g. Apr-Jun",
    "currency": "e.g. EUR (euro)"
  }},
  "flights": [
    {{"airline": "string", "departure": "HH:MM", "arrival": "HH:MM", "duration": "Xh Xm", "price": "$XXX", "stops": "Direct or 1 stop (city)", "tier": "cheapest"}},
    {{"airline": "string", "departure": "HH:MM", "arrival": "HH:MM", "duration": "Xh Xm", "price": "$XXX", "stops": "Direct", "tier": "best value"}},
    {{"airline": "string", "departure": "HH:MM", "arrival": "HH:MM", "duration": "Xh Xm", "price": "$XXX", "stops": "Direct", "tier": "fastest"}}
  ],
  "hotels": [
    {{"name": "string", "area": "string", "price_per_night": "$XX/night", "stars": 2, "tier": "budget", "highlight": "one sentence"}},
    {{"name": "string", "area": "string", "price_per_night": "$XX/night", "stars": 3, "tier": "mid", "highlight": "one sentence"}},
    {{"name": "string", "area": "string", "price_per_night": "$XX/night", "stars": 4, "tier": "upper-mid", "highlight": "one sentence"}},
    {{"name": "string", "area": "string", "price_per_night": "$XX/night", "stars": 5, "tier": "luxury", "highlight": "one sentence"}}
  ],
  "places": [
    {{"name": "string", "type": "Museum or Landmark or Park", "description": "one sentence", "free": true, "tip": "insider tip"}},
    {{"name": "string", "type": "string", "description": "one sentence", "free": false, "tip": "insider tip"}},
    {{"name": "string", "type": "string", "description": "one sentence", "free": true, "tip": "insider tip"}},
    {{"name": "string", "type": "string", "description": "one sentence", "free": false, "tip": "insider tip"}},
    {{"name": "string", "type": "string", "description": "one sentence", "free": true, "tip": "insider tip"}},
    {{"name": "string", "type": "string", "description": "one sentence", "free": false, "tip": "insider tip"}}
  ],
  "cafes": [
    {{"name": "string", "type": "Cafe or Restaurant", "price_range": "$", "specialty": "string", "area": "string"}},
    {{"name": "string", "type": "string", "price_range": "$$", "specialty": "string", "area": "string"}},
    {{"name": "string", "type": "string", "price_range": "$", "specialty": "string", "area": "string"}},
    {{"name": "string", "type": "string", "price_range": "$$$", "specialty": "string", "area": "string"}},
    {{"name": "string", "type": "string", "price_range": "$$", "specialty": "string", "area": "string"}}
  ],
  "itinerary": [
    {{"day": 1, "theme": "Arrival and City Centre", "items": [
      {{"time": "10:00", "activity": "string"}},
      {{"time": "12:00", "activity": "string"}},
      {{"time": "14:00", "activity": "string"}},
      {{"time": "17:00", "activity": "string"}},
      {{"time": "19:00", "activity": "string"}}
    ]}}
  ],
  "tips": [
    {{"label": "Best Time", "detail": "string"}},
    {{"label": "Currency", "detail": "string"}},
    {{"label": "Visa", "detail": "string"}},
    {{"label": "Transport", "detail": "string"}},
    {{"label": "Budget", "detail": "string"}},
    {{"label": "Safety", "detail": "string"}}
  ]
}}

Make it {req.days} days in the itinerary. All info specific to {req.destination}."""

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
            max_tokens=4096,
        )

        raw = response.choices[0].message.content.strip()

        # Strip markdown fences if present
        if "```" in raw:
            raw = raw.split("```")[1]
            if raw.startswith("json"):
                raw = raw[4:]
        raw = raw.strip()

        start = raw.find("{")
        end = raw.rfind("}") + 1
        if start == -1 or end == 0:
            raise ValueError("No JSON in response")

        data = json.loads(raw[start:end])
        return data

    except json.JSONDecodeError as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse response: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/")
def root():
    return {"status": "ok", "message": "AI Travel Planner (Groq) is running ✅"}

@app.get("/health")
def health():
    return {"status": "healthy", "model": "llama-3.3-70b-versatile"}
