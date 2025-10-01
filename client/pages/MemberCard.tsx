import { Shell } from "@/components/Shell";
import { AppData } from "@/data/appData";

export default function MemberCard() {
  return (
    <Shell>
      <div className="space-y-4">
        <h1 className="text-lg font-semibold">電子会員証 <span className="ml-2 text-sm text-neutral-500">{AppData.user.name}</span></h1>
        <div className="flex flex-col items-center">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg"
            alt="会員証用QRコード"
            loading="eager"
            width={200}
            height={200}
            className="w-[200px] h-[200px] object-contain"
          />
          <p className="mt-3 text-xs text-neutral-500">ご来店当日にこちらのQRコードをご提示ください。</p>
        </div>
        <div className="space-y-3">
          <a href="/profile" className="w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">お客様情報</a>
          <a href="/mypage" className="w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">TOPへ</a>
          <a href="/login" className="w-full h-12 bg-neutral-200 text-neutral-800 flex items-center justify-center">ログアウト</a>
        </div>
      </div>
    </Shell>
  );
}
