import { Shell } from "@/components/Shell";
import { AppData } from "@/data/appData";
import { Link } from "react-router-dom";

export default function Profile() {
  const u = AppData.user;
  const rows: [string, string][] = [
    ["会員番号", u.memberId],
    ["お名前", u.name],
    ["郵便番号", u.zip],
    ["都道府県", u.prefecture],
    ["住所1", u.address1],
    ["住所2", u.address2],
    ["電話番号", u.phone],
    ["メール", u.email],
    ["郵送DM", u.dmPreference],
    ["パスワード", u.password],
  ];
  return (
    <Shell>
      <div className="space-y-6">
        <section className="border border-neutral-200 divide-y">
          {rows.map(([k,v]) => (
            <div key={k} className="flex items-center justify-between px-4 h-12">
              <div className="text-neutral-500">{k}</div>
              <div className="ml-6 font-medium text-right">{v}</div>
            </div>
          ))}
        </section>
        <section className="space-y-3">
          <h2 className="font-semibold">直近来店履歴</h2>
          <div className="border border-neutral-200 divide-y">
            {AppData.visitsRecent.slice(0,5).map(v => (
              <div key={v.id} className="px-4 h-12 flex items-center justify-between">
                <span>{v.date}</span>
                <span className="text-sm text-neutral-500">{v.store} / {v.course}</span>
              </div>
            ))}
          </div>
        </section>
        <Link to="/profile/edit" className="w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">変更</Link>
      </div>
    </Shell>
  );
}
