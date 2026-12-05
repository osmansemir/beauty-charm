import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "@/components/header";
import Footer from "@/components/footer";

/** Scrolls to the top when the path changes (not on ?query changes). */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout() {
  return (
    <div className="bg-neutral-300">
      <ScrollToTop />
      <div className="w-[768px] shadow-xl bg-[#fafafa] px-5 mx-auto">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default Layout;
