from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from yahooquery import search
import yfinance as yf
import random
import pandas as pd
from ta.trend import SMAIndicator
from ta.momentum import RSIIndicator


app = FastAPI()

# CORS

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/search/{query}")

def search_stock(query: str):

    try:

        results = search(query)

        quotes = results.get("quotes", [])

        stocks = []

        for item in quotes[:10]:

            symbol =item.get("symbol")

            name =item.get("shortname")

            if symbol and name:

                stocks.append({

                    "label":
                      f"{name} ({symbol})",

                    "value":
                      symbol,

                    "symbol":
                      symbol

                })

        return stocks

    except Exception as e:

        return {
            "error": str(e)
        }

# HOME

@app.get("/predict/{symbol}")

def predict(symbol: str):

    try:

        # ======================
        # FETCH REAL DATA
        # ======================

        stock = yf.Ticker(symbol)

        df = stock.history(
            period="3mo",
            interval="1d"
        )

        if df.empty:

            return {
                "error":"No data found"
            }

        # ======================
        # LIVE PRICE
        # ======================

        live_price = round(
            df["Close"].iloc[-1],
            2
        )

        # ======================
        # RSI
        # ======================

        rsi =RSIIndicator(
              close=df["Close"],
              window=14
          ).rsi()

        latest_rsi =round(rsi.iloc[-1],2)

        # ======================
        # MOVING AVERAGES
        # ======================

        sma20 =SMAIndicator(
              close=df["Close"],
              window=20
          ).sma_indicator()

        sma50 = SMAIndicator(
              close=df["Close"],
              window=50
          ).sma_indicator()

        latest_sma20 =sma20.iloc[-1]

        latest_sma50 =sma50.iloc[-1]

        # ======================
        # BULLISH / BEARISH
        # ======================

        if (
            latest_sma20 > latest_sma50
            and latest_rsi < 70
        ):

            signal = "BUY"

            confidence = 85

        else:

            signal = "SELL"

            confidence = 78

        # ======================
        # SIMPLE FORECAST
        # ======================

        forecast = []

        price = live_price

        for i in range(7):

            if signal == "BUY":

                price += price * 0.01

            else:

                price -= price * 0.01

            forecast.append(
                round(price,2)
            )

        return {

            "symbol": symbol,

            "live_price": live_price,

            "signal": signal,

            "confidence": confidence,

            "forecast": forecast,

            "rsi": latest_rsi

        }

    except Exception as e:

        return {
            "error": str(e)
        }