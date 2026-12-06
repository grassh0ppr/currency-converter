import { useState, useMemo } from "react";
import "./App.css";

export default function CurrencyConverter() {
  let RATES = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.78,
    JPY: 156.7,
  };
  let [amount, setAmount] = useState("");
  let [startCurr, setStartCurr] = useState("USD");
  let [targetCurr, setTargetCurr] = useState("EUR");

  let currencyForUsd = useMemo(() => {
    if (!amount) return 0;
    return Number(amount) / RATES[startCurr];
  }, [amount, startCurr]);

  let converted = currencyForUsd * RATES[targetCurr];

  return (
    <div className="converter" data-currency={targetCurr}>
      <h1>Currency Converter</h1>
      <label>
        {startCurr} to {targetCurr} Conversion:{" "}
        <input
          type="number"
          name="myInput"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </label>
      <hr />
      <label>
        Start currency: &nbsp;
        <select
          value={startCurr}
          onChange={(e) => setStartCurr(e.target.value)}
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="JPY">JPY</option>
        </select>
      </label>
      <br />
      <label>
        Target currency: &nbsp;
        <select
          value={targetCurr}
          onChange={(e) => setTargetCurr(e.target.value)}
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="JPY">JPY</option>
        </select>
      </label>
      <hr />
      <p>
        {converted.toFixed(2)} {targetCurr}
      </p>
    </div>
  );
}
