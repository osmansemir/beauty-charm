import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Clock, MessageCircle, Tag } from "lucide-react";
import BookingCta from "@/components/booking-cta";
import Gallery from "@/components/gallery";
import Seo from "@/components/seo";
import { Button } from "@/components/ui/button";
import Photo from "@/components/ui/photo";
import { site, whatsappUrl } from "@/config/site";
import { getImage, imagesByCategory } from "@/data/portfolio";
import { imageUrl } from "@/data/images";
import { formatPrice, getService } from "@/data/services";
import NotFound from "@/pages/not-found";

function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFound />;

  const cover = getImage(service.coverImageId);
  const gallery = imagesByCategory(service.galleryCategory);
  const message = `Hi ${site.firstName}, I'd like to book ${service.name} on [date].`;

  return (
    <>
      <Seo title={service.name} description={service.summary} image={imageUrl(cover, 1200)} />
      <section className="container-page py-10 md:py-14">
        <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold hover:text-rose">
          <ArrowLeft className="size-4" aria-hidden /> All services
        </Link>
        <div className="mt-6 grid items-start gap-10 md:grid-cols-2 md:gap-14">
          <div className="border-[12px] border-white bg-white shadow-sm md:sticky md:top-28">
            <Photo
              image={cover}
              ratio="4/5"
              width={900}
              sizes="(min-width: 768px) 50vw, 100vw"
              loading="eager"
            />
          </div>
          <div>
            <p className="font-script text-3xl text-rose">Service</p>
            <h1 className="text-4xl md:text-6xl">{service.name}</h1>
            <dl className="mt-6 flex flex-wrap gap-3 text-sm">
              <div className="inline-flex items-center gap-2 rounded-full bg-blush-soft px-4 py-2">
                <dt><Clock className="size-4" aria-label="Duration" /></dt>
                <dd>{service.duration}</dd>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-blush-soft px-4 py-2 font-semibold">
                <dt><Tag className="size-4" aria-label="Price" /></dt>
                <dd>{formatPrice(service.priceFrom)}</dd>
              </div>
            </dl>
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
              {service.description.split("\n\n").map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <h2 className="mt-10 text-2xl">What's included</h2>
            <ul className="mt-4 space-y-2.5">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-blush">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-10 w-full sm:w-auto">
              <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden /> Book this service
              </a>
            </Button>
          </div>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="container-page py-12" aria-labelledby="gallery-title">
          <h2 id="gallery-title" className="mb-8 text-center text-3xl md:text-4xl">
            {service.name} looks
          </h2>
          <Gallery images={gallery} className="lg:columns-3" />
        </section>
      )}

      <BookingCta message={message} />
    </>
  );
}

export default ServiceDetail;
