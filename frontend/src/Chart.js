import TradingViewWidget from "react-tradingview-widget";

function Chart({ symbol }) {
  return (
    <div style={{ height: "500px" }}>
      <TradingViewWidget
        symbol={symbol}
        theme="dark"
        interval="D"
        autosize
      />
    </div>
  );
}

export default Chart;