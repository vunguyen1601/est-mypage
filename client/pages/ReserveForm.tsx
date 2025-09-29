import { Shell } from "@/components/Shell";
import { AppData } from "@/data/appData";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function ReserveForm() {
  const navigate = useNavigate();
  const location = useLocation() as any;
  const initialCourseId = location.state?.course;
  const selectedCourse = AppData.coursesSelectable.find(c=>c.id===initialCourseId)?.label || AppData.currentReservation.course;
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
    <Shell>
      <section className="border border-primary">
        <div className="bg-primary text-white h-11 flex items-center px-4">会員様予約の流れ</div>
        <div className="p-4 space-y-2 text-sm">
          <div className="flex items-center justify-between"><span className="text-neutral-500">予約メニュー</span><span className="font-medium">{form.menu}</span></div>
          <div className="flex items-center justify-between"><span className="text-neutral-500">店舗</span><span className="font-medium">{form.store}</span></div>
        </div>
      </section>

      <form onSubmit={onSubmit} className="space-y-4 mt-4">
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
          <label className="block text-sm mb-1">ご��絡事項</label>
          <textarea value={form.note} onChange={set('note' as any)} className="w-full min-h-[100px] p-4 border border-neutral-300" />
        </div>
        <button className="w-full h-12 bg-neutral-200 text-neutral-800">送信</button>
      </form>

      <div className="mt-4 p-4 bg-neutral-100 text-sm">
        <div className="font-semibold">{AppData.store.phone}</div>
        <div className="text-neutral-500">{AppData.store.name}</div>
      </div>
    </Shell>
  );
}
