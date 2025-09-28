"use client";
import { useState } from "react";

const schemaFunctions = [
  { id: "greyScanner", name: "Grey Zone Scanner", desc: "Scan deep web/public data for signals" },
  { id: "profitHunter", name: "Profit Hunter", desc: "Track high-return patterns" },
  { id: "ghostMode", name: "Ghost Mode", desc: "Hide Wolf’s movements" },
  { id: "taskLoop", name: "Task Looper", desc: "Automate repetitive workflows" },
];

export default function Functions() {
  const [active, setActive] = useState<{[key:string]:boolean}>({});

  function toggle(id: string) {
    setActive((prev) => ({ ...prev, [id]: !prev[id] }));
    // TODO: Hook into backend call to activate/deactivate function
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl text-cyan-400 font-bold mb-6">Wolf Functions</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {schemaFunctions.map((f) => (
          <div key={f.id} className="bg-gray-900 p-6 rounded-lg shadow hover:shadow-cyan-400/30 transition">
            <h2 className="text-xl text-pink-400 font-semibold mb-2">{f.name}</h2>
            <p className="text-gray-300 mb-4">{f.desc}</p>
            <button
              onClick={() => toggle(f.id)}
              className={`px-4 py-2 rounded ${active[f.id] ? "bg-green-400" : "bg-red-400"} text-black font-bold`}
            >
              {active[f.id] ? "ON" : "OFF"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}