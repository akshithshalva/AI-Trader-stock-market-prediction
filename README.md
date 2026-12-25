# AI Stock Market Analysis Dashboard

A Python and React project for exploring stock data and comparing a small set of forecasting approaches. The repository includes a FastAPI API, a React dashboard, and experimental regression, ARIMA, and LSTM modules.

> **Scope:** This is an educational prototype, not investment advice. Its displayed signal and forecast are not validated trading recommendations. The API currently derives its signal from moving-average/RSI rules and returns a simple projected series; the confidence value is a fixed code value, not a calibrated probability.

## What it contains

- React dashboard with stock search, charting, and prediction views.
- FastAPI endpoints for stock search and a symbol prediction response.
- Market-data access through Yahoo Finance-related packages.
- Technical indicators including 20/50-day simple moving averages and RSI.
- Separate experimental Linear Regression, ARIMA, and LSTM model modules.

## Architecture

```text
React dashboard (frontend/) ── HTTP ──> FastAPI (backend/api.py)
                                             ├── market data
                                             ├── technical indicators
                                             └── forecast response
```

The API source is `backend/api.py`; `backend/backend_api.py` is another API module in the repository. The frontend currently targets `http://127.0.0.1:8000`.

## Run locally

### Backend

Use Python 3.10 or later:

```bash
python -m venv .venv
# macOS/Linux
source .venv/bin/activate
# Windows PowerShell: .venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
uvicorn backend.api:app --reload
```

The API source imports `yahooquery` and `ta`, which are not currently declared in `requirements.txt`. Resolve that manifest gap before expecting a clean environment install to start the API.

### Frontend

In another terminal:

```bash
cd frontend
npm ci
npm start
```

The React app is configured for the local API at `http://127.0.0.1:8000`.

## Configuration and data

The current source has no documented environment-variable configuration. `data/portfolio_data.csv` is included, while the API also requests market data at runtime. Do not commit credentials or personal API tokens.

## Limitations and next steps

- Add the backend's missing runtime packages to the dependency manifest after reviewing them.
- Consolidate the API entry points and add input/error handling tests.
- Evaluate each forecasting model on a chronological holdout and document the results before presenting accuracy claims.
- Add a real dashboard screenshot and a reproducible demo only if one is available.
