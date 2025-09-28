"use client";
import { useState } from "react";

export default function Wallet() {
  const [address, setAddress] = useState<string | null>(null);

  async function connectPhantom() {
    const anyWin: any = window;
    if (!anyWin.solana || !anyWin.solana.isPhantom) {
      alert("Phantom wallet not found. Please install it.");
      return;
    }
    try {
      const resp = await anyWin.solana.connect();
      setAddress(resp.publicKey.toString());
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-3xl text-cyan-400 font-bold mb-6">Connect Phantom</h1>
      {address ? (
        <p className="text-green-400">Connected: {address}</p>
      ) : (
        <button
          onClick={connectPhantom}
          className="px-4 py-2 bg-pink-400 text-black rounded hover:bg-cyan-400 transition"
        >
          Connect Phantom
        </button>
      )}
    </div>
  );
}