import { useState, type FormEvent } from "react";
import { Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import Seo from "@/components/seo";
import { Button } from "@/components/ui/button";
import { emailHref, instagramUrl, phoneHref, site, whatsappUrl } from "@/config/site";
import { services } from "@/data/services";

const field =
  "mt-1.5 block w-full rounded-lg border border-ink/20 bg-white px-4 py-3 text-base outline-none transition-colors focus:border-rose focus:ring-2 focus:ring-rose/20";

function EnquiryForm() {
  const [via, setVia] = useState<"whatsapp" | "email">("whatsapp");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const details = [
      `Name: ${get("name")}`,
      get("date") && `Date: ${get("date")}`,
      get("service") && `Service: ${get("service")}`,
    ].filter(Boolean);
    const text = [
      `Hi ${site.firstName}, I'd like to make a booking enquiry.`,
      details.join("\n"),
      get("message"),
    ]
      .filter(Boolean)
      .join("\n\n");
    const url = via === "whatsapp" ? whatsappUrl(text) : emailHref(`Booking enquiry from ${get("name")}`, text);
    if (via === "whatsapp") window.open(url, "_blank", "noopener,noreferrer");
    else window.location.href = url;
  }

  return (
    <form onSubmit={onSubmit} lang="en-GB" className="bg-white p-6 ring-1 ring-ink/5 md:p-8">
      <h2 className="text-2xl md:text-3xl">Send an enquiry</h2>
      <p className="mt-2 text-sm text-ink-soft">
        This opens WhatsApp or your email app with your details filled in. Nothing is stored on this site.
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-semibold">
          Date of the event
          <input name="date" type="date" lang="en-GB" className={field} />
        </label>
        <label className="block text-sm font-semibold sm:col-span-2">
          Service
          <select name="service" className={field} defaultValue="">
            <option value="">Not sure yet</option>
            {services.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold sm:col-span-2">
          Message
          <textarea
            name="message"
            rows={4}
            className={field}
            placeholder="The occasion, location, number of people…"
          />
        </label>
      </div>
      <fieldset className="mt-5">
        <legend className="text-sm font-semibold">Send via</legend>
        <div className="mt-2 flex gap-5">
          {(["whatsapp", "email"] as const).map((v) => (
            <label key={v} className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="via"
                value={v}
                checked={via === v}
                onChange={() => setVia(v)}
                className="size-4 accent-rose"
              />
              {v === "whatsapp" ? "WhatsApp" : "Email"}
            </label>
          ))}
        </div>
      </fieldset>
      <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">
        {via === "whatsapp" ? <MessageCircle aria-hidden /> : <Mail aria-hidden />}
        {via === "whatsapp" ? "Continue in WhatsApp" : "Continue in email"}
      </Button>
    </form>
  );
}

function Contact() {
  const channels = [
    { Icon: MessageCircle, label: "WhatsApp", name: "Message Meryem on WhatsApp", value: "Message me (fastest)", href: whatsappUrl(), external: true },
    { Icon: Mail, label: "Email", name: `Email Meryem at ${site.email}`, value: site.email, href: emailHref(), external: false },
    { Icon: Phone, label: "Phone", name: `Call Meryem by phone on ${site.phone}`, value: site.phone, href: phoneHref, external: false },
    { Icon: Instagram, label: "Instagram", name: "Meryem on Instagram", value: `@${site.instagram}`, href: instagramUrl, external: true },
    { Icon: Linkedin, label: "LinkedIn", name: "Meryem on LinkedIn", value: "Meryem Osman", href: site.linkedin, external: true },
  ];
  return (
    <>
      <Seo
        title="Contact & booking"
        description={`Book Meryem Osman for bridal, event or photoshoot makeup. WhatsApp, email or call. ${site.serviceArea}.`}
      />
      <section className="container-page py-12 md:py-16">
        <SectionHeading
          as="h1"
          eyebrow="Let's talk"
          title="Contact & booking"
          intro="WhatsApp is the quickest way to check a date. I usually reply the same day."
        />
        <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
          <div>
            <ul className="space-y-3">
              {channels.map(({ Icon, label, name, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={name}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="flex items-center gap-4 bg-blush-soft p-4 transition-colors hover:bg-blush"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white">
                      <Icon className="size-5 text-rose" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold">{label}</span>
                      <span className="block truncate text-ink-soft">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-3 text-ink-soft">
              <MapPin className="mt-0.5 size-5 shrink-0 text-rose" aria-hidden />
              {site.serviceArea}. I come to your home, hotel or venue.
            </p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}

export default Contact;
