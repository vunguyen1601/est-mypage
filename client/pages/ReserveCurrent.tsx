import { Shell } from "@/components/Shell";
import { AppData } from "@/data/appData";
import { Link } from "react-router-dom";

export default function ReserveCurrent() {
  const r = AppData.currentReservation;
  const store = AppData.store;
  return (
    <Shell>
      <div className="bg-[#E91E63] text-white h-11 flex items-center px-4">現在のご予約</div>
      <div className="mt-3 border border-[#E91E63] p-4 space-y-3">
        <table className="w-full text-sm border border-neutral-200">
          <tbody>
            {[
              ['日付', r.date],
              ['時間', r.time],
              ['店舗', store.name],
              ['コース', r.course],
            ].map(([k,v]) => (
              <tr key={k as string} className="border-t"><td className="w-1/3 bg-neutral-50 px-3 py-2">{k}</td><td className="px-3 py-2">{v as any}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="text-sm">
          <div>前日18:00までにご連絡ください。以降のキャンセルはお電話にて承ります。</div>
          <div className="mt-2">XXX-XXX-XXXX</div>
          <div className="text-neutral-500">エルセーヌ 新宿店</div>
        </div>
      </div>
      <Link to="/reserve/cancelled" className="mt-4 w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">キャンセル</Link>
    </Shell>
  );
}
