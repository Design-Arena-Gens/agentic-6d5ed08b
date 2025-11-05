"use client";
import { useEffect, useState } from "react";

type Entry = { date: string; tasks: number; earnings: number };

export default function Tracker() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [date, setDate] = useState<string>(()=>new Date().toISOString().slice(0,10));
  const [tasks, setTasks] = useState(0);
  const [earnings, setEarnings] = useState(0);

  useEffect(() => { try {
    const saved = localStorage.getItem("tracker");
    if (saved) setEntries(JSON.parse(saved));
  } catch {} }, []);

  useEffect(() => { try { localStorage.setItem("tracker", JSON.stringify(entries)); } catch {} }, [entries]);

  const total = entries.reduce((s,e)=>s+e.earnings,0);

  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-4 gap-3 items-end">
        <L label="Date">
          <input type="date" className="input" value={date} onChange={e=>setDate(e.target.value)} />
        </L>
        <L label="Tasks Done">
          <input type="number" className="input" value={tasks} onChange={e=>setTasks(Number(e.target.value)||0)} />
        </L>
        <L label="Earnings (USD)">
          <input type="number" className="input" value={earnings} onChange={e=>setEarnings(Number(e.target.value)||0)} />
        </L>
        <button className="px-3 py-2 rounded-md bg-brand-600 text-white" onClick={add}>Add</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2">Date</th>
              <th>Tasks</th>
              <th>Earnings</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e, i)=> (
              <tr key={i} className="border-b last:border-0">
                <td className="py-2">{e.date}</td>
                <td>{e.tasks}</td>
                <td>${e.earnings.toFixed(2)}</td>
                <td><button className="text-red-600" onClick={()=>remove(i)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-right font-semibold">Month Total: ${total.toFixed(2)}</div>

      <style jsx global>{`
        .input { @apply border rounded-md px-2 py-1 w-full; }
      `}</style>
    </div>
  );

  function add(){
    if(!date) return;
    setEntries(e=>[...e,{ date, tasks, earnings }]);
  }
  function remove(index: number){
    setEntries(e=>e.filter((_,i)=>i!==index));
  }
}

function L({ label, children }: { label: string, children: React.ReactNode }){
  return (
    <label className="text-sm">
      <div className="text-gray-600 mb-1">{label}</div>
      {children}
    </label>
  );
}
