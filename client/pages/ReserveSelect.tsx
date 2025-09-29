import { Shell } from "@/components/Shell";
import { AppData } from "@/data/appData";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function ReserveSelect() {
  const navigate = useNavigate();
  const [course, setCourse] = useState(AppData.coursesSelectable[0]?.id ?? "");
  return (
    <Shell>
      <div className="flex justify-end mb-3">
        <Link to="/reserve/form" className="h-8 px-3 bg-neutral-200 text-neutral-800 flex items-center">予約画面</Link>
      </div>
      <section className="border border-primary p-4 space-y-3">
        <h2 className="text-primary font-semibold">ご予約可能コース</h2>
        <div className="space-y-2">
          {AppData.coursesSelectable.map(c => (
            <label key={c.id} className="flex items-center gap-3">
              <input type="radio" name="course" checked={course===c.id} onChange={()=>setCourse(c.id)} />
              <span>{c.label}</span>
            </label>
          ))}
        </div>
        <button onClick={()=>navigate('/reserve/form',{ state: { course }})} className="w-full h-12 bg-neutral-200 text-neutral-800">予約</button>
      </section>

      <Tabs active="contracts" />
      <div className="border border-neutral-200 divide-y">
        {AppData.contracts.map(ctr => (
          <div key={ctr.id} className="px-4 h-12 flex items-center justify-between">
            <span>{ctr.title}</span>
            <span className={`text-xs px-2 py-1 ${ctr.status==='有効' ? 'bg-primary text-white' : 'bg-neutral-200 text-neutral-800'}`}>{ctr.status}</span>
          </div>
        ))}
      </div>
      <button className="mt-3 h-10 w-full bg-neutral-100 text-neutral-600">さらに見る</button>
    </Shell>
  );
}

function Tabs({ active }: { active: 'contracts'|'purchases'|'others' }) {
  return (
    <div className="mt-5 mb-3 flex border-b">
      <Tab to="/reserve/select" label="施術契約" active={active==='contracts'} />
      <Tab to="/reserve/select-purchase" label="購入物販" active={active==='purchases'} />
      <Tab to="#" label="その他" active={active==='others'} />
    </div>
  );
}

function Tab({ to, label, active }: { to: string; label: string; active: boolean }) {
  return (
    <Link to={to} className={`flex-1 h-11 flex items-center justify-center ${active? 'text-primary border-b-2 border-primary':'text-neutral-500'}`}>{label}</Link>
  );
}
