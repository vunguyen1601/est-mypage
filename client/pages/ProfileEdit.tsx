import { useEffect, useState } from "react";
import { Header } from "@/components/header/Header";
import { BottomNav } from "@/components/nav/BottomNav";
import { state, type User } from "@/data/state";

const PREFECTURES = [
  "北海道","青森県","岩手県","宮城県","秋田県","山形県","福島県",
  "茨城県","栃木県","群馬県","埼玉県","千葉県","東京都","神奈川県",
  "新潟県","富山県","石川県","福井県","山梨県","長野県",
  "岐阜県","静岡県","愛知県","三重県",
  "滋賀県","京都府","大阪府","兵庫県","奈良県","和歌山県",
  "鳥取県","島根県","岡山県","広島県","山口県",
  "徳島県","香川県","愛媛県","高知県",
  "福岡県","佐賀県","長崎県","熊本県","大分県","宮崎県","鹿児島県","沖縄県"
];

export default function ProfileEdit() {
  const [form, setForm] = useState<User>(state.user);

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
        address1: state.mock?.user?.address1 || "目黒区���由が丘3-6-15",
        address2: state.mock?.user?.address2 || "マンション 1005",
        phone: state.mock?.user?.phone || "090-2632-0400",
        email: state.mock?.user?.email || "takashi@3rtech.jp",
        postDM: state.mock?.user?.postDM || "-",
        password: state.mock?.user?.password || "********",
      };
    }
    state.user.name = (state.user.name || "菅原崇").replace(/\s|　/g, "");
    setForm({ ...state.user });
  }, []);

  const set = (k: keyof User) => (e: any) => {
    const v = e?.target?.value ?? e;
    const next = { ...form, [k]: v } as User;
    setForm(next);
    (state.user as any)[k] = v;
  };

  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("appUser", JSON.stringify(state.user));
    window.location.href = "/profile/done";
  };

  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
        <div className="bg-primary text-white h-11 flex items-center px-4">お客様情報変更</div>
        <form onSubmit={onSave} className="space-y-4 mt-4">
          <Field label="氏名" value={form.name} onChange={set("name")} />
          <Field label="氏名(ふりがな)" value={form.furigana} onChange={set("furigana")} />
          <Field label="郵便番号" value={form.postal} onChange={set("postal")} />
          <SelectField label="都道府県" value={form.prefecture} onChange={set("prefecture")} options={PREFECTURES} />
          <Field label="住所(市区番地等)" value={form.address1} onChange={set("address1")} />
          <Field label="住所(マンション名)" value={form.address2} onChange={set("address2")} />
          <Field label="電話番号" value={form.phone} onChange={set("phone")} />
          <Field label="メールアドレス" type="email" value={form.email} onChange={set("email")} />
          <SelectField label="郵送DM" value={form.postDM} onChange={set("postDM")} options={["有効", "無効"]} />
          <Field label="パスワード" type="password" value={form.password} onChange={set("password")} />

          <div className="bg-neutral-100 text-neutral-600 text-sm p-4">
            <p>住所、電話番号、メールアドレス、郵送DM送信可否、パスワードの変更ができます。 </p>
            <p><br /></p>
            <p>氏名やその他情報を変更ご希望の希望の場合、カスタマーセンターまでご連絡ください。 </p>
            <p>0120-000-000</p>
          </div>

          <button type="submit" className="mt-4 w-full h-14 bg-neutral-200 text-neutral-800 flex items-center justify-center">変更</button>
        </form>
      </main>
      <BottomNav />
    </div>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: any; type?: string }) {
  return (
    <div>
      <label className="block text-sm mb-1">{label}</label>
      <input type={type} value={value} onChange={onChange} className="w-full h-14 px-4 border border-neutral-300 rounded-none focus:outline-none focus:border-primary" />
    </div>
  );
}

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: any; options: string[] }) {
  return (
    <div>
      <label className="block text-sm mb-1">{label}</label>
      <select value={value} onChange={onChange} className="w-full h-14 px-4 border border-neutral-300 rounded-none focus:outline-none focus:border-primary">
        {options.map((p) => (
          <option key={p} value={p}>{p}</option>
        ))}
      </select>
    </div>
  );
}
