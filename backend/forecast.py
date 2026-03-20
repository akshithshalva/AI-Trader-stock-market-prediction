import pandas as pd

def future_forecast(model, last_window, scaler, days):
    future = []

    window = last_window.copy()

    for _ in range(days):
        pred = model.predict(window)[0][0]
        future.append(pred)

        window = np.roll(window, -1)
        window[-1] = pred

    future = scaler.inverse_transform(np.array(future).reshape(-1,1))
    return future
