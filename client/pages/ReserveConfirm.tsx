import { useLocation, useNavigate } from "react-router-dom";
import { Header } from "@/components/header/Header";
import { BottomNav } from "@/components/nav/BottomNav";
import { AppData } from "@/data/appData";

export default function ReserveConfirm() {
  const navigate = useNavigate();
  const { state } = useLocation() as any;
  const s = state || {};
  const menu = s.menu || AppData.currentReservation.course;
  const storeName = s.store || AppData.store.name;
  const pref1Date = s.pref1_date || "-";
  const pref1Slot = s.pref1_time || "-";
  const pref2Date = s.pref2_date || "-";
  const pref2Slot = s.pref2_time || "-";
  const pref3Date = s.pref3_date || "-";
  const pref3Slot = s.pref3_time || "-";
  const noteText = (s.note && String(s.note).length > 0) ? String(s.note) : "-";
  const onSubmit = () => navigate('/reserve/done', { state: s });
  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
      <div className="max-w-[420px] mx-auto space-y-4">
        <div className="bg-[#E91E63] text-white h-11 flex items-center px-4 text-[15px] font-semibold">確認画面</div>
        <div className="space-y-4">
          <div className="border border-[#e5e7eb]">
            <div className="bg-[#E91E63] text-white h-10 flex items-center px-4 text-[14px] font-semibold">予約メニュー</div>
            <div className="bg-white p-4 text-[14px]">{menu}</div>
          </div>

          <div className="border border-[#e5e7eb]">
            <div className="bg-[#E91E63] text-white h-10 flex items-center px-4 text-[14px] font-semibold">店舗</div>
            <div className="bg-white p-4 text-[14px]">{storeName}</div>
          </div>

          <div className="border border-[#e5e7eb]">
            <div className="bg-[#E91E63] text-white h-10 flex items-center px-4 text-[14px] font-semibold">ご希望日時　第1希望</div>
            <div className="bg-white p-4 text-[14px] space-y-2">
              <div className="flex items-center justify-between"><span className="text-[#6b7280]">日付</span><span className="text-[#111827]">{pref1Date}</span></div>
              <div className="flex items-center justify-between"><span className="text-[#6b7280]">時間帯</span><span className="text-[#111827]">{pref1Slot}</span></div>
            </div>
          </div>

          <div className="border border-[#e5e7eb]">
            <div className="bg-[#E91E63] text-white h-10 flex items-center px-4 text-[14px] font-semibold">ご希望日時　第2希望</div>
            <div className="bg-white p-4 text-[14px] space-y-2">
              <div className="flex items-center justify-between"><span className="text-[#6b7280]">日付</span><span className="text-[#111827]">{pref2Date}</span></div>
              <div className="flex items-center justify-between"><span className="text-[#6b7280]">時間帯</span><span className="text-[#111827]">{pref2Slot}</span></div>
            </div>
          </div>

          <div className="border border-[#e5e7eb]">
            <div className="bg-[#E91E63] text-white h-10 flex items-center px-4 text-[14px] font-semibold">ご希望日時　第3希望</div>
            <div className="bg-white p-4 text-[14px] space-y-2">
              <div className="flex items-center justify-between"><span className="text-[#6b7280]">日付</span><span className="text-[#111827]">{pref3Date}</span></div>
              <div className="flex items-center justify-between"><span className="text-[#6b7280]">時間帯</span><span className="text-[#111827]">{pref3Slot}</span></div>
            </div>
          </div>

          <div className="border border-[#e5e7eb]">
            <div className="bg-[#E91E63] text-white h-10 flex items-center px-4 text-[14px] font-semibold">ご連絡事項</div>
            <div className="bg-[#F5F5F5] min-h-[160px] border-t border-[#e5e7eb] p-4 text-[14px] whitespace-pre-wrap">{noteText}</div>
          </div>
        </div>
        <div className="flex gap-3">
          <a href="/reserve/form" className="flex-1 h-14 bg-neutral-200 text-neutral-800 flex items-center justify-center">戻る</a>
          <button onClick={onSubmit} className="flex-1 h-14 bg-[#E91E63] text-white">送信</button>
        </div>
      </div>
      </main>
      <BottomNav />
    </div>
  );
}
