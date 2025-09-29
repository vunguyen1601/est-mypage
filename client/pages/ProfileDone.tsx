import { Shell } from "@/components/Shell";
import { Link } from "react-router-dom";

export default function ProfileDone() {
  return (
    <Shell>
      <div className="bg-primary text-white h-11 flex items-center px-4">変更が完了しました。</div>
      <div className="mt-4 border border-neutral-200 p-4 text-sm">お客様情報の変更が完了しました。内容をご確認ください。</div>
      <Link to="/mypage" className="mt-4 w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">TOP</Link>
    </Shell>
  );
}
