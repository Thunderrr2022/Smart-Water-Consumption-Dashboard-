from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
import random

app = FastAPI(title="Smart Water ML Service")

class UsageInput(BaseModel):
    recent_liters: List[float]

class Prediction(BaseModel):
    next_day_liters: float
    anomaly: bool

@app.get("/health")
async def health():
    return {"status": "ok", "service": "ml-service"}

@app.post("/predict", response_model=Prediction)
async def predict(payload: UsageInput):
    baseline = sum(payload.recent_liters[-7:]) / max(1, min(7, len(payload.recent_liters)))
    noise = random.uniform(-5, 5)
    pred = max(0.0, baseline + noise)
    anomaly = pred > baseline * 1.25 or pred < baseline * 0.75
    return {"next_day_liters": round(pred, 2), "anomaly": anomaly}
