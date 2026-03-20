import pandas as pd

def create_features(df, target):
    # percentage returns
    returns = df[target].pct_change()

    # moving averages + volatility
    for w in [5, 10, 20]:
        df[f"{target}_MA{w}"] = df[target].rolling(w).mean()
        df[f"{target}_VOL{w}"] = returns.rolling(w).std()

    # lag features
    for lag in [1, 2, 3, 5]:
        df[f"{target}_LAG{lag}"] = df[target].shift(lag)

    df = df.dropna()
    return df
