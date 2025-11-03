import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/header/Header";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ memberNo: "", phone: "", email: "", birth: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });
  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.memberNo) e.memberNo = "必須項目です";
    if (!/^\d{10,11}$/.test(form.phone)) e.phone = "電話は10-11桁の数字";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "メール形式が正しくありません";
    if (!/^\d{8}$/.test(form.birth)) e.birth = "YYYYMMDDで入力";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setTimeout(() => navigate("/email-sent"), 300);
  };
  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header centered />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
        <h1 className="text-lg font-semibold mb-3">新規会員登録</h1>
        <form onSubmit={onSubmit} className="space-y-4">
          <Field label="会員番号" value={form.memberNo} onChange={update("memberNo")} error={errors.memberNo} />
          <Field label="登録携帯電話番号" value={form.phone} onChange={update("phone")} error={errors.phone} placeholder="09012345678" />
          <Field label="メールアドレス" value={form.email} onChange={update("email")} error={errors.email} placeholder="example@mail.com" />
          <Field label="生年月日(19801010)" value={form.birth} onChange={update("birth")} error={errors.birth} placeholder="19801010" />
          <button type="submit" className="w-full h-14 bg-neutral-200 text-neutral-900">会員登録</button>
        </form>
      </main>
    </div>
  );
}

function Field({ label, value, onChange, error, placeholder }: { label: string; value: string; onChange: any; error?: string; placeholder?: string }) {
  return (
    <div>
      <label className="block text-sm mb-1">{label}</label>
      <input value={value} onChange={onChange} placeholder={placeholder}
        className="w-full h-14 px-4 border border-neutral-300 rounded-none focus:outline-none focus:border-primary" />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  );
}
