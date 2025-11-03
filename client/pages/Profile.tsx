import { useEffect, useState } from "react";
import { Header } from "@/components/header/Header";
import { BottomNav } from "@/components/nav/BottomNav";
import { state, type User } from "@/data/state";

export default function Profile() {
  const [user, setUser] = useState<User>(state.user);

  useEffect(() => {
    const raw = localStorage.getItem("appUser");
    if (raw) {
      try {
        state.user = JSON.parse(raw);
      } catch {
        state.user = { ...state.mock.user };
      }
    } else {
      state.user = {
        name: state.mock?.user?.name || "菅原崇",
        furigana: state.mock?.user?.furigana || "すがわら　たかし",
        postal: state.mock?.user?.postal || "〒152-0035",
        prefecture: state.mock?.user?.prefecture || "東京都",
        address1: state.mock?.user?.address1 || "目黒区自由が丘3-6-15",
        address2: state.mock?.user?.address2 || "マンション 1005",
        phone: state.mock?.user?.phone || "090-2632-0400",
        email: state.mock?.user?.email || "takashi@3rtech.jp",
        postDM: state.mock?.user?.postDM || "-",
        password: state.mock?.user?.password || "********",
      };
    }
    state.user.name = (state.user.name || "菅原崇").replace(/\s|　/g, "");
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
        <div className="space-y-6">
          <div className="bg-primary text-white h-11 flex items-center px-4">お客様情報</div>
          <section className="border border-neutral-200 divide-y">
            {rows.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between px-4 h-14">
                <div className="text-neutral-500">{k}</div>
                <div className="ml-6 font-medium text-right break-words max-w-[60%]">{v}</div>
              </div>
            ))}
          </section>
          <section>
            <div className="max-w-[420px] mx-auto my-4">
              <div className="bg-[#E91E63] text-white h-11 flex items-center px-4 text-[15px] font-semibold">直近来店履歴（最大5件）</div>
              <div className="border border-[#E91E63] bg-white p-4 space-y-2">
                {state.mock.visitsRecent.slice(0, 5).map((v) => (
                  <div key={v.id} className="text-sm leading-relaxed">
                    <div className="text-[#444]">{v.date}</div>
                    <div className="text-[#555]">{v.store} / {v.course}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <a href="/profile/edit" className="w-full h-14 bg-neutral-200 text-neutral-800 flex items-center justify-center">変更</a>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
