import { Link, useLocation } from "react-router-dom";

export function Header({ centered = false }: { centered?: boolean }) {
  const location = useLocation();
  const isAuth = ["/login", "/forgot", "/register", "/email-sent"].includes(location.pathname);
  return (
    <div className="w-full bg-primary text-primary-foreground">
      <div className="h-11 w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto flex items-center justify-between px-5 md:px-6 lg:px-8">
        {isAuth || centered ? (
          <div className="w-full flex items-center justify-center">
            <img src="/logo-200x80.svg" alt="Logo" className="h-8 w-auto" />
          </div>
        ) : (
          <div className="w-full flex items-center justify-between gap-3">
            <Link to="/mypage" className="flex items-center gap-2">
              <img src="/logo-200x80.svg" alt="Logo" className="h-8 w-auto" />
            </Link>
            <Link
              to="/member-card"
              className="h-8 px-3 bg-neutral-200 text-neutral-800 flex items-center justify-center rounded-none text-sm"
            >
              会員証
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
