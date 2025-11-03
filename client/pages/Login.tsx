import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/header/Header";

export default function Login() {
  const navigate = useNavigate();
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [errors, setErrors] = useState<{id?: string; pw?: string}>({});
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (!id.trim()) errs.id = "必須項目です";
    if (!pw.trim()) errs.pw = "必須項目です";
    if (pw && pw.length < 6) errs.pw = "6文字以上で入力してください";
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setTimeout(() => navigate("/mypage"), 400);
    }
  };
  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header centered />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">会員IDまたはメールアドレス</label>
            <input value={id} onChange={(e)=>setId(e.target.value)} className="w-full h-14 px-4 border border-neutral-300 rounded-none focus:outline-none focus:border-primary" placeholder="example@mail.com" />
            {errors.id && <p className="text-red-600 text-sm mt-1">{errors.id}</p>}
          </div>
          <div>
            <label className="block text-sm mb-1">パスワード</label>
            <input type="password" value={pw} onChange={(e)=>setPw(e.target.value)} className="w-full h-14 px-4 border border-neutral-300 rounded-none focus:outline-none focus:border-primary" />
            {errors.pw && <p className="text-red-600 text-sm mt-1">{errors.pw}</p>}
          </div>
          <button type="submit" className="w-full h-14 bg-primary text-white rounded-none">ログイン</button>
          <div className="flex items-center justify-between text-sm">
            <a href="/forgot" className="text-primary underline">パスワードをお忘れの方はこちら</a>
            <a href="/register" className="h-10 px-4 bg-neutral-200 text-neutral-800 flex items-center justify-center rounded-none">会員登録</a>
          </div>
        </form>
      </main>
    </div>
  );
}
