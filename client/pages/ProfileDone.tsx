import { useEffect, useState } from "react";
import { Header } from "@/components/header/Header";
import { BottomNav } from "@/components/nav/BottomNav";
import { state, type User } from "@/data/state";

export default function ProfileDone() {
  const [user, setUser] = useState<User>(state.user);

  useEffect(() => {
    const raw = localStorage.getItem("appUser");
    if (raw) {
      try {
        state.user = JSON.parse(raw);
      } catch {
        // keep existing
      }
    }
    state.user.name = (state.user.name || "菅原��").replace(/\s|　/g, "");
    setUser({ ...state.user });
  }, []);

  const rows: [string, string][] = [
    ["氏名", user.name],
    ["氏名(ふりがな)", user.furigana],
    ["郵便番号", user.postal],
    ["都道府県", user.prefecture],
    ["住所(市区番地等)", user.address1],
    ["住所(マンション名)", user.address2],
    ["電話番号", user.phone],
    ["メールアドレス", user.email],
    ["郵送DM", user.postDM],
    ["パスワード", "********"],
  ];

  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
        <div className="bg-primary text-white h-11 flex items-center px-4">変更が完了しました。</div>
        <section className="mt-4 border border-neutral-200 divide-y">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between px-4 h-14">
              <div className="text-neutral-500">{k}</div>
              <div className="ml-6 font-medium text-right break-words max-w-[60%]">{v}</div>
            </div>
          ))}
        </section>
        <a href="/mypage" className="mt-4 w-full h-14 bg-neutral-200 text-neutral-800 flex items-center justify-center">TOP</a>
      </main>
      <BottomNav />
    </div>
  );
}
