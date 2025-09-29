import { Link, useLocation } from "react-router-dom";
import { Home, CalendarClock, History, MessageCircle, Menu } from "lucide-react";

const Item = ({ to, label, icon: Icon }: { to: string; label: string; icon: any }) => {
  const location = useLocation();
  const active = location.pathname.startsWith(to);
  return (
    <Link to={to} className={`flex-1 flex flex-col items-center justify-center py-2 ${active ? "text-primary" : "text-neutral-500"}`}>
      <Icon size={22} />
      <span className="text-[11px] leading-4 mt-1">{label}</span>
    </Link>
  );
};

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 inset-x-0 border-t border-neutral-200 bg-white">
      <div className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto flex">
        <Item to="/mypage" label="Home" icon={Home} />
        <Item to="/reserve/select" label="Reserve" icon={CalendarClock} />
        <Item to="/metrics" label="Records" icon={History} />
        <Item to="#" label="Chat" icon={MessageCircle} />
        <Item to="/mypage/menu" label="Menu" icon={Menu} />
      </div>
    </nav>
  );
}
