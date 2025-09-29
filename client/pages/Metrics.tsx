import { Shell } from "@/components/Shell";
import { AppData } from "@/data/appData";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Metrics() {
  const [metric, setMetric] = useState(AppData.metricsTimeseries.options[0]);
  const [date, setDate] = useState("");
  const [scale, setScale] = useState("auto");
  return (
    <Shell>
      <section className="border border-primary">
        <div className="bg-primary text-white h-11 flex items-center px-4">{AppData.metricsLatest.date}</div>
        <div className="p-4 space-y-3">
          <div className="w-full aspect-square border border-dashed border-neutral-300 flex items-center justify-center text-neutral-400">RADAR</div>
          <table className="w-full text-sm border border-neutral-200">
            <tbody>
              {AppData.metricsLatest.table.map((row)=> (
                <tr key={row.label} className="border-t"><td className="w-1/2 bg-neutral-50 px-3 py-2">{row.label}</td><td className="px-3 py-2">{row.value}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-4 flex gap-2 text-sm">
        <select value={metric} onChange={(e)=>setMetric(e.target.value)} className="flex-1 h-10 px-2 border border-neutral-300">
          {AppData.metricsTimeseries.options.map(o=> <option key={o} value={o}>{o}</option>)}
        </select>
        <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} className="flex-1 h-10 px-2 border border-neutral-300" />
        <select value={scale} onChange={(e)=>setScale(e.target.value)} className="flex-1 h-10 px-2 border border-neutral-300">
          {['auto','x1','x2'].map(s=> <option key={s}>{s}</option>)}
        </select>
        <button className="h-10 px-4 bg-neutral-200 text-neutral-800">検索</button>
      </div>

      <div className="mt-3 h-48 w-full border border-dashed border-neutral-300 flex items-center justify-center text-neutral-400">CHART</div>
      <div className="mt-3 h-20 w-full border border-dashed border-neutral-300 flex items-center justify-center text-neutral-400">BANNER</div>
      <div className="mt-3 flex justify-end">
        <Link to="/member-card" className="h-8 px-3 bg-neutral-200 text-neutral-800 flex items-center">会員証</Link>
      </div>
    </Shell>
  );
}
