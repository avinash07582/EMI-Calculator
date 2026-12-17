
import { useState } from "react";

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");

  const [emi, setEmi] = useState(null);
  const [totalPayment, setTotalPayment] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [error, setError] = useState("");

  // Clear previous results when input changes
  const handleInputChange = (setter, value) => {
    setter(value);
    setEmi(null);
    setTotalPayment(null);
    setTotalInterest(null);
    setError("");
  };

  // EMI Calculation
  const calculateEMI = () => {
    const P = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    // Validation
    if (!amount.trim() || !rate.trim() || !tenure.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (
      !Number.isFinite(P) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years)
    ) {
      setError("Please enter valid numbers.");
      return;
    }

    if (P <= 0) {
      setError("Loan amount must be greater than 0.");
      return;
    }

    if (annualRate < 0) {
      setError("Interest rate cannot be negative.");
      return;
    }

    if (years <= 0) {
      setError("Loan tenure must be greater than 0.");
      return;
    }

    const R = annualRate / 12 / 100;
    const N = years * 12;

    let monthlyEMI;

    if (R === 0) {
      monthlyEMI = P / N;
    } else {
      monthlyEMI =
        (P * R * Math.pow(1 + R, N)) /
        (Math.pow(1 + R, N) - 1);
    }

    const payment = monthlyEMI * N;
    const interest = payment - P;

    setEmi(monthlyEMI);
    setTotalPayment(payment);
    setTotalInterest(interest);
    setError("");
  };

  // Reset Calculator
  const resetCalculator = () => {
    setAmount("");
    setRate("");
    setTenure("");
    setEmi(null);
    setTotalPayment(null);
    setTotalInterest(null);
    setError("");
  };

  // Currency Formatter
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-lg">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-600 rounded-2xl shadow-lg shadow-blue-200 mb-4">
            <svg
              className="w-7 h-7 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8c-1.5 0-3 .8-3 2s1.5 2 3 2 3 .8 3 2-1.5 2-3 2m0-10V6m0 12v-2m9-4a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800">
            EMI Calculator
          </h1>

          <p className="text-slate-500 mt-2 text-sm sm:text-base">
            Calculate your monthly loan installments easily.
          </p>
        </div>

        {/* Calculator Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-100 p-5 sm:p-8">

          <div className="space-y-5">

            {/* Loan Amount */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Loan Amount
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">
                  ₹
                </span>

                <input
                  type="number"
                  min="1"
                  step="any"
                  value={amount}
                  onChange={(e) =>
                    handleInputChange(setAmount, e.target.value)
                  }
                  placeholder="Enter loan amount"
                  className="w-full pl-10 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                />
              </div>
            </div>

            {/* Interest Rate */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Interest Rate (Annual)
              </label>

              <div className="relative">
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={rate}
                  onChange={(e) =>
                    handleInputChange(setRate, e.target.value)
                  }
                  placeholder="Enter annual interest rate"
                  className="w-full pl-4 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                />

                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">
                  %
                </span>
              </div>
            </div>

            {/* Loan Tenure */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Loan Tenure
              </label>

              <div className="relative">
                <input
                  type="number"
                  min="0.01"
                  step="any"
                  value={tenure}
                  onChange={(e) =>
                    handleInputChange(setTenure, e.target.value)
                  }
                  placeholder="Enter loan tenure"
                  className="w-full pl-4 pr-16 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                />

                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">
                  Years
                </span>
              </div>
            </div>

          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-5 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-3 mt-7">

            <button
              onClick={calculateEMI}
              className="bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white py-3.5 rounded-xl font-semibold shadow-lg shadow-blue-200 transition-all duration-200"
            >
              Calculate EMI
            </button>

            <button
              onClick={resetCalculator}
              className="border border-slate-200 hover:bg-slate-100 active:scale-[0.98] text-slate-700 py-3.5 rounded-xl font-semibold transition-all duration-200"
            >
              Reset
            </button>

          </div>

          {/* Results */}
          {emi !== null && (
            <div className="mt-8 space-y-4">

              {/* Monthly EMI */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-5 sm:p-6 text-white shadow-lg shadow-blue-200">

                <p className="text-blue-100 text-sm font-medium">
                  Your Monthly EMI
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold mt-2 break-words">
                  {formatCurrency(emi)}
                </h2>

                <p className="text-blue-100 text-xs mt-3">
                  Pay this amount every month
                </p>

              </div>

              {/* Payment Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
                  <p className="text-sm text-emerald-700 font-medium">
                    Total Interest
                  </p>

                  <p className="text-lg font-bold text-emerald-800 mt-2 break-words">
                    {formatCurrency(totalInterest)}
                  </p>
                </div>

                <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">
                  <p className="text-sm text-orange-700 font-medium">
                    Total Payment
                  </p>

                  <p className="text-lg font-bold text-orange-800 mt-2 break-words">
                    {formatCurrency(totalPayment)}
                  </p>
                </div>

              </div>

              {/* Loan Summary */}
              <div className="bg-slate-50 rounded-xl p-4 space-y-3">

                <h3 className="font-semibold text-slate-800">
                  Loan Summary
                </h3>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">
                    Principal Amount
                  </span>
                  <span className="font-semibold text-slate-800 text-right">
                    {formatCurrency(Number(amount))}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">
                    Interest Rate
                  </span>
                  <span className="font-semibold text-slate-800">
                    {rate}% p.a.
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-500">
                    Loan Tenure
                  </span>
                  <span className="font-semibold text-slate-800">
                    {tenure} Years
                  </span>
                </div>

              </div>

            </div>
          )}

        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-400 mt-6">
          EMI Calculator · Simple, fast and reliable.
        </p>

      </div>
    </div>
  );
}

export default App;
