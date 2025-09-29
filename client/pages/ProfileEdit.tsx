import { useState } from "react";
import { Shell } from "@/components/Shell";
import { AppData } from "@/data/appData";
import { useNavigate } from "react-router-dom";

export default function ProfileEdit() {
  const navigate = useNavigate();
  const u = AppData.user;
  const [form, setForm] = useState({ zip: u.zip, prefecture: u.prefecture, address1: u.address1, address2: u.address2, phone: u.phone, email: u.email, dm: u.dmPreference, password: "" });
  const [errors, setErrors] = useState<Record<string,string>>({});
  const set = (k: keyof typeof form) => (e: any) => setForm({ ...form, [k]: e.target.value });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const e2: Record<string,string> = {};
    if (!/^\d{7}$/.test(form.zip)) e2.zip = "7桁の数字";
    if (!/^\d{10,11}$/.test(form.phone)) e2.phone = "電話は10-11桁";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e2.email = "メール形式";
    if (form.password && form.password.length < 6) e2.password = "6文字以上";
    setErrors(e2);
    if (Object.keys(e2).length === 0) setTimeout(()=>navigate("/profile/done"), 300);
  };
  return (
    <Shell>
      <div className="bg-primary text-white h-11 flex items-center px-4">お客様情報変更</div>
      <form onSubmit={onSubmit} className="space-y-4 mt-4">
        <Field label="郵便番号" value={form.zip} onChange={set("zip")} error={errors.zip} />
        <div>
          <label className="block text-sm mb-1">都道府県</label>
          <select value={form.prefecture} onChange={set("prefecture")} className="w-full h-14 px-4 border border-neutral-300 rounded-none focus:outline-none focus:border-primary">
            {["東京都","神奈川県","千葉県","埼玉県"].map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <Field label="住所1" value={form.address1} onChange={set("address1")} />
        <Field label="住所2" value={form.address2} onChange={set("address2")} />
        <Field label="電話番号" value={form.phone} onChange={set("phone")} error={errors.phone} />
        <Field label="メール" value={form.email} onChange={set("email")} error={errors.email} />
        <div>
          <label className="block text-sm mb-1">郵送DM</label>
          <select value={form.dm} onChange={set("dm")} className="w-full h-14 px-4 border border-neutral-300 rounded-none focus:outline-none focus:border-primary">
            {['受け取る','受け取らない'].map(x=> <option key={x} value={x}>{x}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1">パスワード</label>
          <input type="password" value={form.password} onChange={set("password")} className="w-full h-14 px-4 border border-neutral-300 rounded-none focus:outline-none focus:border-primary" />
          {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password}</p>}
        </div>
        <button className="w-full h-12 bg-neutral-200 text-neutral-800">変更</button>
        <p className="text-sm text-neutral-500">お電話でのお問い合わせ: 0120-000-000</p>
      </form>
    </Shell>
  );
}

function Field({ label, value, onChange, error }: { label: string; value: string; onChange: any; error?: string }) {
  return (
    <div>
      <label className="block text-sm mb-1">{label}</label>
      <input value={value} onChange={onChange} className="w-full h-14 px-4 border border-neutral-300 rounded-none focus:outline-none focus:border-primary" />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
}
