import React, { useState, useEffect } from "react";
import axios from "axios";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale } from "chart.js";
import Tesseract from "tesseract.js";
import jsPDF from "jspdf";

ChartJS.register(BarElement, CategoryScale, LinearScale);

const geoUrl =
"https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

function Visa() {

const [country,setCountry] = useState("")
const [userCountry,setUserCountry] = useState("")
const [hoverCountry,setHoverCountry] = useState("")

const [passportText,setPassportText] = useState("")
const [passportData,setPassportData] = useState({})

const [slot,setSlot] = useState("")
const [applications,setApplications] = useState([])

const [income,setIncome] = useState("")
const [travelHistory,setTravelHistory] = useState("")
const [documents,setDocuments] = useState("")

const [probability,setProbability] = useState(0)

const slots = [
"10:00 AM",
"11:30 AM",
"01:00 PM",
"03:00 PM"
]

const visaInfo = {
USA:"Tourist visa required. Passport, bank statement, interview required.",
UK:"Standard visitor visa required.",
Thailand:"Visa free for many countries.",
Dubai:"E-visa available.",
Singapore:"E-visa required with documents."
}

useEffect(()=>{

axios.get("https://ipapi.co/json/")
.then(res=>{
setUserCountry(res.data.country_name)
})
.catch(()=>{})

},[])

useEffect(()=>{

const saved = localStorage.getItem("visaApplications")

if(saved){
setApplications(JSON.parse(saved))
}

},[])

const scanPassport = (file)=>{

Tesseract.recognize(file,"eng")
.then(({data:{text}})=>{

setPassportText(text)

const nameMatch = text.match(/[A-Z]{3,}\s[A-Z]{3,}/)
const numberMatch = text.match(/[A-Z0-9]{8,9}/)
const expiryMatch = text.match(/\d{2}\/\d{2}\/\d{4}/)

setPassportData({
name:nameMatch ? nameMatch[0] : "Not detected",
number:numberMatch ? numberMatch[0] : "Not detected",
expiry:expiryMatch ? expiryMatch[0] : "Not detected"
})

})

}

const predictVisa = ()=>{

let score = 0

if(income > 50000) score += 30
if(travelHistory > 2) score += 30
if(documents === "complete") score += 40

setProbability(score)

}

const bookVisa = ()=>{

if(!country || !slot){
alert("Select country and slot")
return
}

const visa = {
id:Date.now(),
country,
slot
}

const updated = [...applications,visa]

setApplications(updated)

localStorage.setItem("visaApplications",JSON.stringify(updated))

alert("Visa application submitted")

}

const downloadPDF = ()=>{

const pdf = new jsPDF()

pdf.text("Visa Application",20,20)
pdf.text("Country: "+country,20,40)
pdf.text("Slot: "+slot,20,60)

pdf.save("visa-application.pdf")

}

const chartData = {

labels:["Income","Travel History","Documents"],

datasets:[{
label:"Approval %",
data:[income/1000,travelHistory*20,documents==="complete"?90:40],
backgroundColor:["#facc15","#4ade80","#60a5fa"]
}]

}

const countries = [
"USA",
"UK",
"Thailand",
"Dubai",
"Singapore"
]

return(

<div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 text-white pt-32 pb-20 px-6">

<div className="max-w-7xl mx-auto space-y-16">

<h1 className="text-4xl font-bold text-yellow-400 text-center">
Visa Application Center
</h1>

<p className="text-center text-green-400">
Detected Country: {userCountry}
</p>

{/* WORLD MAP */}

<div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl">

<h2 className="text-2xl text-yellow-400 mb-6">
Select Country from Map
</h2>

<p className="text-gray-400 mb-4">
Hover: {hoverCountry}
</p>

<p className="text-green-400 mb-4">
Selected: {country || "None"}
</p>

<ComposableMap projectionConfig={{scale:150}}>

<Geographies geography={geoUrl}>
{({geographies}) =>
geographies.map((geo)=>{

const name = geo.properties.name

return(

<Geography
key={geo.rsmKey}
geography={geo}
onMouseEnter={()=>setHoverCountry(name)}
onMouseLeave={()=>setHoverCountry("")}
onClick={()=>setCountry(name)}
style={{
default:{fill:"#1f2937",outline:"none"},
hover:{fill:"#facc15",outline:"none",cursor:"pointer"},
pressed:{fill:"#f59e0b",outline:"none"}
}}
/>

)

})
}

</Geographies>

</ComposableMap>

</div>

{/* COUNTRY VISA CARDS */}

<div className="grid md:grid-cols-3 gap-8">

{countries.map((c,i)=>(

<div
key={i}
onClick={()=>setCountry(c)}
className="cursor-pointer bg-white/5 p-6 rounded-2xl border border-gray-700 hover:border-yellow-400"
>

<h3 className="text-xl font-bold text-yellow-400">
{c}
</h3>

<p className="text-gray-300 mt-2">
{visaInfo[c]}
</p>

</div>

))}

</div>

{/* PASSPORT OCR */}

<div className="bg-white/5 p-8 rounded-3xl">

<h2 className="text-2xl text-yellow-400 mb-4">
Passport OCR Scanner
</h2>

<input
type="file"
onChange={(e)=>scanPassport(e.target.files[0])}
/>

<pre className="text-gray-400 mt-4 max-h-40 overflow-auto">
{passportText}
</pre>

<div className="mt-4 text-green-400 space-y-1">

<p>Name: {passportData.name}</p>
<p>Passport Number: {passportData.number}</p>
<p>Expiry: {passportData.expiry}</p>

</div>

</div>

{/* AI VISA PREDICTOR */}

<div className="bg-white/5 p-8 rounded-3xl">

<h2 className="text-2xl text-yellow-400 mb-6">
AI Visa Approval Predictor
</h2>

<div className="grid md:grid-cols-3 gap-6">

<input
type="number"
placeholder="Monthly Income"
value={income}
onChange={(e)=>setIncome(e.target.value)}
className="bg-black border border-gray-700 p-3 rounded-xl"
/>

<input
type="number"
placeholder="Travel History (countries)"
value={travelHistory}
onChange={(e)=>setTravelHistory(e.target.value)}
className="bg-black border border-gray-700 p-3 rounded-xl"
/>

<select
value={documents}
onChange={(e)=>setDocuments(e.target.value)}
className="bg-black border border-gray-700 p-3 rounded-xl"
>

<option value="">Documents</option>
<option value="complete">Complete</option>
<option value="partial">Partial</option>

</select>

</div>

<button
onClick={predictVisa}
className="mt-6 bg-purple-500 px-6 py-2 rounded-xl"
>
Predict Approval
</button>

<p className="mt-4 text-green-400">
Approval Probability: {probability}%
</p>

</div>

{/* APPROVAL CHART */}

<div className="bg-white/5 p-8 rounded-3xl">

<h2 className="text-2xl text-yellow-400 mb-6">
Visa Approval Probability
</h2>

<Bar data={chartData}/>

</div>

{/* EMBASSY SLOT */}

<div className="bg-white/5 p-8 rounded-3xl">

<h2 className="text-2xl text-yellow-400 mb-4">
Embassy Appointment
</h2>

<select
value={slot}
onChange={(e)=>setSlot(e.target.value)}
className="bg-black border border-gray-700 p-3 rounded-xl w-full"
>

<option>Select Slot</option>

{slots.map((s,i)=>(
<option key={i}>{s}</option>
))}

</select>

<button
onClick={bookVisa}
className="mt-4 bg-green-500 px-6 py-2 rounded-xl"
>
Submit Visa Application
</button>

<button
onClick={downloadPDF}
className="mt-4 ml-4 bg-yellow-400 text-black px-6 py-2 rounded-xl"
>
Download PDF
</button>

</div>

{/* USER APPLICATIONS */}

<div className="bg-white/5 p-8 rounded-3xl">

<h2 className="text-2xl text-yellow-400 mb-6">
My Visa Applications
</h2>

{applications.length===0 ?

<p className="text-gray-400">No applications yet</p>

:

applications.map(app=>(

<div
key={app.id}
className="border border-gray-700 p-4 rounded-xl flex justify-between mb-3"
>

<span>{app.country}</span>

<span className="text-green-400">{app.slot}</span>

</div>

))

}

</div>

</div>

</div>

)

}

export default Visa