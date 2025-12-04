import React, { useState } from 'react';
import axios from 'axios'; // 1. Import axios

export default function CurrencyConverter() {
  // State for the form inputs
  const [amount, setAmount] = useState(100.0);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');

  // State for the conversion result
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [rate, setRate] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Handle the "Convert" button click
  const handleConvert = async (e) => {
    e.preventDefault(); // Prevent form submission
    setIsLoading(true);
    setError(null);
    setConvertedAmount(null);

    try {
      // 2. This is the API call using Axios
      const response = await axios.get('http://localhost:8080/api/convert', {
        params: {
          amount: amount,
          from: fromCurrency,
          to: toCurrency,
        },
      });

      // 3. Axios automatically throws an error for bad responses (4xx, 5xx)
      //    so we don't need the `if (!response.ok)` check.

      // 4. Axios automatically parses the JSON, so we use `response.data`
      const data = response.data; // Expecting { convertedAmount: 92.34, rate: 0.9234 }

      setConvertedAmount(data.convertedAmount);
      setRate(data.rate);
      console.log("API response data: ", data.convertedAmount, data.rate);
      console.log("API response full: ", data);

    } catch (err) {
      // This catch block will now also catch HTTP errors from Axios
      setError('Conversion failed. Please try again.');
      console.error("Fetch error: ", err);

    } finally {
      setIsLoading(false);
      console.log(convertedAmount, rate);
    }
  };

  // Basic swap function (as seen in the UI's arrow icon)
  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full mt-36">
      <h1 className="text-2xl font-bold text-center mb-2">Currency Converter</h1>
      <p className="text-center text-gray-600 mb-6">Get real-time exchange rates.</p>

      <form onSubmit={handleConvert}>
        {/* Amount */}
        <div className="mb-4">
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
            Amount
          </label>
          <input
            type="number"
            id="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* From/To Row */}
        <div className="flex items-center justify-between mb-8">
          {/* From */}
          <div className="w-[45%]">
            <label htmlFor="from" className="block text-sm font-medium text-gray-700 mb-1">
              From
            </label>
            <select
              id="from"
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg"
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="INR">INR - Indian Rupee</option>
            </select>
          </div>

          {/* Swap Button */}
          <button
            type="button"
            onClick={handleSwap}
            className="mt-6 p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 mx-3"
            title="Swap currencies"
          >
            {/* A simple arrow icon */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
            </svg>
          </button>

          {/* To */}
          <div className="w-[45%]">
            <label htmlFor="to" className="block text-sm font-medium text-gray-700 mb-1">
              To
            </label>
            <select
              id="to"
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg"
            >
              <option value="EUR">EUR - Euro</option>
              <option value="USD">USD - US Dollar</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="INR">INR - Indian Rupee</option>
            </select>
          </div>
        </div>

        {/* Convert Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 text-white p-4 rounded-lg font-semibold text-lg hover:bg-blue-700 disabled:bg-blue-300"
        >
          
          {isLoading ? 'Converting...' : 'Convert'}
        </button>
      </form>

      {/* Result Area */}
      {convertedAmount && (
        <div className="mt-6 bg-gray-50 p-6 rounded-lg text-center">
          <p className="text-sm text-gray-600 mb-2">Converted Amount</p>
          <p className="text-3xl font-bold text-blue-600">
            {convertedAmount.toFixed(2)} {toCurrency}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            1 {fromCurrency} = {rate} {toCurrency} as of today
          </p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mt-4 text-center text-red-600">
          {error}
        </div>
      )}
    </div>
  );
}