"use client";
import { useState } from "react";

export default function Vpn() {
  const [enabled, setEnabled] = useState(false);

  function toggleVPN() {
    setEnabled(!enabled);
    // TODO: Call backend to route through Tor proxy when enabled
    console.log("VPN/Tor mode:", !enabled ? "ENABLED" : "DISABLED");
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-3xl text-cyan-400 font-bold mb-6">Stealth Mode</h1>
      <button
        onClick={toggleVPN}
        className={`px-6 py-3 rounded ${enabled ? "bg-green-400" : "bg-red-400"} text-black font-semibold`}
      >
        {enabled ? "Disable VPN/Tor" : "Enable VPN/Tor"}
      </button>
      <p className="mt-4 text-gray-300">
        Current status: {enabled ? "🟢 ON" : "🔴 OFF"}
      </p>
    </div>
  );
}