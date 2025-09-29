import { Shell } from "@/components/Shell";
import { Link } from "react-router-dom";

export default function ReserveCancelled() {
  return (
    <Shell>
      <img src="/logo-200x80.svg" alt="logo" className="h-8" />
      <div className="h-px w-full bg-primary my-3" />
      <div className="border border-primary p-4">キャンセルを受け付けました。次回のご予約をお待ちしております。</div>
      <Link to="/mypage" className="mt-4 w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">マイページTOP</Link>
    </Shell>
  );
}
