import pandas as pd

def load_data(path):
    df = pd.read_csv(path)

    date_col = "Date" if "Date" in df.columns else df.columns[0]
    df[date_col] = pd.to_datetime(df[date_col], errors="coerce")
    df = df.dropna(subset=[date_col])

    df = df.sort_values(date_col)
    df = df.set_index(date_col)

    for c in df.columns:
        df[c] = pd.to_numeric(df[c], errors="coerce")

    df = df.ffill()
    df = df.interpolate(method="time")
    df = df.dropna()

    print("Data loaded:", df.shape)
    return df
