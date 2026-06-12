import React, { useEffect, useState } from 'react';
import './Currency.css';
import swap from '../assets/swap.png';
import Select from 'react-select';

const options = [
  { value: "INR", label: "🇮🇳 INR" },
  { value: "USD", label: "🇺🇸 USD" },
  { value: "GBP", label: "🇬🇧 GBP" },
  { value: "EUR", label: "🇪🇺 EUR" },
];

function Currency() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const convert = async () => {
    if (!amount) return;
    if (fromCurrency === toCurrency) {
      setResult(amount);
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        `https://api.frankfurter.dev/v1/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`
      );

      const data = await res.json();

      console.log(data);

      setResult(data.rates[toCurrency]);
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    convert();
  }, [amount, fromCurrency, toCurrency]);

  return (
    <div className="container">
      <div className="Container">

        <div className="currency">
          <p>Currency Converter</p>
        </div>

        <div className="in">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter Amount"
          />
        </div>

        <div className="dropdown">
          <div className="fdown">
            <Select
              options={options}
              value={options.find(
                option => option.value === fromCurrency
              )}
              onChange={(selectedOption) =>
                setFromCurrency(selectedOption.value)
              }
            />
          </div>

          <img src={swap} alt="swap" />

          <div className="fdown">
            <Select
              options={options}
              value={options.find(
                option => option.value === toCurrency
              )}
              onChange={(selectedOption) =>
                setToCurrency(selectedOption.value)
              }
            />
          </div>

        </div>

        <button className="Btn" onClick={convert}>
          Convert
        </button>

        <div className="Rates">
          <h3>Current Exchange Rate</h3>

          <div className="exchange">
            {loading ? (
              <p>Loading...</p>
            ) : (
              <p>
                {amount} {fromCurrency} = {result} {toCurrency}
              </p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Currency;