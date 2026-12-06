import { useState } from 'react'
import InputBox from './components/InputBox'
import useCurrencyInfo from './hooks/useCurrency'

function App() {
  const [amount, setAmount] = useState(0);
  const [convertedAmount, setConvertedAmount] = useState("");
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  
  const { rates, options, error } = useCurrencyInfo(from)
  const rate = rates[to]
  const canConvert = Number.isFinite(rate) && amount !== "" && Number.isFinite(Number(amount))
  const currencies = [...new Set([from, to, ...options])]

  const swap = () => {
    setFrom(to)
    setTo(from)
    if (convertedAmount !== "") setAmount(convertedAmount)
    setConvertedAmount("")
  }

  const convert = () => {
    if (canConvert) {
      const value = Number(amount) * rate
      setConvertedAmount(Number.isFinite(value) ? value : "")
    }
  }

  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1580519542036-c47de6196ba5?q=80&w=2071&auto=format&fit=crop')`,
      }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="w-full mb-1">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={currencies}
                onCurrencyChange={(currency) => { setFrom(currency); setConvertedAmount(""); }}
                selectedCurrency={from}
                onAmountChange={(amount) => { setAmount(amount); setConvertedAmount(""); }}
              />
            </div>
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5 transition-transform active:scale-95 hover:bg-blue-700"
                onClick={swap}
              >
                swap
              </button>
            </div>
            <div className="w-full mt-1 mb-4">
              <InputBox 
                label="To"
                amount={convertedAmount}
                currencyOptions={currencies}
                onCurrencyChange={(currency) => { setTo(currency); setConvertedAmount(""); }}
                selectedCurrency={to}
                amountDisable
              />
            </div>
            {error && <p role="alert">Could not load exchange rates. Try again later.</p>}
            <button type="submit" disabled={!canConvert} className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg transition-colors hover:bg-blue-700 font-semibold shadow-lg">
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App
