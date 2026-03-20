from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import random

app = FastAPI()

# Allow React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Stock Prediction API running"}

# Prediction endpoint
@app.get("/predict/{symbol}")
def predict(symbol: str):

    last_price = random.uniform(100, 500)
    predicted_price = last_price + random.uniform(-20, 20)

    signal = "BUY" if predicted_price > last_price else "SELL"
    confidence = random.uniform(60, 95)

    actual = []
    predicted = []

    price = last_price

    for i in range(10):
        price += random.uniform(-5, 5)
        actual.append(round(price,2))
        predicted.append(round(price + random.uniform(-3,3),2))

    return {
        "symbol": symbol,
        "actual": actual,
        "lstm": predicted,
        "signal": signal,
        "confidence": confidence
    }

# 7 day forecast
@app.get("/forecast/{symbol}")
def forecast(symbol: str):

    base = random.uniform(100, 500)

    forecast = []

    for i in range(7):
        base += random.uniform(-5,10)
        forecast.append(round(base,2))

    return {
        "symbol": symbol,
        "forecast": forecast
    }