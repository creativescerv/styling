import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ChatWidget } from "./components/ChatWidget";
import { WelcomePopup } from "./components/WelcomePopup";
import { CartDrawer } from "./components/CartDrawer";

export function Root() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Outlet />
      <Footer />
      <ChatWidget />
      <WelcomePopup />
      <CartDrawer />
    </div>
  );
}
