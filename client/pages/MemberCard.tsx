import { Shell } from "@/components/Shell";
import { AppData } from "@/data/appData";
import { Link } from "react-router-dom";

export default function MemberCard() {
  return (
    <Shell>
      <div className="space-y-4">
        <h1 className="text-lg font-semibold">電子会員証 <span className="ml-2 text-sm text-neutral-500">{AppData.user.name}</span></h1>
        <div className="w-full aspect-square border border-dashed border-neutral-300 flex items-center justify-center">QR</div>
        <div className="space-y-3">
          <Link to="/profile" className="w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">お客様情報</Link>
          <Link to="/mypage" className="w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">TOPへ</Link>
          <Link to="/login" className="w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">ログアウト</Link>
        </div>
      </div>
    </Shell>
  );
}
