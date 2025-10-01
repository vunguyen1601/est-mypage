import { Shell } from "@/components/Shell";
import RadarCard from "@/components/RadarCard";
import { AppData } from "@/data/appData";

export default function MyPage() {
  const r = AppData.currentReservation;
  const store = AppData.store;
  return (
    <Shell>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <a href="/reserve/select" className="flex-1 h-14 bg-primary text-white rounded-none flex items-center justify-center mr-3">予約する</a>
          <a href="/reservations" className="flex-1 h-14 bg-primary text-white rounded-none flex items-center justify-center">予約履歴</a>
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
          <a href="/mypage/menu" className="mt-4 w-full h-12 bg-neutral-200 text-neutral-800 rounded-none flex items-center justify-center">変更またはキャンセル</a>
        </section>

        <section className="space-y-3">
          <RadarCard mock={AppData} title={`エルセーヌメソッド（${AppData.metricsLatest?.date || ""}）`} />
          <a href="/metrics" className="w-full h-12 bg-neutral-200 text-neutral-800 rounded-none flex items-center justify-center">保存変化グ��フを見る</a>
          <a href="#" className="block">
            <div className="w-full aspect-video overflow-hidden">
              <img
                src="https://bizweb.dktcdn.net/thumb/grande/100/492/521/themes/917689/assets/slider_1.jpg?1753858437952"
                alt="キャンペーンバナー"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </a>
        </section>
      </div>
    </Shell>
  );
}
