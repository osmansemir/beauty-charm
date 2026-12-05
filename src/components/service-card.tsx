import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Photo from "@/components/ui/photo";
import { getImage } from "@/data/portfolio";
import { formatPrice, type Service } from "@/data/services";

/** A whole-card link: image with the name and price on a band inside the card. */
function ServiceCard({ service, showSummary = false }: { service: Service; showSummary?: boolean }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group flex h-full flex-col overflow-hidden bg-white shadow-sm ring-1 ring-ink/5 transition-shadow hover:shadow-lg"
    >
      <div className="overflow-hidden">
        <Photo
          image={getImage(service.coverImageId)}
          ratio="3/4"
          width={600}
          sizes="(min-width: 1024px) 25vw, 50vw"
          alt=""
          className="transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col bg-blush px-3 py-3 sm:px-4 sm:py-4">
        <h3 className="flex min-h-[2lh] items-start justify-between gap-2 text-lg leading-snug sm:text-xl">
          {service.name}
          <ArrowRight className="mt-1 hidden size-5 sm:block shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
        </h3>
        {showSummary && <p className="mt-2 text-ink-soft">{service.summary}</p>}
        <p className="mt-auto pt-2 text-sm font-semibold tracking-wide text-ink/80">{formatPrice(service.priceFrom)}</p>
      </div>
    </Link>
  );
}

export default ServiceCard;
