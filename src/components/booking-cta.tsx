import { Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/reveal";
import { emailHref, site, whatsappUrl } from "@/config/site";

type BookingCtaProps = {
  title?: string;
  text?: string;
  message?: string;
};

function BookingCta({
  title = "Ready for your look?",
  text = `Tell me your date and the occasion. I usually reply the same day.`,
  message,
}: BookingCtaProps) {
  return (
    <section className="container-page py-16 md:py-24">
      <Reveal className="bg-blush px-6 py-14 text-center md:px-12 md:py-20">
        <div className="mx-auto max-w-xl border-[12px] border-white/70 bg-blush px-6 py-10 md:px-10">
          <p className="font-script text-4xl text-rose-dark">{site.firstName}</p>
          <h2 className="text-3xl md:text-5xl">{title}</h2>
          <p className="mt-4 text-lg text-ink/80">{text}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden /> Book on WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="soft">
              <a href={emailHref("Booking enquiry")}>
                <Mail aria-hidden /> Send an email
              </a>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default BookingCta;
