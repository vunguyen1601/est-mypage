import { useEffect, useState } from "react";
import { Shell } from "@/components/Shell";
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
    <Shell>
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
        <section className="space-y-3">
          <h2 className="font-semibold">直近来店履歴（最大5件）</h2>
          <div className="border border-neutral-200 divide-y">
            {state.mock.visitsRecent.slice(0, 5).map((v) => (
              <div key={v.id} className="px-4 py-3">
                <div className="text-sm">{v.date}</div>
                <div className="text-sm text-neutral-500">{v.store} / {v.course}</div>
              </div>
            ))}
          </div>
        </section>
        <a href="/profile/edit" className="w-full h-14 bg-neutral-200 text-neutral-800 flex items-center justify-center">変更</a>
      </div>
    </Shell>
  );
}
