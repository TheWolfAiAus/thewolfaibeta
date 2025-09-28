"use client";
import Draggable from "react-draggable";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [widgets] = useState([
    { id: 1, title: "Login", content: "Access The Wolf", link: "/signin" },
    { id: 2, title: "Wallet", content: "Connect Phantom wallet", link: "/wallet" },
    { id: 3, title: "VPN/Tor", content: "Enable stealth mode", link: "/vpn" },
    { id: 4, title: "Wolf Functions", content: "Toggle schemas", link: "/functions" },
  ]);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <h1 className="text-5xl text-center pt-10 font-bold text-cyan-400">🐺 The Wolf</h1>
      <p className="text-center text-gray-400 mb-10">Drag, drop, and unleash.</p>

      <div className="flex flex-wrap gap-6 justify-center">
        {widgets.map((w) => (
          <Draggable key={w.id}>
            <div className="bg-gray-900 rounded-lg shadow-lg p-6 w-64 cursor-move hover:shadow-cyan-400/40 transition">
              <h2 className="text-xl text-pink-400 font-semibold">{w.title}</h2>
              <p className="text-gray-300 mb-4">{w.content}</p>
              <Link href={w.link} className="px-3 py-2 bg-cyan-400 text-black rounded hover:bg-pink-500 transition">
                Open
              </Link>
            </div>
          </Draggable>
        ))}
      </div>
    </div>
  );
}