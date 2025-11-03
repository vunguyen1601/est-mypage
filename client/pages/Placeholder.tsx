import { useLocation } from "react-router-dom";
import { Header } from "@/components/header/Header";
import { BottomNav } from "@/components/nav/BottomNav";

export default function Placeholder({ title }: { title: string }) {
  const location = useLocation();
  const hide = ["/login", "/forgot", "/register", "/email-sent"].includes(location.pathname);
  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header centered={hide} />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
        <div className="w-full h-64 border border-dashed border-neutral-300 flex items-center justify-center text-neutral-500">
          {title}（プレースホルダー）
        </div>
      </main>
      {!hide && <BottomNav />}
    </div>
  );
}
