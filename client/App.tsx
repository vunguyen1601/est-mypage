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
import Forgot from "./pages/Forgot";
import Register from "./pages/Register";
import EmailSent from "./pages/EmailSent";
import MemberCard from "./pages/MemberCard";
import Profile from "./pages/Profile";
import ProfileEdit from "./pages/ProfileEdit";
import ProfileDone from "./pages/ProfileDone";
import ReserveSelect from "./pages/ReserveSelect";
import ReserveSelectPurchase from "./pages/ReserveSelectPurchase";
import ReserveForm from "./pages/ReserveForm";
import ReserveConfirm from "./pages/ReserveConfirm";
import ReserveDone from "./pages/ReserveDone";
import ReserveCurrent from "./pages/ReserveCurrent";
import ReserveCancelled from "./pages/ReserveCancelled";
import Metrics from "./pages/Metrics";
import Reservations from "./pages/Reservations";
import ReservationsDetail from "./pages/ReservationsDetail";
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
          <Route path="/forgot" element={<Forgot />} />
          <Route path="/register" element={<Register />} />
          <Route path="/email-sent" element={<EmailSent />} />

          <Route path="/mypage" element={<MyPage />} />
          <Route path="/mypage/menu" element={<MyPageMenu />} />
          <Route path="/member-card" element={<MemberCard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/edit" element={<ProfileEdit />} />
          <Route path="/profile/done" element={<ProfileDone />} />

          <Route path="/reserve/select" element={<ReserveSelect />} />
          <Route path="/reserve/select-purchase" element={<ReserveSelectPurchase />} />
          <Route path="/reserve/form" element={<ReserveForm />} />
          <Route path="/reserve/confirm" element={<ReserveConfirm />} />
          <Route path="/reserve/done" element={<ReserveDone />} />
          <Route path="/reserve/current" element={<ReserveCurrent />} />
          <Route path="/reserve/cancelled" element={<ReserveCancelled />} />

          <Route path="/metrics" element={<Metrics />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/reservations/:id" element={<ReservationsDetail />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
