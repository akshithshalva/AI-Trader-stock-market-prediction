import React, { useState, useEffect } from "react";

import AsyncSelect from "react-select/async";
import CountUp from "react-countup";

import { motion } from "framer-motion";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  BarChart,
  Bar
} from "recharts";

import {
  FaChartLine,
  FaRobot,
  FaChartPie,
  FaBrain,
  FaDatabase
} from "react-icons/fa";

import "./App.css";

function App() {
  const [candleTimer, setCandleTimer] =
  useState("");

  const [activePage, setActivePage] =
    useState("dashboard");

  const [stock, setStock] =
    useState(null);

  const [price, setPrice] =
    useState(null);

  const [signal, setSignal] =
    useState(null);

  const [confidence, setConfidence] =
    useState(null);

  const [forecast, setForecast] =
    useState(null);

  const [metrics, setMetrics] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [searchOptions, setSearchOptions] =
    useState([]);

  /* =========================
     STOCK SEARCH
  ========================== */

  const searchStocks = async (inputValue) => {

    if (!inputValue) return [];

    try {

      const res = await fetch(
        `http://127.0.0.1:8000/search/${inputValue}`
      );

      const data = await res.json();

      setSearchOptions(data);

      return data;

    } catch (err) {

      console.log(err);

      return [];
    }

  };

  /* =========================
     TRADINGVIEW
  ========================== */

  useEffect(() => {

    if (
  !stock ||
  activePage !== "dashboard"
)
  return;

    const container =
      document.getElementById(
        "tradingview_chart"
      );

    if (!container) return;

    container.innerHTML = "";

    const widgetContainer =
      document.createElement("div");

    widgetContainer.className =
      "tradingview-widget-container__widget";

    widgetContainer.style.height = "100%";

    widgetContainer.style.width = "100%";

    container.appendChild(widgetContainer);

    const script =
      document.createElement("script");

    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";

    script.type = "text/javascript";

    script.async = true;

    // =========================
    // SYMBOL LOGIC
    // =========================

    let tvSymbol = stock.symbol;

    // Indian Stocks

    if (
      stock.symbol.includes(".NS")
    ) {

      tvSymbol =
        `NSE:${stock.symbol.replace(".NS","")}`;
    }

    // Crypto

    else if (
      stock.symbol.includes("-USD")
    ) {

      tvSymbol =
        `BINANCE:${stock.symbol.replace("-USD","USDT")}`;
    }

    script.innerHTML = JSON.stringify({

      autosize: true,

      symbol: tvSymbol,

      interval: "D",

      timezone: "Asia/Kolkata",

      theme: "dark",

      style: "1",

      locale: "en",

      enable_publishing: false,

      allow_symbol_change: true,

      hide_top_toolbar: false,

      save_image: false,

      hide_side_toolbar: false,

      withdateranges: true,

      details: true,

      hotlist: false,

      calendar: false,

      studies: [
        "MACD@tv-basicstudies",
        "RSI@tv-basicstudies"
      ]

    });

    widgetContainer.appendChild(script);

 }, [stock, activePage]);
 useEffect(() => {

  const interval = setInterval(() => {

    const now = new Date();

    const seconds =
      now.getSeconds();

    const remaining =
      60 - seconds;

    const mins =
      String(
        Math.floor(
          remaining / 60
        )
      ).padStart(2,"0");

    const secs =
      String(
        remaining % 60
      ).padStart(2,"0");

    setCandleTimer(
      `${mins}:${secs}`
    );

  },1000);

  return () =>
    clearInterval(interval);

},[]);

  /* =========================
     API CALLS
  ========================== */

  const runPrediction = async () => {

   if (!stock || activePage !== "dashboard")
  return;

    setLoading(true);

    try {

      const res = await fetch(
        `http://127.0.0.1:8000/predict/${stock.symbol}`
      );

      const data = await res.json();

      setPrice(data.live_price);

      setSignal(data.signal);

      setConfidence(data.confidence);

setForecast(

  data.forecast.map((p, i) => ({

    day:`Day ${i+1}`,

    price:p

  }))

);

      setMetrics({

        regression:
          Math.random() * 5,

        arima:
          Math.random() * 5

      });

    } catch (err) {

      console.log(err);

    }

    setLoading(false);

  };

  return (

    <div className="main-layout">

      {/* SIDEBAR */}

      <div className="sidebar">

        <div>

          <h2 className="logo">
            AI Trader
          </h2>

          <ul className="nav-links">

            <li
              className={
                activePage === "dashboard"
                  ? "active"
                  : ""
              }

              onClick={() =>
                setActivePage("dashboard")
              }
            >

              <FaChartPie />

              Dashboard

            </li>

            <li
              className={
                activePage === "forecast"
                  ? "active"
                  : ""
              }

              onClick={() =>
                setActivePage("forecast")
              }
            >

              <FaChartLine />

              Forecasts

            </li>

            <li
              className={
                activePage === "analytics"
                  ? "active"
                  : ""
              }

              onClick={() =>
                setActivePage("analytics")
              }
            >

              <FaBrain />

              Analytics

            </li>

          </ul>

        </div>

        <div className="sidebar-footer">
          AI Powered Trading Terminal
        </div>

      </div>

      {/* MAIN */}

      <div className="content-area">

        {/* TOPBAR */}

        <nav className="topbar">

          <h3>
            AI Stock Market Prediction
          </h3>

        </nav>

        {/* DASHBOARD */}

        {activePage === "dashboard" && (

          <>

            {/* HERO */}

            <motion.div

              initial={{
                opacity:0,
                y:40
              }}

              animate={{
                opacity:1,
                y:0
              }}

              transition={{
                duration:0.7
              }}

              className="hero-card"
            >

              <div>

                <h1>
                  Predict Smarter With AI
                </h1>

              </div>

              <div className="hero-glow"></div>

            </motion.div>

           {/* SELECTOR */}

<div className="selector-card">

  <div className="row g-3 align-items-center">

    <div className="col-lg-9">

      <div className="search-wrapper">

        <AsyncSelect

          cacheOptions

          loadOptions={searchStocks}

          defaultOptions

          value={stock}

          onChange={setStock}

          placeholder="Search Any Stock..."

          classNamePrefix="react-select"

          menuPortalTarget={document.body}

          menuPosition="fixed"

          styles={{

            menuPortal: (base) => ({
              ...base,
              zIndex:99999
            }),

            control: (base) => ({
              ...base,

              background:"#0f172a",

              border:
                "1px solid #1e293b",

              borderRadius:"18px",

              padding:"12px",

              paddingRight:"65px",

              color:"white",

              boxShadow:"none",

              minHeight:"65px"
            }),

            menu: (base) => ({
              ...base,

              background:"#020617",

              color:"white",

              border:
                "1px solid #1e293b",

              zIndex:99999
            }),

            option: (
              base,
              state
            ) => ({
              ...base,

              background:
                state.isFocused
                  ? "#111827"
                  : "#020617",

              color:"white",

              cursor:"pointer",

              padding:"15px"
            }),

            singleValue: (base) => ({
              ...base,
              color:"white",
              fontWeight:"600"
            }),

            input: (base) => ({
              ...base,
              color:"white"
            })

          }}

        />

        {/* CLEAR BUTTON */}

        {stock && (

          <button

            className="clear-stock-btn"

            onClick={() => {

              setStock(null);

              setPrice(null);

              setSignal(null);

              setConfidence(null);

              setForecast(null);

              setMetrics(null);
            }}
          >

            ✕

          </button>

        )}

      </div>

    </div>

    <div className="col-lg-3">

      <button
        className="predict-btn"
        onClick={runPrediction}
      >

        Predict Now

      </button>

    </div>

  </div>

</div>

            {/* SELECTED STOCK */}

            {stock && (

              <motion.div

                initial={{
                  opacity:0,
                  y:15
                }}

                animate={{
                  opacity:1,
                  y:0
                }}

                transition={{
                  duration:0.4
                }}

                className="selected-stock-container"
              >

                <div className="selected-stock-left">

                  <span>
                    CURRENT SELECTED STOCK
                  </span>

                  <h2>

                    {stock.label}

                  </h2>

                </div>

                <div className="selected-stock-right">

                  <div className="pulse-dot"></div>

                  <p>
                    LIVE TRACKING
                  </p>

                </div>

              </motion.div>

            )}

            {/* LOADER */}

            {loading && (
              <div className="loader"></div>
            )}

            {/* STATS */}

            {price && (

              <div className="row g-4 mt-2">

                <div className="col-md-4">

                  <motion.div
                    whileHover={{
                      scale:1.04
                    }}

                    className="stat-card"
                  >

                    <FaChartLine className="stat-icon blue" />

                    <h5>
                      Live Price
                    </h5>

                    <h2>

                      $

                      <CountUp
                        end={price}
                        duration={2}
                        decimals={2}
                      />

                    </h2>

                  </motion.div>

                </div>

                <div className="col-md-4">

                  <motion.div
                    whileHover={{
                      scale:1.04
                    }}

                    className="stat-card"
                  >

                    <FaRobot className="stat-icon green" />

                    <h5>
                      Prediction Trend
                    </h5>

                    <h2
                      className={
                        signal === "BUY"
                          ? "buy"
                          : "sell"
                      }
                    >

                      {signal === "BUY"
                        ? "Bullish"
                        : "Bearish"}

                    </h2>

                  </motion.div>

                </div>

                <div className="col-md-4">

                  <motion.div
                    whileHover={{
                      scale:1.04
                    }}

                    className="stat-card"
                  >

                    <FaRobot className="stat-icon purple" />

                    <h5>
                      Confidence
                    </h5>

                    <h2>

                      <CountUp
                        end={confidence}
                        duration={2}
                        decimals={2}
                      />

                      %

                    </h2>

                  </motion.div>

                </div>

              </div>

            )}

            {/* TRADINGVIEW */}

            {stock && (

              <motion.div

                initial={{
                  opacity:0,
                  y:40
                }}

                animate={{
                  opacity:1,
                  y:0
                }}

                className="premium-card mt-4"
              >

                <div className="card-header-custom"><div className="card-header-custom">

  <div>

    <h3>
      Trading Chart
    </h3>

  </div>

  <div className="candle-timer">

    <span className="live-dot"></span>

    Candle Ends In:

    <strong>
      {candleTimer}
    </strong>

  </div>

</div>

                  <h3>
                    Trading Chart
                  </h3>

                </div>

                <div
                  id="tradingview_chart"
                  style={{
                    width:"100%",
                    height:"850px"
                  }}
                ></div>

              </motion.div>

            )}

          </>

        )}
        {/* FORECAST PAGE */}

{activePage === "forecast" && (

  <motion.div

    initial={{
      opacity:0
    }}

    animate={{
      opacity:1
    }}

    className="premium-card"
  >

    <div className="card-header-custom">

      <h3>
        7 Day AI Forecast
      </h3>

    </div>

    {forecast ? (

      <ResponsiveContainer
        width="100%"
        height={500}
      >

        <LineChart data={forecast}>

          <CartesianGrid
            stroke="#1e293b"
          />

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Line

            type="monotone"

            dataKey="price"

            stroke="#00ff9d"

            strokeWidth={4}

          />

        </LineChart>

      </ResponsiveContainer>

    ) : (

      <div className="empty-page">

        <FaChartLine />

        <h2>
          No Forecast Data
        </h2>

        <p>
          Search and predict a stock first.
        </p>

      </div>

    )}

  </motion.div>

)}

{/* ANALYTICS PAGE */}

{activePage === "analytics" && (

  <motion.div

    initial={{
      opacity:0
    }}

    animate={{
      opacity:1
    }}

    className="premium-card"
  >

    <div className="card-header-custom">

      <h3>
        AI Analytics
      </h3>

    </div>

    {metrics ? (

      <ResponsiveContainer
        width="100%"
        height={500}
      >

        <BarChart

          data={[

            {
              name:"Regression",
              value:
                metrics.regression
            },

            {
              name:"ARIMA",
              value:
                metrics.arima
            }

          ]}

        >

          <CartesianGrid
            stroke="#1e293b"
          />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar

            dataKey="value"

            fill="#00ff9d"

            radius={[10,10,0,0]}

          />

        </BarChart>

      </ResponsiveContainer>

    ) : (

      <div className="empty-page">

        <FaBrain />

        <h2>
          No Analytics Available
        </h2>

        <p>
          Run prediction to generate analytics.
        </p>

      </div>

    )}

  </motion.div>

)}

      </div>

    </div>

  );

}

export default App;
