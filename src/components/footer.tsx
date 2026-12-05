import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { navLinks } from "@/config/nav";
import { emailHref, instagramUrl, site, whatsappUrl } from "@/config/site";

const socials = [
  { href: instagramUrl, label: "Meryem on Instagram", Icon: Instagram, external: true },
  { href: whatsappUrl(), label: "Message Meryem on WhatsApp", Icon: MessageCircle, external: true },
  { href: emailHref(), label: "Email Meryem", Icon: Mail, external: false },
  { href: site.linkedin, label: "Meryem on LinkedIn", Icon: Linkedin, external: true },
];

function Footer() {
  return (
    <footer className="mt-auto bg-blush">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-3" aria-label={`${site.name}, home`}>
            <img src="/bc-logo.svg" alt="" width={64} height={64} className="size-16" />
            <span className="font-serif text-xl">{site.name}</span>
          </Link>
          <p className="mt-4 max-w-xs text-ink">
            {site.tagline}. <br />
            {site.serviceArea}.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-3 font-serif text-lg">Explore</h2>
          <ul className="space-y-1.5">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-rose-dark hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 font-serif text-lg">Get in touch</h2>
          <ul className="flex flex-wrap gap-3">
            {socials.map(({ href, label, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="inline-flex size-11 items-center justify-center rounded-full bg-cream text-ink transition-colors hover:bg-rose hover:text-white"
                >
                  <Icon className="size-5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 break-all text-sm text-ink">{site.email}</p>
        </div>
      </div>
      <div className="border-t border-ink/10">
        <p className="container-page py-5 text-sm text-ink">
          &copy; {new Date().getFullYear()} {site.name} by {site.artist}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
