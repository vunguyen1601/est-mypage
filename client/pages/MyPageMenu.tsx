import { Shell } from "@/components/Shell";
import { Link } from "react-router-dom";
import { AppData } from "@/data/appData";

export default function MyPageMenu() {
  const r = AppData.currentReservation;
  const store = AppData.store;
  return (
    <Shell>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <Link to="/reserve/select" className="flex-1 h-12 bg-primary text-white rounded-none flex items-center justify-center mr-3">予約する</Link>
          <Link to="/reservations" className="flex-1 h-12 bg-primary text-white rounded-none flex items-center justify-center">予約履歴</Link>
        </div>
        <section className="border border-primary p-4 space-y-3">
          <h2 className="text-primary font-semibold">現在のご予約</h2>
          <div className="grid grid-cols-2 gap-y-2 text-sm">
            <div className="text-neutral-500">日付</div><div>{r.date}</div>
            <div className="text-neutral-500">時間</div><div>{r.time}</div>
            <div className="text-neutral-500">店舗</div><div>{store.name}</div>
            <div className="text-neutral-500">コース</div><div>{r.course}</div>
          </div>
          <div className="flex gap-3">
            <Link to="/reserve/current" className="flex-1 h-12 bg-neutral-300 text-neutral-900 rounded-none flex items-center justify-center">変更</Link>
            <Link to="/mypage" className="flex-1 h-12 bg-neutral-200 text-neutral-800 rounded-none flex items-center justify-center">キャンセル</Link>
          </div>
        </section>
        <div className="divide-y border border-neutral-200">
          {[
            { label: "会員カード", to: "/member-card" },
            { label: "お客様情報", to: "/profile" },
            { label: "Q&A", to: "#" },
            { label: "会員サイトについて", to: "#" },
            { label: "プライバシーステートメント", to: "#" },
            { label: "個人情報保護について", to: "#" },
          ].map((item) => (
            <Link key={item.label} to={item.to} className="h-14 px-4 flex items-center justify-between hover:bg-neutral-50">
              <span>{item.label}</span>
              <span className="text-neutral-400">›</span>
            </Link>
          ))}
        </div>
      </div>
    </Shell>
  );
}
