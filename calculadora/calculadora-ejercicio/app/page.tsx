"use client";

import { useState } from "react";
import { calculateExercise, type ExerciseResult } from "../lib/calculadora-ejercicio";

export default function Page() {
  const [hours, setHours] = useState("3, 0, 2, 4.5, 0, 3, 1");
  const [target, setTarget] = useState("2");
  const [result, setResult] = useState<ExerciseResult | null>(null);

  const handleCalculate = () => {
    const hoursArray = hours.split(",").map((h) => parseFloat(h.trim()));
    const targetNum = parseFloat(target);
    setResult(calculateExercise(hoursArray, targetNum));
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-md mx-auto space-y-6">
        <h1 className="text-2xl font-bold">Calculadora de Ejercicio</h1>

        <div className="space-y-4">
          <div>
            <label className="block text-sm text-zinc-400 mb-1">
              Horas por día 
            </label>
            <input
              type="text"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="w-full p-2 bg-zinc-800 rounded border border-zinc-700"
            />
          </div>

          <div>
            <label className="block text-sm text-zinc-400 mb-1">
              Objetivo (horas/día)
            </label>
            <input
              type="number"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="w-full p-2 bg-zinc-800 rounded border border-zinc-700"
            />
          </div>

          <button
            onClick={handleCalculate}
            className="w-full bg-blue-600 hover:bg-blue-700 p-2 rounded font-medium"
          >
            Calcular
          </button>
        </div>

        {result && (
          <pre className="bg-zinc-900 p-4 rounded text-sm overflow-x-auto">
{JSON.stringify(result, null, 2)}
          </pre>
        )}
      </div>
    </main>
  );
}
