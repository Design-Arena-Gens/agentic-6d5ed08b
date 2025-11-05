"use client";
import { useEffect, useMemo, useState } from "react";

type Scenario = {
  label: string;
  tasksPerHour: number;
  acceptanceRate: number; // 0..1
  payPerTaskUSD: number;
};

const presets: Scenario[] = [
  { label: "User Testing", tasksPerHour: 2.5, acceptanceRate: 0.7, payPerTaskUSD: 10 },
  { label: "UHRS/Toloka", tasksPerHour: 18, acceptanceRate: 0.9, payPerTaskUSD: 0.12 },
  { label: "Transcription (short)", tasksPerHour: 6, acceptanceRate: 0.85, payPerTaskUSD: 1.2 },
];

export default function Estimator() {
  const [days, setDays] = useState(26);
  const [hoursPerDay, setHoursPerDay] = useState(4);
  const [rows, setRows] = useState(presets);

  const total = useMemo(() => {
    const perDay = rows.reduce((sum, r) => {
      const acceptedPerHour = r.tasksPerHour * r.acceptanceRate;
      const perHour = acceptedPerHour * r.payPerTaskUSD;
      return sum + perHour;
    }, 0);
    return perDay * hoursPerDay * days;
  }, [rows, hoursPerDay, days]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("estimatorRows");
      if (saved) setRows(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem("estimatorRows", JSON.stringify(rows)); } catch {}
  }, [rows]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 items-end">
        <Labeled label="Days/Month">
          <input type="number" className="input" value={days} onChange={e=>setDays(Number(e.target.value)||0)} />
        </Labeled>
        <Labeled label="Hours/Day">
          <input type="number" className="input" value={hoursPerDay} onChange={e=>setHoursPerDay(Number(e.target.value)||0)} />
        </Labeled>
        <div className="ml-auto text-right">
          <div className="text-sm text-gray-500">Estimate (USD)</div>
          <div className="text-2xl font-bold">${total.toFixed(0)}</div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2">Stream</th>
              <th>Tasks/hr</th>
              <th>Accept%</th>
              <th>Pay/Task</th>
              <th>Per hr</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const perHour = r.tasksPerHour * r.acceptanceRate * r.payPerTaskUSD;
              return (
                <tr key={i} className="border-b last:border-0">
                  <td className="py-2">
                    <input className="input" value={r.label} onChange={e=>update(i,{ label: e.target.value })} />
                  </td>
                  <td>
                    <input type="number" className="input" value={r.tasksPerHour}
                      onChange={e=>update(i,{ tasksPerHour: num(e.target.value) })} />
                  </td>
                  <td>
                    <input type="number" className="input" value={r.acceptanceRate*100}
                      onChange={e=>update(i,{ acceptanceRate: num(e.target.value)/100 })} />
                  </td>
                  <td>
                    <input type="number" className="input" value={r.payPerTaskUSD}
                      onChange={e=>update(i,{ payPerTaskUSD: num(e.target.value) })} />
                  </td>
                  <td className="font-semibold">${perHour.toFixed(2)}</td>
                  <td>
                    <button className="text-red-600" onClick={()=>remove(i)}>Remove</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="flex gap-2">
        <button className="px-3 py-2 rounded-md bg-brand-600 text-white" onClick={addRow}>Add Stream</button>
        <button className="px-3 py-2 rounded-md border" onClick={()=>setRows(presets)}>Reset</button>
      </div>

      <style jsx global>{`
        .input { @apply border rounded-md px-2 py-1 w-full max-w-[140px]; }
      `}</style>
    </div>
  );

  function update(index: number, partial: Partial<Scenario>) {
    setRows(r => r.map((row, i) => i===index ? { ...row, ...partial } : row));
  }
  function remove(index: number) {
    setRows(r => r.filter((_, i) => i!==index));
  }
  function addRow() {
    setRows(r => [...r, { label: "New Stream", tasksPerHour: 5, acceptanceRate: 0.8, payPerTaskUSD: 1 }]);
  }
  function num(v: string){
    const n = Number(v); return Number.isFinite(n) ? n : 0;
  }
}
