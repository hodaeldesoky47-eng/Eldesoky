import { useEffect, useState } from 'react';

export default function Explorer(){
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => { fetch('http://localhost:4000/api/publications').then(r=>r.json()).then(setItems).catch(()=>{}); }, []);
  return (
    <main className="min-h-screen bg-space text-white p-8">
      <h1 className="text-3xl mb-4">Knowledge Explorer</h1>
      <input className="text-black p-2 rounded mb-4" placeholder="Search" />
      <ul className="space-y-3">
        {items.map(p => (
          <li key={p.id} className="bg-cosmic p-4 rounded">
            <h3 className="font-bold">{p.title}</h3>
            <p className="opacity-80">{p.abstract}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}



