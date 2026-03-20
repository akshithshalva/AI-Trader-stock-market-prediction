import yfinance as yf
import pandas as pd

def download_stock(symbol="AAPL"):
    df = yf.download(symbol, start="2020-01-01", end="2024-01-01")
    df = df[["Close"]]
    df.rename(columns={"Close": symbol}, inplace=True)
    df.to_csv("data/portfolio_data.csv")
    print("Downloaded data:", df.shape)
    return df
