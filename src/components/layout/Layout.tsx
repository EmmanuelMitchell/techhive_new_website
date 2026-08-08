import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import PageTransition from "./PageTransition";
import WhatsAppButton from "../ui/WhatsAppButton";
import ScrollToTopButton from "../ui/ScrollToTopButton";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-white">
      <Header />
      <main className="flex-1">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </div>
  );
}
