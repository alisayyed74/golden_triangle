import { useState, useEffect } from "react"
import { ArrowRightLeft } from "lucide-react"

export default function Forex() {

const [amount,setAmount] = useState(1)
const [from,setFrom] = useState("USD")
const [to,setTo] = useState("INR")
const [rates,setRates] = useState({})
const [result,setResult] = useState(0)
const [wallet,setWallet] = useState(0)

const currencies = ["USD","INR","EUR","GBP","AED","JPY","AUD","CAD"]

// fetch currency rates
useEffect(()=>{
fetch("https://api.exchangerate-api.com/v4/latest/USD")
.then(res=>res.json())
.then(data=>setRates(data.rates))
},[])


// convert currency
useEffect(()=>{
if(rates[from] && rates[to]){

const usd = amount / rates[from]
const converted = usd * rates[to]

setResult(converted.toFixed(2))

}

},[amount,from,to,rates])


// wallet system
useEffect(()=>{
const saved = localStorage.getItem("wallet")
if(saved){
setWallet(Number(saved))
}
},[])


const buyForex = ()=>{

const newBalance = wallet + Number(result)

setWallet(newBalance)

localStorage.setItem("wallet",newBalance)

alert("Forex added to wallet!")

}


// swap currency
const swap = ()=>{
setFrom(to)
setTo(from)
}

return (

<div className="min-h-screen bg-black text-white pt-32 pb-20 px-6">

<div className="max-w-5xl mx-auto space-y-12">

{/* FOREX CONVERTER */}

<div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">

<h2 className="text-3xl font-bold mb-8 text-center text-yellow-400">
Forex Currency Exchange
</h2>

<div className="grid md:grid-cols-3 gap-6 items-center">

<input
type="number"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
className="bg-black border border-gray-700 rounded-xl p-3 text-white"
/>

<select
value={from}
onChange={(e)=>setFrom(e.target.value)}
className="bg-black border border-gray-700 rounded-xl p-3 text-white"
>
{currencies.map(c=>(
<option key={c}>{c}</option>
))}
</select>

<div className="flex justify-center">

<button
onClick={swap}
className="bg-yellow-400 text-black p-3 rounded-full hover:rotate-180 transition"
>
<ArrowRightLeft/>
</button>

</div>

<select
value={to}
onChange={(e)=>setTo(e.target.value)}
className="bg-black border border-gray-700 rounded-xl p-3 text-white"
>
{currencies.map(c=>(
<option key={c}>{c}</option>
))}
</select>

</div>

<div className="text-center mt-6 text-green-400 text-xl">
{amount} {from} = {result} {to}
</div>

<button
onClick={buyForex}
className="w-full mt-6 bg-yellow-400 text-black py-3 rounded-xl font-semibold hover:scale-105 transition"
>
Buy Forex
</button>

</div>


{/* WALLET */}

<div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center">

<h3 className="text-2xl font-bold text-yellow-400">
Multi Currency Wallet
</h3>

<p className="mt-4 text-xl text-green-400">
Balance: {wallet} INR
</p>

</div>


{/* TRADINGVIEW FOREX CHART */}

<div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

<h3 className="text-2xl font-bold text-yellow-400 mb-6">
Live Forex Chart
</h3>

<div className="w-full h-[500px]">

<iframe
title="forex chart"
src="https://s.tradingview.com/widgetembed/?symbol=FX:USDINR&interval=D&theme=dark"
className="w-full h-full rounded-xl"
/>

</div>

</div>


{/* AIRPORT DELIVERY */}

<div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

<h3 className="text-2xl font-bold text-yellow-400 mb-6">
Airport Forex Delivery
</h3>

<div className="grid md:grid-cols-2 gap-6">

<input
placeholder="Airport Name"
className="bg-black border border-gray-700 rounded-xl p-3"
/>

<input
placeholder="Travel Date"
type="date"
className="bg-black border border-gray-700 rounded-xl p-3"
/>

</div>

<button className="mt-6 bg-yellow-400 text-black px-6 py-3 rounded-xl">
Book Airport Delivery
</button>

</div>


{/* AI SUGGESTION */}

<div className="bg-gradient-to-r from-yellow-400/20 to-yellow-600/20 rounded-3xl p-8">

<h3 className="text-2xl font-bold text-yellow-400 mb-4">
AI Travel Currency Suggestion
</h3>

<p className="text-gray-300">
Traveling to Europe? Carry EUR.
Dubai trip? Best currency AED.
USA? Use USD for better acceptance.
</p>

</div>


{/* PAYMENT */}

<div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center">

<h3 className="text-2xl font-bold text-yellow-400 mb-6">
Forex Payment
</h3>

<button className="bg-green-500 px-6 py-3 rounded-xl">
Pay with Razorpay
</button>

</div>


</div>

</div>

)

}
