import { Shell } from "@/components/Shell";
import { useLocation, Link } from "react-router-dom";
import { AppData } from "@/data/appData";

export default function ReserveDone() {
  const { state } = useLocation() as any;
  return (
    <Shell>
      <div className="flex items-center gap-3">
        <img src="/logo-200x80.svg" alt="logo" className="h-8" />
      </div>
      <div className="h-px w-full bg-primary my-3" />
      <div className="border border-primary">
        <div className="bg-primary text-white h-11 flex items-center px-4">予約申込みが完了しました。</div>
        <div className="p-4 text-sm">この度はお申込みありがとうございます。担当スタッフより改めてご連絡いたします。ご確認のほどよろしくお願いいたします。</div>
      </div>
      <div className="mt-4 p-4 bg-[#EFEFEF]">
        <div className="text-xl font-bold">{AppData.store.phone}</div>
        <div className="text-sm">{AppData.store.name}</div>
      </div>
      <Link to="/mypage" className="mt-4 w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">トップへ戻る</Link>
    </Shell>
  );
}
