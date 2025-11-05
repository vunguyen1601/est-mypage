import { Link, useLocation } from "react-router-dom";

export function Header({ centered = false }: { centered?: boolean }) {
  const location = useLocation();
  const isAuth = ["/login", "/forgot", "/register", "/email-sent"].includes(location.pathname);
  return (
    <div className="w-full bg-primary text-primary-foreground">
      <div className="h-11 w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto flex items-center justify-between px-5 md:px-6 lg:px-8">
        {isAuth || centered ? (
          <div className="w-full flex items-center justify-center">
            <img src="z7190014775275_d969f9042f34f497f657f21e294446b6.jpg" alt="エルセーヌ ロゴ" loading="eager" className="max-w-[200px] max-h-[80px] object-contain" />
          </div>
        ) : (
          <div className="w-full flex items-center justify-between gap-3">
            <Link to="/mypage" className="flex items-center gap-2">
              <img src="z7190014775275_d969f9042f34f497f657f21e294446b6.jpg" alt="エルセーヌ ロゴ" loading="eager" className="max-w-[200px] max-h-[80px] object-contain" />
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
