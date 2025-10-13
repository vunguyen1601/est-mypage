import { Shell } from "@/components/Shell";
import { useLocation, useNavigate, Link } from "react-router-dom";

export default function ReserveConfirm() {
  const navigate = useNavigate();
  const { state } = useLocation() as any;
  const s = state || {};
  const onSubmit = () => navigate('/reserve/done', { state: s });
  return (
    <Shell>
      <div className="max-w-[420px] mx-auto space-y-4">
        <div className="bg-[#E91E63] text-white h-11 flex items-center px-4 text-[15px] font-semibold">予約内容確認</div>
        <table className="w-full text-sm border border-neutral-200">
          <tbody>
            {[
              ['予約メニュー', s.menu],
              ['店舗', s.store],
              ['第1希望', `${s.pref1_date || '-'} ${s.pref1_time || ''}`],
              ['第2希望', `${s.pref2_date || '-'} ${s.pref2_time || ''}`],
              ['第3希望', `${s.pref3_date || '-'} ${s.pref3_time || ''}`],
            ].map(([k,v]) => (
              <tr key={k as string} className="border-t">
                <td className="w-1/3 bg-neutral-50 px-3 py-2">{k}</td>
                <td className="px-3 py-2">{v as any}</td>
              </tr>
            ))}
            <tr className="border-t align-top">
              <td className="w-1/3 bg-neutral-50 px-3 py-2">ご連絡事項</td>
              <td className="px-3 py-2">
                <div className="border border-neutral-300 min-h-[140px] p-3 text-sm text-neutral-700 flex items-center justify-center">
                  {(s.note && String(s.note).trim().length>0) ? <div className="w-full whitespace-pre-wrap text-left">{s.note}</div> : <span className="text-neutral-400">-</span>}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div className="flex gap-3">
          <Link to="/reserve/form" state={s} className="flex-1 h-14 bg-neutral-200 text-neutral-800 flex items-center justify-center">戻る</Link>
          <button onClick={onSubmit} className="flex-1 h-14 bg-[#E91E63] text-white">送信</button>
        </div>
      </div>
    </Shell>
  );
}
