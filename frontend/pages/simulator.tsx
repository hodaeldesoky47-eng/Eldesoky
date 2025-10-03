import { useMemo, useState } from 'react';

function simulateBiology(gravity: number, radiation: number){
  const growth = Math.max(0, 1 - Math.abs(gravity - 1) * 0.3 - radiation * 0.2);
  const dnaDamage = Math.max(0, radiation * 0.6 + Math.abs(gravity - 1) * 0.1);
  return { growth: Number(growth.toFixed(3)), dnaDamage: Number(dnaDamage.toFixed(3)) };
}

export default function Simulator(){
  const [gravity, setGravity] = useState(1);
  const [radiation, setRadiation] = useState(0.1);
  const result = useMemo(()=>simulateBiology(gravity, radiation), [gravity, radiation]);
  return (
    <main className="min-h-screen bg-space text-white p-8">
      <h1 className="text-3xl mb-4">Experiment Simulator</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-cosmic p-6 rounded">
          <label className="block">Gravity: {gravity.toFixed(2)}g</label>
          <input type="range" min={0} max={2} step={0.01} value={gravity} onChange={e=>setGravity(parseFloat(e.target.value))} />
          <label className="block mt-4">Radiation: {radiation.toFixed(2)} Sv</label>
          <input type="range" min={0} max={2} step={0.01} value={radiation} onChange={e=>setRadiation(parseFloat(e.target.value))} />
        </div>
        <div className="bg-cosmic p-6 rounded">
          <h3 className="font-bold">Results</h3>
          <p>Growth factor: {result.growth}</p>
          <p>DNA Damage index: {result.dnaDamage}</p>
        </div>
      </div>
    </main>
  );
}



