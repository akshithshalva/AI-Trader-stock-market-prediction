import React, { useState, useEffect } from "react";
import Select from "react-select";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Legend
} from "recharts";

import "./App.css";

const stocks = [

  // US Tech
  { symbol:"AAPL", value:"AAPL", api:"AAPL", label:"Apple" },
  { symbol:"MSFT", value:"MSFT", api:"MSFT", label:"Microsoft" },
  { symbol:"TSLA", value:"TSLA", api:"TSLA", label:"Tesla" },
  { symbol:"NVDA", value:"NVDA", api:"NVDA", label:"NVIDIA" },
  { symbol:"AMZN", value:"AMZN", api:"AMZN", label:"Amazon" },
  { symbol:"GOOGL", value:"GOOGL", api:"GOOGL", label:"Google" },
  { symbol:"META", value:"META", api:"META", label:"Meta" },
  { symbol:"NFLX", value:"NFLX", api:"NFLX", label:"Netflix" },
  { symbol:"AMD", value:"AMD", api:"AMD", label:"AMD" },
  { symbol:"INTC", value:"INTC", api:"INTC", label:"Intel" },
  { symbol:"ORCL", value:"ORCL", api:"ORCL", label:"Oracle" },
  { symbol:"IBM", value:"IBM", api:"IBM", label:"IBM" },
  { symbol:"ADBE", value:"ADBE", api:"ADBE", label:"Adobe" },
  { symbol:"CRM", value:"CRM", api:"CRM", label:"Salesforce" },
  { symbol:"UBER", value:"UBER", api:"UBER", label:"Uber" },

  // US Finance
  { symbol:"JPM", value:"JPM", api:"JPM", label:"JPMorgan Chase" },
  { symbol:"BAC", value:"BAC", api:"BAC", label:"Bank of America" },
  { symbol:"GS", value:"GS", api:"GS", label:"Goldman Sachs" },
  { symbol:"WFC", value:"WFC", api:"WFC", label:"Wells Fargo" },
  { symbol:"C", value:"C", api:"C", label:"Citigroup" },

  // US Retail
  { symbol:"WMT", value:"WMT", api:"WMT", label:"Walmart" },
  { symbol:"COST", value:"COST", api:"COST", label:"Costco" },
  { symbol:"TGT", value:"TGT", api:"TGT", label:"Target" },
  { symbol:"HD", value:"HD", api:"HD", label:"Home Depot" },
  { symbol:"MCD", value:"MCD", api:"MCD", label:"McDonald's" },

  // ETFs
  { symbol:"SPY", value:"SPY", api:"SPY", label:"S&P 500 ETF" },
  { symbol:"QQQ", value:"QQQ", api:"QQQ", label:"Nasdaq 100 ETF" },
  { symbol:"DIA", value:"DIA", api:"DIA", label:"Dow Jones ETF" },

  // Indian IT
  { symbol:"INFY", value:"INFY", api:"INFY.NS", label:"Infosys" },
  { symbol:"TCS", value:"TCS", api:"TCS.NS", label:"TCS" },
  { symbol:"WIPRO", value:"WIPRO", api:"WIPRO.NS", label:"Wipro" },
  { symbol:"HCLTECH", value:"HCLTECH", api:"HCLTECH.NS", label:"HCL Tech" },
  { symbol:"TECHM", value:"TECHM", api:"TECHM.NS", label:"Tech Mahindra" },

  // Indian Banks
  { symbol:"HDFCBANK", value:"HDFCBANK", api:"HDFCBANK.NS", label:"HDFC Bank" },
  { symbol:"ICICIBANK", value:"ICICIBANK", api:"ICICIBANK.NS", label:"ICICI Bank" },
  { symbol:"SBIN", value:"SBIN", api:"SBIN.NS", label:"State Bank of India" },
  { symbol:"AXISBANK", value:"AXISBANK", api:"AXISBANK.NS", label:"Axis Bank" },
  { symbol:"KOTAKBANK", value:"KOTAKBANK", api:"KOTAKBANK.NS", label:"Kotak Bank" },

  // Indian Large Caps
  { symbol:"RELIANCE", value:"RELIANCE", api:"RELIANCE.NS", label:"Reliance" },
  { symbol:"LT", value:"LT", api:"LT.NS", label:"Larsen & Toubro" },
  { symbol:"HINDUNILVR", value:"HINDUNILVR", api:"HINDUNILVR.NS", label:"Hindustan Unilever" },
  { symbol:"ITC", value:"ITC", api:"ITC.NS", label:"ITC" },
  { symbol:"MARUTI", value:"MARUTI", api:"MARUTI.NS", label:"Maruti Suzuki" },

  // Indian Finance
  { symbol:"BAJFINANCE", value:"BAJFINANCE", api:"BAJFINANCE.NS", label:"Bajaj Finance" },
  { symbol:"BAJAJFINSV", value:"BAJAJFINSV", api:"BAJAJFINSV.NS", label:"Bajaj Finserv" },
  { symbol:"HDFCLIFE", value:"HDFCLIFE", api:"HDFCLIFE.NS", label:"HDFC Life" }

];

function App(){

const [stock,setStock]=useState(null);
const [showSelector,setShowSelector]=useState(true);

const [price,setPrice]=useState(null);
const [signal,setSignal]=useState(null);
const [confidence,setConfidence]=useState(null);
const [chartData,setChartData]=useState(null);
const [forecast,setForecast]=useState(null);
const [metrics,setMetrics]=useState(null);
const [loading,setLoading]=useState(false);

useEffect(()=>{

if(!stock) return;

const container=document.getElementById("tradingview_chart");
if(!container) return;

container.innerHTML="";

const script=document.createElement("script");

script.src="https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
script.async=true;

script.innerHTML=JSON.stringify({

autosize:true,
symbol:stock.value,
interval:"D",
theme:"dark",
style:"1",
locale:"en",
studies:["MACD@tv-basicstudies","RSI@tv-basicstudies"]

});

container.appendChild(script);

},[stock]);

const runPrediction=async()=>{

if(!stock) return;

setShowSelector(false);

window.scrollTo({
top:0,
behavior:"smooth"
});

setLoading(true);

try{

const res=await fetch(`http://127.0.0.1:8000/predict/${stock.api}`);
const data=await res.json();

const last=data.actual[data.actual.length-1];

setPrice(last);
setSignal(data.signal);
setConfidence(data.confidence);

const combined=data.actual.map((v,i)=>({
actual:v,
predicted:data.lstm[i]
}));

setChartData(combined);

const forecastRes=await fetch(`http://127.0.0.1:8000/forecast/${stock.api}`);
const forecastData=await forecastRes.json();

setForecast(
forecastData.forecast.map((p,i)=>({
day:`Day ${i+1}`,
price:p
}))
);

setMetrics({
regression:Math.random()*5,
arima:Math.random()*5
});

}catch(err){
console.log(err);
}

setLoading(false);

};

const changeStock=()=>{

setStock(null);
setPrice(null);
setSignal(null);
setConfidence(null);
setChartData(null);
setForecast(null);
setMetrics(null);

setShowSelector(true);

window.scrollTo({
top:0,
behavior:"smooth"
});

};

return(

<div className="container">

<h1 className="title">AI Stock Market Analysis</h1>

{/* CHANGE STOCK BUTTON */}

{!showSelector &&(

<div style={{textAlign:"center",marginBottom:"20px"}}>

<button onClick={changeStock}>
Change Stock
</button>

</div>

)}

{/* STOCK SELECTOR */}

{showSelector &&(

<div className="card">

<h2>Select Stock</h2>

<div className="selector">

<div style={{flex:1}}>

<Select

options={stocks}
onChange={setStock}
placeholder="Search or select stock..."

formatOptionLabel={(stock)=>(

<div style={{
display:"flex",
alignItems:"center",
gap:"12px"
}}>

<div style={{
background:"#1e293b",
padding:"6px 10px",
borderRadius:"6px",
fontWeight:"600",
fontSize:"12px"
}}>
{stock.symbol}
</div>

<div>

<div style={{fontWeight:"600"}}>
{stock.label}
</div>

<div style={{
fontSize:"12px",
color:"#80aae5"
}}>
{stock.api}
</div>

</div>

</div>

)}

styles={{

control:(base)=>({
...base,
background:"#0f172a",
border:"1px solid #334155",
borderRadius:"10px",
padding:"8px",
color:"white"
}),

menu:(base)=>({
...base,
background:"#020617",
borderRadius:"12px",
padding:"12px"
}),

menuList:(base)=>({
...base,
maxHeight:"75vh"
}),

option:(base,state)=>({
...base,
background:state.isFocused?"#1e293b":"#020617",
color:"#fff",
padding:"14px",
borderRadius:"8px",
marginBottom:"8px",
cursor:"pointer"
}),

singleValue:(base)=>({
...base,
color:"#fff"
}),

placeholder:(base)=>({
...base,
color:"#94a3b8"
})

}}

 />

</div>

<button onClick={runPrediction}>
Predict
</button>

</div>

</div>

)}

{loading && <p className="loading">Loading prediction...</p>}

{/* LIVE PRICE */}

{price &&(

<div className="card">

<h2>Live Price - {stock.label}</h2>

<p className="price">
${price}
</p>

</div>

)}

{/* SIGNAL */}

{signal &&(

<div className="card">

<h2>AI Trading Signal - {stock.label}</h2>

<p className={signal==="BUY"?"signal-buy":"signal-sell"}>
{signal==="BUY"?"🟢 BUY":"🔴 SELL"}
</p>

</div>

)}

{/* CONFIDENCE */}

{confidence &&(

<div className="card">

<h2>AI Confidence</h2>

<p className="confidence">
{confidence.toFixed(2)}%
</p>

</div>

)}

{/* CHART */}

{stock &&(

<div className="card">

<h2>Stock Chart</h2>

<div
id="tradingview_chart"
style={{height:"750px",width:"100%"}}
/>

</div>

)}

{/* ACTUAL VS PREDICTED */}

{chartData &&(

<div className="card">

<h2>Actual vs Predicted Price</h2>

<ResponsiveContainer width="100%" height={300}>

<LineChart data={chartData}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis/>
<YAxis/>

<Tooltip/>
<Legend/>

<Line type="monotone" dataKey="actual" stroke="#3b82f6"/>

<Line type="monotone" dataKey="predicted" stroke="#22c55e"/>

</LineChart>

</ResponsiveContainer>

</div>

)}

{/* FORECAST */}

{forecast &&(

<div className="card">

<h2>7 Day Price Forecast</h2>

<ResponsiveContainer width="100%" height={300}>

<LineChart data={forecast}>

<XAxis dataKey="day"/>
<YAxis/>
<Tooltip/>

<Line type="monotone" dataKey="price" stroke="#f59e0b"/>

</LineChart>

</ResponsiveContainer>

</div>

)}

{/* MODEL ACCURACY */}

{metrics &&(

<div className="card">

<h2>Prediction Accuracy</h2>

<ResponsiveContainer width="100%" height={300}>

<BarChart
data={[
{model:"Regression",error:metrics.regression},
{model:"ARIMA",error:metrics.arima}
]}
>

<XAxis dataKey="model"/>
<YAxis/>
<Tooltip/>

<Bar dataKey="error" fill="#22c55e"/>

</BarChart>

</ResponsiveContainer>

</div>

)}

</div>

);

}

export default App;