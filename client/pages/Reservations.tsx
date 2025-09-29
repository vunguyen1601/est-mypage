import { Shell } from "@/components/Shell";
import { AppData } from "@/data/appData";
import { Link } from "react-router-dom";

export default function Reservations() {
  return (
    <Shell>
      <div className="border border-neutral-200 divide-y">
        {AppData.reservations.map(r => (
          <div key={r.id} className="px-4 py-3 flex items-center justify-between">
            <div>
              <div className="font-medium">{r.date} {r.time}</div>
              <div className="text-sm text-neutral-500">{r.store} / {r.course}</div>
            </div>
            <div className="flex gap-2">
              <Link to={`/reservations/${r.id}`} className="h-10 px-3 bg-neutral-200 text-neutral-800 flex items-center">詳細</Link>
              <Link to="/reserve/form" className="h-10 px-3 bg-neutral-200 text-neutral-800 flex items-center">変更</Link>
              <Link to="/reserve/current" className="h-10 px-3 bg-neutral-200 text-neutral-800 flex items-center">キャンセル</Link>
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}
