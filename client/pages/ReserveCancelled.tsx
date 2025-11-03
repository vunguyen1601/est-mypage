import { Header } from "@/components/header/Header";
import { BottomNav } from "@/components/nav/BottomNav";

export default function ReserveCancelled() {
  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
        <img src="/logo-200x80.svg" alt="logo" className="h-8" />
        <div className="h-px w-full bg-primary my-3" />
        <div className="border border-primary p-4">キャンセルを受け付けました。次回のご予約をお待ちしております。</div>
        <a href="/mypage" className="mt-4 w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">マイページTOP</a>
      </main>
      <BottomNav />
    </div>
  );
}
