import { Shell } from "@/components/Shell";
import { useLocation } from "react-router-dom";

export default function Placeholder({ title }: { title: string }) {
  const location = useLocation();
  const hide = ["/login", "/forgot", "/register", "/email-sent"].includes(location.pathname);
  return (
    <Shell hideNav={hide} headerCentered={hide}>
      <div className="w-full h-64 border border-dashed border-neutral-300 flex items-center justify-center text-neutral-500">
        {title}（プレースホルダー）
      </div>
    </Shell>
  );
}
