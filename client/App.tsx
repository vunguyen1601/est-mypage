import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import MyPage from "./pages/MyPage";
import MyPageMenu from "./pages/MyPageMenu";
import Placeholder from "./pages/Placeholder";
import { Navigate } from "react-router-dom";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="/login" element={<Login />} />
          <Route path="/forgot" element={<Placeholder title="パスワード再設定" />} />
          <Route path="/register" element={<Placeholder title="新規会員登録" />} />
          <Route path="/email-sent" element={<Placeholder title="メール送信" />} />

          <Route path="/mypage" element={<MyPage />} />
          <Route path="/mypage/menu" element={<MyPageMenu />} />
          <Route path="/member-card" element={<Placeholder title="電子会員証" />} />
          <Route path="/profile" element={<Placeholder title="お客様情報" />} />
          <Route path="/profile/edit" element={<Placeholder title="お客様情報変更" />} />
          <Route path="/profile/done" element={<Placeholder title="変更完了" />} />

          <Route path="/reserve/select" element={<Placeholder title="ご予約可能コース" />} />
          <Route path="/reserve/select-purchase" element={<Placeholder title="購入物販" />} />
          <Route path="/reserve/form" element={<Placeholder title="予約フォーム" />} />
          <Route path="/reserve/confirm" element={<Placeholder title="予約確認" />} />
          <Route path="/reserve/done" element={<Placeholder title="予約完了" />} />
          <Route path="/reserve/current" element={<Placeholder title="現在のご予約" />} />
          <Route path="/reserve/cancelled" element={<Placeholder title="予約キャンセル" />} />

          <Route path="/metrics" element={<Placeholder title="メトリクス" />} />
          <Route path="/reservations" element={<Placeholder title="予約履歴" />} />
          <Route path="/reservations/:id" element={<Placeholder title="予約詳細" />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
