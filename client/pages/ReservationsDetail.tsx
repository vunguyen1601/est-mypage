import { Shell } from "@/components/Shell";
import { AppData } from "@/data/appData";
import { useParams, Link } from "react-router-dom";

export default function ReservationsDetail() {
  const { id } = useParams();
  const r = AppData.reservations.find(x=> x.id === id) || AppData.reservations[0];
  return (
    <Shell>
      <table className="w-full text-sm border border-neutral-200">
        <tbody>
          {[
            ['予約ID', r.id],
            ['日付', r.date],
            ['時間', r.time],
            ['店舗', r.store],
            ['コース', r.course],
            ['ステータス', r.status],
          ].map(([k,v]) => (
            <tr key={k as string} className="border-t"><td className="w-1/3 bg-neutral-50 px-3 py-2">{k}</td><td className="px-3 py-2">{v as any}</td></tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex gap-2">
        <Link to="/reserve/current" className="flex-1 h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">変更/キャンセル</Link>
        <Link to="/reservations" className="flex-1 h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">戻る</Link>
      </div>
    </Shell>
  );
}
