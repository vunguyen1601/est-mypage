import { Header } from "@/components/header/Header";
import { BottomNav } from "@/components/nav/BottomNav";
import { AppData } from "@/data/appData";

export default function ReserveCurrent() {
  const r = AppData.currentReservation;
  const store = AppData.store;
  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
        <div className="bg-[#E91E63] text-white h-11 flex items-center px-4 font-semibold">現在のご予約</div>
        <table className="w-full text-sm border border-neutral-200 mt-3">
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
        <div className="mt-3 border border-[#E91E63] rounded p-4">
          <div className="text-[14px] text-[#555]">前日18:00までにご連絡ください。以降のキャンセルはお電話にて承ります。</div>
          <div className="mt-2 text-[16px] font-bold">XXX-XXX-XXXX</div>
          <div className="text-[13px] text-neutral-500">エルセーヌ 新宿店</div>
        </div>
        <a href="/reserve/cancelled" className="mt-4 w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">キャンセル</a>
      </main>
      <BottomNav />
    </div>
  );
}
