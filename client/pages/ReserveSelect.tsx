import { useNavigate } from "react-router-dom";
import { Header } from "@/components/header/Header";
import { BottomNav } from "@/components/nav/BottomNav";
import { useMemo, useState } from "react";

const COURSE_OPTIONS = [
  { id: "course-1", label: "ボディコース 60分" },
  { id: "course-3", label: "痩身スペシャル 90分" },
];

type TabKey = 'contracts' | 'purchases' | 'others';

export default function ReserveSelect() {
  const navigate = useNavigate();
  const [course, setCourse] = useState<string>(COURSE_OPTIONS[0].id);
  const [tab, setTab] = useState<TabKey>('contracts');

  const courseLabel = useMemo(() => COURSE_OPTIONS.find(c=>c.id===course)?.label ?? COURSE_OPTIONS[0].label, [course]);

  const contracts = [
    { status:"有効", title:"【新規】-8cmボディコース 40回", contractDate:"2024/09/10", expire:"2028/10/10", last:"-" },
    { status:"有効", title:"【新規】-8cmボディコース 20回", contractDate:"2023/11/11", expire:"2024/10/10", last:"2024/09/10" },
    { status:"完了", title:"【新規】-8cmボディコース 20回", contractDate:"2023/11/11", expire:"2024/10/10", last:"2024/09/10" },
    { status:"解約", title:"【新規】-8cmボディコース 20回", contractDate:"2023/11/11", expire:"2024/10/10", last:"2024/09/10" }
  ];

  const purchases = [
    { status:"有効", title:"【新規】NEW 1st エクセレントゴージャス＆ビューティ", qty:{purchased:1, delivered:0, remain:1} },
    { status:"有効", title:"【新規】ホームケアジェル", qty:{purchased:2, delivered:1, remain:1} },
    { status:"完了", title:"【新規】ビタミンCサプリ", qty:{purchased:3, delivered:3, remain:0} }
  ];

  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
      <div className="max-w-[420px] mx-auto space-y-5">
        <section>
          <div className="bg-white border border-[#E91E63] p-4 space-y-3">
            <h2 className="font-semibold text-[15px] text-[#E91E63]">ご予約可能コース</h2>
            <div className="space-y-2 text-[14px]">
              {COURSE_OPTIONS.map(c => (
                <label key={c.id} className="flex items-center gap-3">
                  <input type="radio" name="course" checked={course===c.id} onChange={()=>setCourse(c.id)} />
                  <span>{c.label}</span>
                </label>
              ))}
            </div>
            <button onClick={()=>navigate('/reserve/form', { state: { course, courseLabel }})} className="w-full h-14 bg-neutral-200 text-neutral-800">予約する</button>
          </div>
        </section>

        <div className="bg-[#E91E63] text-white h-11 flex items-center px-4 text-[15px] font-semibold">契約済みコース、購入済み物販</div>

        <section>
          <div className="flex border-b">
            {(
              [
                { key: 'contracts', label: '施術契約' },
                { key: 'purchases', label: '購入物販' },
                { key: 'others', label: 'その他' },
              ] as {key: TabKey; label: string}[]
            ).map(t => (
              <button key={t.key} onClick={()=>setTab(t.key)} className={`flex-1 h-11 text-[14px] ${tab===t.key ? 'text-[#E91E63] border-b-2 border-[#E91E63]' : 'bg-neutral-100 text-neutral-500'}`}>{t.label}</button>
            ))}
          </div>

          {tab==='contracts' && (
            <div className="mt-4 space-y-4">
              {contracts.map((c, idx)=> (
                <div key={idx} className="flex gap-4 p-4 bg-white border border-neutral-200">
                  <Badge status={c.status} />
                  <div className="text-[14px] leading-snug">
                    <div>{c.title}</div>
                    <div className="text-neutral-500">契約日 {c.contractDate}　有効期限 {c.expire}</div>
                    <div className="text-neutral-500">最終施術日時 {c.last}</div>
                  </div>
                </div>
              ))}
              <button className="w-full h-14 bg-neutral-200 text-neutral-800">さらに見る</button>
            </div>
          )}

          {tab==='purchases' && (
            <div className="mt-4 space-y-4">
              {purchases.map((p, idx)=> (
                <div key={idx} className="flex gap-4 p-4 bg-white border border-neutral-200 items-start">
                  <Badge status={p.status} />
                  <div className="text-[14px] leading-snug">
                    <div>{p.title}</div>
                    <div className="text-neutral-500">購入数:{p.qty.purchased}個　お渡し済み数:{p.qty.delivered}個　残り数:{p.qty.remain}個</div>
                  </div>
                </div>
              ))}
              <button className="w-full h-14 bg-neutral-200 text-neutral-800">さらに見る</button>
            </div>
          )}

          {tab==='others' && (
            <div className="mt-4 text-sm text-neutral-500">準備中...</div>
          )}
        </section>
      </div>
      </main>
      <BottomNav />
    </div>
  );
}

function Badge({ status }: { status: '有効'|'完了'|'解約' }) {
  if (status==='有効') return <span className="text-white bg-[#E91E63] text-xs px-2 py-1 inline-flex items-center">有効</span>;
  if (status==='完了') return <span className="text-white bg-[#B0B0B0] text-xs px-2 py-1 inline-flex items-center">完了</span>;
  return <span className="text-[#E91E63] border border-[#E91E63] text-xs px-2 py-1 inline-flex items-center bg-white">解約</span>;
}
