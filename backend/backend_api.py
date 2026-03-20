from fastapi import FastAPI
import yfinance as yf
import pandas as pd

app = FastAPI()

@app.get("/")
def home():
    return {"status": "API running"}

@app.get("/stock/{symbol}")
def get_stock(symbol: str):

    df = yf.download(symbol, start="2020-01-01")

    if df.empty:
        return {"error": "Invalid stock symbol"}

    # 🔴 FIX for multi-index columns
    if isinstance(df.columns, pd.MultiIndex):
        df.columns = df.columns.get_level_values(0)

    df = df.reset_index()

    # convert date to string
    df["Date"] = df["Date"].astype(str)

    data = df[["Date", "Close"]].to_dict(orient="records")

    return data
