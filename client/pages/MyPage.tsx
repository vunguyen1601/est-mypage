import { Header } from "@/components/header/Header";
import { BottomNav } from "@/components/nav/BottomNav";
import RadarCard from "@/components/RadarCard";
import { AppData } from "@/data/appData";

const BANNER_IMG = "https://bizweb.dktcdn.net/thumb/grande/100/492/521/themes/917689/assets/slider_1.jpg?1753858437952";

export default function MyPage() {
  const r = AppData.currentReservation;
  const store = AppData.store;
  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <a href="/reserve/select" className="flex-1 h-14 bg-primary text-white rounded-none flex items-center justify-center mr-3">予約する</a>
            <a href="/reserve/current" className="flex-1 h-14 bg-primary text-white rounded-none flex items-center justify-center">予約履歴</a>
          </div>

          <section className="border border-neutral-200">
            <div className="bg-[#E91E63] text-white h-11 flex items-center px-4 font-semibold">現在のご予約</div>
            <div className="p-4">
              <div className="grid grid-cols-2 gap-y-2 text-sm">
                <div className="text-neutral-500">日付</div><div>{r.date}</div>
                <div className="text-neutral-500">時間</div><div>{r.time}</div>
                <div className="text-neutral-500">店舗</div><div>{store.name}</div>
                <div className="text-neutral-500">コース</div><div>{r.course}</div>
              </div>
              <a href="/reserve/current" className="mt-4 w-full h-12 bg-neutral-200 text-neutral-800 rounded-none flex items-center justify-center">変更またはキャンセル</a>
            </div>
          </section>

          <section className="space-y-3">
            <RadarCard mock={AppData} title="エルセーヌメソッド" />
            <a href="/metrics" className="w-full h-12 bg-neutral-200 text-neutral-800 rounded-none flex items-center justify-center">体系変化グラフを見る</a>
          </section>

          {/* Banner Section */}
          <div className="mt-6">
            <div className="bg-[#E91E63] text-white h-8 flex items-center px-4 text-xs font-semibold">
              お知らせ、キャンペーン
            </div>
            <a href="#" className="block">
              <div className="w-full aspect-video overflow-hidden">
                <img
                  src={BANNER_IMG}
                  alt="キャンペーンバナー"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </a>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
