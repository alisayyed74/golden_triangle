import React, { useState, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";
import jsPDF from "jspdf";

function Insurance() {

  const [days, setDays] = useState(5);
  const [travelers, setTravelers] = useState(1);
  const [price, setPrice] = useState(0);
  const [policies, setPolicies] = useState([]);
  const [claims, setClaims] = useState([]);
  const [predictPrice, setPredictPrice] = useState(0);

  // AI price predictor
  useEffect(() => {
    const base = 120;
    const aiFactor = Math.random() * 1.2 + 0.8;
    const total = base * days * travelers * aiFactor;
    setPredictPrice(Math.round(total));
  }, [days, travelers]);

  // real price
  useEffect(() => {
    const total = 120 * days * travelers;
    setPrice(total);
  }, [days, travelers]);

  // load policies
  useEffect(() => {
    const saved = localStorage.getItem("policies");
    if (saved) setPolicies(JSON.parse(saved));

    const savedClaims = localStorage.getItem("claims");
    if (savedClaims) setClaims(JSON.parse(savedClaims));
  }, []);

  // buy insurance
  const buyInsurance = () => {

    const policy = {
      id: Date.now(),
      days,
      travelers,
      price
    };

    const updated = [...policies, policy];

    setPolicies(updated);

    localStorage.setItem("policies", JSON.stringify(updated));

    alert("Insurance Purchased Successfully!");
  };

  // claim insurance
  const fileClaim = (policyId) => {

    const claim = {
      id: Date.now(),
      policyId,
      status: "Pending"
    };

    const updated = [...claims, claim];

    setClaims(updated);

    localStorage.setItem("claims", JSON.stringify(updated));

    alert("Claim Submitted!");
  };

  // PDF download
  const downloadPDF = (policy) => {

    const doc = new jsPDF();

    doc.text("Travel Insurance Policy", 20, 20);
    doc.text(`Policy ID: ${policy.id}`, 20, 40);
    doc.text(`Travelers: ${policy.travelers}`, 20, 50);
    doc.text(`Days: ${policy.days}`, 20, 60);
    doc.text(`Price: ₹${policy.price}`, 20, 70);

    doc.save("insurance_policy.pdf");
  };

  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-20 px-6">

      <div className="max-w-6xl mx-auto space-y-12">

        {/* TITLE */}

        <h1 className="text-4xl font-bold text-yellow-400 text-center">
          Travel Insurance Protection
        </h1>

        {/* CALCULATOR */}

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10">

          <h2 className="text-2xl font-bold text-yellow-400 mb-6">
            Insurance Price Calculator
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <input
              type="number"
              value={days}
              onChange={(e)=>setDays(Number(e.target.value))}
              className="bg-black border border-gray-700 p-3 rounded-xl"
              placeholder="Trip Days"
            />

            <input
              type="number"
              value={travelers}
              onChange={(e)=>setTravelers(Number(e.target.value))}
              className="bg-black border border-gray-700 p-3 rounded-xl"
              placeholder="Travelers"
            />

          </div>

          <div className="mt-6 text-center space-y-2">

            <p className="text-green-400 text-xl">
              Estimated Price: ₹{price}
            </p>

            <p className="text-blue-400">
              🤖 AI Predicted Price: ₹{predictPrice}
            </p>

          </div>

          <button
            onClick={buyInsurance}
            className="w-full mt-6 bg-yellow-400 text-black py-3 rounded-xl hover:scale-105 transition"
          >
            Buy Insurance
          </button>

        </div>

        {/* PLANS */}

        <div className="grid md:grid-cols-3 gap-8">

          {[
            {name:"Basic",price:499},
            {name:"Premium",price:999},
            {name:"Elite",price:1499}
          ].map(plan => (

            <div
              key={plan.name}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 hover:scale-105 transition"
            >

              <h3 className="text-xl text-yellow-400 font-bold">
                {plan.name} Plan
              </h3>

              <p className="mt-4 text-green-400 text-lg">
                ₹{plan.price}
              </p>

            </div>

          ))}

        </div>

        {/* USER POLICIES */}

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

          <h2 className="text-2xl text-yellow-400 font-bold mb-6">
            My Policies
          </h2>

          {policies.length === 0 ? (
            <p className="text-gray-400">
              No policies purchased yet.
            </p>
          ) : (

            <div className="space-y-6">

              {policies.map(p => (

                <div
                  key={p.id}
                  className="bg-black border border-gray-700 p-6 rounded-xl space-y-4"
                >

                  <div className="flex justify-between">

                    <span>
                      {p.travelers} Traveler • {p.days} Days
                    </span>

                    <span className="text-green-400">
                      ₹{p.price}
                    </span>

                  </div>

                  {/* QR CODE */}

                  <QRCodeCanvas
                    value={`Policy-${p.id}`}
                    size={80}
                  />

                  {/* ACTION BUTTONS */}

                  <div className="flex gap-4">

                    <button
                      onClick={()=>downloadPDF(p)}
                      className="bg-blue-500 px-4 py-2 rounded-lg"
                    >
                      Download PDF
                    </button>

                    <button
                      onClick={()=>fileClaim(p.id)}
                      className="bg-red-500 px-4 py-2 rounded-lg"
                    >
                      Claim
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

        {/* CLAIM STATUS */}

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

          <h2 className="text-2xl text-yellow-400 mb-6 font-bold">
            Claim Status
          </h2>

          {claims.length === 0 ? (
            <p className="text-gray-400">
              No claims filed.
            </p>
          ) : (

            <div className="space-y-3">

              {claims.map(c => (

                <div
                  key={c.id}
                  className="bg-black border border-gray-700 p-4 rounded-lg flex justify-between"
                >

                  <span>Policy #{c.policyId}</span>

                  <span className="text-yellow-400">
                    {c.status}
                  </span>

                </div>

              ))}

            </div>

          )}

        </div>

        {/* PAYMENT */}

        <div className="text-center">

          <button className="bg-green-500 px-8 py-3 rounded-xl hover:scale-105 transition">
            Pay with Razorpay
          </button>

        </div>

      </div>

    </div>
  );
}

export default Insurance;