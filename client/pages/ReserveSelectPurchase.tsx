import { Header } from "@/components/header/Header";
import { BottomNav } from "@/components/nav/BottomNav";
import { AppData } from "@/data/appData";

export default function ReserveSelectPurchase() {
  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
        <Tabs active="purchases" />
        <div className="border border-neutral-200 divide-y">
          {AppData.purchases.map(p => (
            <div key={p.id} className="px-4 h-12 flex items-center justify-between">
              <span>{p.title}</span>
              <span className="text-sm text-neutral-500">x{p.qty}</span>
            </div>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}

function Tabs({ active }: { active: 'contracts'|'purchases'|'others' }) {
  return (
    <div className="mt-0 mb-3 flex border-b">
      <Tab to="/reserve/select" label="施術契約" active={active==='contracts'} />
      <Tab to="/reserve/select-purchase" label="購入物販" active={active==='purchases'} />
      <Tab to="#" label="その他" active={active==='others'} />
    </div>
  );
}

function Tab({ to, label, active }: { to: string; label: string; active: boolean }) {
  return (
    <a href={to} className={`flex-1 h-11 flex items-center justify-center ${active? 'text-primary border-b-2 border-primary':'text-neutral-500'}`}>{label}</a>
  );
}
