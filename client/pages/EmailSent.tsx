import { Header } from "@/components/header/Header";

export default function EmailSent() {
  return (
    <div className="min-h-screen bg-white text-[16px]">
      <Header centered />
      <main className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[720px] mx-auto px-5 md:px-6 lg:px-8 pb-24 pt-6">
        <div className="flex flex-col items-center gap-4">
          <img src="/logo-200x80.svg" alt="logo" className="h-10 w-auto" />
          <div className="h-px w-full bg-primary" />
          <div className="w-full border border-primary p-4 text-center">
            ご入力頂いたメールアドレスにメールをお送りしました。ご確認ください。
          </div>
          <a href="/login" className="w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">TOP</a>
        </div>
      </main>
    </div>
  );
}
