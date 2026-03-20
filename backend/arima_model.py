from statsmodels.tsa.arima.model import ARIMA
import numpy as np
from sklearn.metrics import mean_absolute_error, mean_squared_error

def run_arima(series, train_size):
    train = series.iloc[:train_size]
    test = series.iloc[train_size:]

    model = ARIMA(train, order=(5,1,0))
    fit = model.fit()

    pred = fit.forecast(steps=len(test))

    mae = mean_absolute_error(test, pred)
    rmse = np.sqrt(mean_squared_error(test, pred))

    print("ARIMA MAE:", mae)
    print("ARIMA RMSE:", rmse)

    return pred, mae, rmse
