import { Shell } from "@/components/Shell";
import { Link } from "react-router-dom";

export default function EmailSent() {
  return (
    <Shell hideNav headerCentered>
      <div className="flex flex-col items-center gap-4">
        <img src="/logo-200x80.svg" alt="logo" className="h-10 w-auto" />
        <div className="h-px w-full bg-primary" />
        <div className="w-full border border-primary p-4 text-center">
          ご入力頂いたメールアドレスにメールをお送りしました。ご確認ください。
        </div>
        <Link to="/login" className="w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">TOP</Link>
      </div>
    </Shell>
  );
}
