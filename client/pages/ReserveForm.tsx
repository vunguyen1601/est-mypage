import { AppData } from "@/data/appData";
import { useLocation, useNavigate } from "react-router-dom";
import { Header } from "@/components/header/Header";
import { BottomNav } from "@/components/nav/BottomNav";
import { useState } from "react";

export default function ReserveForm() {
  const navigate = useNavigate();
  const location = useLocation() as any;
  const initialCourseId = location.state?.course;
  const courseLabel = location.state?.courseLabel;
  const selectedCourse = courseLabel || AppData.coursesSelectable.find(c=>c.id===initialCourseId)?.label || AppData.currentReservation.course;
  const [form, setForm] = useState({
    menu: selectedCourse,
    store: AppData.store.name,
    pref1_date: "",
    pref1_time: "",
    pref2_date: "",
    pref2_time: "",
    pref3_date: "",
    pref3_time: "",
    note: "",
  });
  const set = (k: keyof typeof form) => (e: any)=> setForm({ ...form, [k]: e.target.value });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.pref1_date || !form.pref1_time) return;
    navigate("/reserve/confirm", { state: form });
  };
  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
      <div className="max-w-[420px] mx-auto space-y-4">
        <div className="bg-[#E91E63] text-white h-11 flex items-center px-4 text-[15px] font-semibold">ご予約フォーム</div>

        <section className="bg-white border border-neutral-200">
          <div className="p-4 space-y-2 text-sm">
            <div className="flex items-center justify-between"><span className="text-neutral-500">予約メニュー</span><span className="font-medium">{form.menu}</span></div>
            <div className="flex items-center justify-between"><span className="text-neutral-500">店舗</span><span className="font-medium">{form.store}</span></div>
          </div>
        </section>

        <form onSubmit={onSubmit} className="space-y-4">
          {[1,2,3].map((i)=> (
            <div key={i} className="border border-neutral-200 p-4 space-y-2">
              <div className="font-semibold">第{i}希望{i===1 && "(必須)"}</div>
              <input type="date" value={(form as any)[`pref${i}_date`]} onChange={set(`pref${i}_date` as any)} className="w-full h-14 px-4 border border-neutral-300" />
              <select value={(form as any)[`pref${i}_time`]} onChange={set(`pref${i}_time` as any)} className="w-full h-14 px-4 border border-neutral-300">
                <option value="">時間帯を選択</option>
                {['午前(10-12)','午後(12-16)','夕方(16-18)'].map(t=> <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          ))}
          <div>
            <label className="block text-sm mb-1">ご連絡事項</label>
            <textarea value={form.note} onChange={set('note' as any)} className="w-full min-h-[100px] p-4 border border-neutral-300" />
          </div>

          <div className="p-4 bg-neutral-100 text-sm">
            <div className="font-semibold">電話番号: XXX-XXXX-XXXX</div>
            <div className="text-neutral-500">店舗名: イオン仙台店</div>
          </div>

          <div className="flex gap-3">
            <a href="/reserve/select" className="flex-1 h-14 bg-neutral-200 text-neutral-800 flex items-center justify-center">戻る</a>
            <button type="submit" className="flex-1 h-14 bg-[#E91E63] text-white">送信</button>
          </div>
        </form>
      </div>
      </main>
      <BottomNav />
    </div>
  );
}
