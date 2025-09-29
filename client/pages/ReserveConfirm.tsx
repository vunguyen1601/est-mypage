import { Shell } from "@/components/Shell";
import { useLocation, useNavigate, Link } from "react-router-dom";

export default function ReserveConfirm() {
  const navigate = useNavigate();
  const { state } = useLocation() as any;
  const s = state || {};
  const onSubmit = () => navigate('/reserve/done', { state: s });
  return (
    <Shell>
      <table className="w-full text-sm border border-neutral-200">
        <tbody>
          {[
            ['予約メニュー', s.menu],
            ['店舗', s.store],
            ['第1希望', `${s.pref1_date || '-'} ${s.pref1_time || ''}`],
            ['第2希望', `${s.pref2_date || '-'} ${s.pref2_time || ''}`],
            ['第3希望', `${s.pref3_date || '-'} ${s.pref3_time || ''}`],
            ['ご連絡事項', s.note || '-'],
          ].map(([k,v]) => (
            <tr key={k as string} className="border-t">
              <td className="w-1/3 bg-neutral-50 px-3 py-2">{k}</td>
              <td className="px-3 py-2">{v as any}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex gap-3">
        <Link to="/reserve/form" state={s} className="flex-1 h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">戻る</Link>
        <button onClick={onSubmit} className="flex-1 h-12 bg-primary text-white">送信</button>
      </div>
    </Shell>
  );
}
