"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";

const DiceScene = dynamic(() => import("./DiceScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] md:h-[500px] rounded-xl border border-white/5 bg-[#060a10] flex items-center justify-center">
      <div className="text-center space-y-3">
        <div className="w-8 h-8 border-2 border-cyan-holo/30 border-t-cyan-holo rounded-full animate-spin mx-auto" />
        <p className="text-xs font-mono text-muted">Carregando motor 3D...</p>
      </div>
    </div>
  ),
});

const DICE_TYPES = [
  { label: "d4", sides: 4 },
  { label: "d6", sides: 6 },
  { label: "d8", sides: 8 },
  { label: "d10", sides: 10 },
  { label: "d12", sides: 12 },
  { label: "d20", sides: 20 },
  { label: "d100", sides: 100 },
];

interface RollEntry {
  id: number;
  dice: string;
  result: number;
  timestamp: Date;
}

export default function DiceRoller() {
  const [throwTrigger, setThrowTrigger] = useState(0);
  const [lastResult, setLastResult] = useState<number | null>(null);
  const [history, setHistory] = useState<RollEntry[]>([]);
  const [selectedDice, setSelectedDice] = useState("d6");
  const [rolling, setRolling] = useState(false);

  const handleResult = useCallback((value: number) => {
    setLastResult(value);
    setRolling(false);
    setHistory((prev) => [
      {
        id: Date.now(),
        dice: selectedDice,
        result: value,
        timestamp: new Date(),
      },
      ...prev.slice(0, 19),
    ]);
  }, [selectedDice]);

  const handleRoll = useCallback(() => {
    setRolling(true);
    setLastResult(null);
    setThrowTrigger((prev) => prev + 1);
  }, []);

  return (
    <div className="space-y-6">
      <DiceScene onResult={handleResult} throwTrigger={throwTrigger} />

      {/* Controls */}
      <div className="flex flex-col items-center gap-4">
        {/* Dice type selector */}
        <div className="flex flex-wrap justify-center gap-2">
          {DICE_TYPES.map((d) => (
            <button
              key={d.label}
              onClick={() => setSelectedDice(d.label)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                selectedDice === d.label
                  ? "bg-crimson text-white shadow-[0_0_12px_rgba(208,20,82,0.4)]"
                  : "bg-stroke/30 text-muted hover:text-white hover:bg-stroke/50"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        {/* Roll button */}
        <button
          onClick={handleRoll}
          disabled={rolling}
          className="relative group cursor-pointer px-10 py-4 rounded-xl font-display font-bold text-lg tracking-wider transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-crimson to-cyan-holo opacity-80 group-hover:opacity-100 transition-opacity" />
          <span className="relative z-10 text-white">
            {rolling ? "ROLANDO..." : "ROLAR DADO"}
          </span>
        </button>

        {/* Result display */}
        {lastResult !== null && !rolling && (
          <div className="text-center animate-in fade-in zoom-in duration-300">
            <p className="text-xs font-mono text-muted uppercase tracking-wider mb-1">Resultado</p>
            <p className="text-6xl font-display font-black text-white">
              {lastResult}
            </p>
            <p className="text-xs font-mono text-cyan-holo mt-1">{selectedDice}</p>
          </div>
        )}
      </div>

      {/* History */}
      {history.length > 0 && (
        <div className="mt-8">
          <p className="text-xs font-mono uppercase tracking-wider text-cyan-holo mb-3">
            Historico de Rolagens
          </p>
          <div className="flex flex-wrap gap-2">
            {history.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-stroke/20 border border-white/5"
              >
                <span className="text-[10px] font-mono text-muted">{entry.dice}</span>
                <span className="text-sm font-display font-bold text-white">{entry.result}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
