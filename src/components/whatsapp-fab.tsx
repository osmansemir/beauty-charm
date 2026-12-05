import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/config/site";
import { cn } from "@/lib/utils";

/** Floating WhatsApp button on small screens, shown after scrolling a little. */
function WhatsAppFab() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The Contact page has its own WhatsApp options, and the button would
  // cover the bottom of the enquiry form on phones.
  if (pathname === "/contact") return null;

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book with Meryem on WhatsApp"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex size-14 items-center justify-center rounded-full bg-rose text-white shadow-lg transition-all duration-300 hover:bg-rose-dark lg:hidden",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <MessageCircle className="size-7" aria-hidden />
    </a>
  );
}

export default WhatsAppFab;
