import { Link } from "react-router-dom";
import { Shell } from "@/components/Shell";
import { AppData } from "@/data/appData";

export default function MyPage() {
  const r = AppData.currentReservation;
  const store = AppData.store;
  return (
    <Shell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Link to="/reserve/select" className="flex-1 h-14 bg-primary text-white rounded-none flex items-center justify-center mr-3">予約する</Link>
          <Link to="/reservations" className="flex-1 h-14 bg-primary text-white rounded-none flex items-center justify-center">予約履歴</Link>
        </div>

        <section className="border border-primary p-4">
          <h2 className="text-primary font-semibold mb-3">現在のご予約</h2>
          <div className="grid grid-cols-2 gap-y-2 text-sm">
            <div className="text-neutral-500">日付</div><div>{r.date}</div>
            <div className="text-neutral-500">時間</div><div>{r.time}</div>
            <div className="text-neutral-500">店舗</div><div>{store.name}</div>
            <div className="text-neutral-500">コース</div><div>{r.course}</div>
          </div>
          <div className="mt-3 border-t pt-3 text-sm flex items-center justify-between">
            <div className="text-neutral-500">電話</div>
            <div className="font-semibold">{store.phone}</div>
          </div>
          <Link to="/mypage/menu" className="mt-4 w-full h-12 bg-neutral-200 text-neutral-800 rounded-none flex items-center justify-center">変更またはキャンセル</Link>
        </section>

        <section className="space-y-3">
          <div className="border border-primary">
            <div className="bg-primary text-white h-11 flex items-center px-4">エルセーヌメソッド</div>
            <div className="p-4">
              <div className="w-full aspect-square border border-dashed border-neutral-300 flex items-center justify-center text-neutral-400">RADAR</div>
              <Link to="/metrics" className="mt-4 w-full h-12 bg-neutral-200 text-neutral-800 rounded-none flex items-center justify-center">保存変化グラフを見る</Link>
            </div>
          </div>
          <div className="w-full h-24 border border-dashed border-neutral-300 flex items-center justify-center text-neutral-400">BANNER</div>
        </section>
      </div>
    </Shell>
  );
}
