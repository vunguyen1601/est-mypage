import { ReactNode } from "react";
import { Header } from "./header/Header";
import { BottomNav } from "./nav/BottomNav";

export function Shell({ children, hideNav = false, headerCentered = false }: { children: ReactNode; hideNav?: boolean; headerCentered?: boolean }) {
  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header centered={headerCentered} />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
        {children}
      </main>
      {!hideNav && <BottomNav />}
    </div>
  );
}
