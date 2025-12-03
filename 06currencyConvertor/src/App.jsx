import { useState } from 'react'
import {InputBox} from './components' 
import useCurrencyInfo from "./hooks/usecurrencyinfo"


function App() {
const [amount, setAmount] = useState(0)
const [from, setFrom] = useState("usd")
const [to, setTo] = useState("inr")
const [convertedAmount, setconvertedAmount] = useState(0)
 
const currencyInfo = useCurrencyInfo(from)

const Options = Object.keys(currencyInfo)

const swap = () => {
  const tempFrom = from;
  const tempTo = to;
  const tempAmount = amount;
  const tempConverted = convertedAmount;

  setFrom(tempTo);
  setTo(tempFrom);
  setAmount(tempConverted);
  setconvertedAmount(tempAmount);
};


const convert = () => {
  setconvertedAmount(amount * currencyInfo[to])
}
  return (
        <div
            className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('https://images.pexels.com/photos/534216/pexels-photo-534216.jpeg')`,
            }}
        >
            <div className="w-full">
                <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            convert()
                           
                        }}
                    >
                      <div className="w-full mb-1">
                            <InputBox
                                label="from"
                                amount={amount}
                          currencyOptions={Options}
                           onCurrencyChange={(currency) => setFrom(currency)}
                        selectCurrency={from}
                                onAmountChange={(amount) => setAmount (amount)}
                                
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                                onClick={swap}
                            >
                                swap
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <InputBox
                                label="to"
                                amount={convertedAmount}
                                currencyOptions={Options}
                                onCurrencyChange={(currency) => setTo(currency)}
                                selectCurrency={to}
                                amountDisable
                                
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                            Convert {from.toUpperCase()} to {to.toUpperCase()}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default App
