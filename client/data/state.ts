import { AppData } from "@/data/appData";

export type User = {
  name: string;
  furigana: string;
  postal: string;
  prefecture: string;
  address1: string;
  address2: string;
  phone: string;
  email: string;
  postDM: string;
  password: string;
};

function normalizeDm(v?: string): string {
  if (!v) return "-";
  if (v.includes("取らない")) return "無効";
  if (v.includes("受け取る")) return "有効";
  return v;
}

export const state: {
  user: User;
  mock: { user: User; visitsRecent: typeof AppData.visitsRecent };
} = {
  user: {
    name: "",
    furigana: "",
    postal: "",
    prefecture: "",
    address1: "",
    address2: "",
    phone: "",
    email: "",
    postDM: "",
    password: "",
  },
  mock: {
    user: {
      name: AppData.user?.name || "菅原　崇",
      furigana: (AppData.user as any)?.furigana || "すがわら　たかし",
      postal: AppData.user?.zip || "〒152-0035",
      prefecture: AppData.user?.prefecture || "東京都",
      address1: AppData.user?.address1 || "目黒区自由が丘3-6-15",
      address2: AppData.user?.address2 || "マンション 1005",
      phone: AppData.user?.phone || "090-2632-0400",
      email: AppData.user?.email || "takashi@3rtech.jp",
      postDM: normalizeDm(AppData.user?.dmPreference) || "-",
      password: AppData.user?.password || "********",
    },
    visitsRecent: AppData.visitsRecent,
  },
};
