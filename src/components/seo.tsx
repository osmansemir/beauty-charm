import { useLocation } from "react-router-dom";
import { absoluteUrl, site } from "@/config/site";

type SeoProps = {
  /** Page title; the site name is appended. Omit on the home page. */
  title?: string;
  description?: string;
  image?: string;
};

/** Per-page <title> and meta tags. React 19 hoists these into <head>. */
function Seo({ title, description = site.description, image = site.ogImage }: SeoProps) {
  const { pathname } = useLocation();
  const fullTitle = title ? `${title} · ${site.name}` : `${site.name} · Makeup Artist in ${site.city}`;
  const url = `${site.url}${pathname === "/" ? "" : pathname}`;
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={absoluteUrl(image)} />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  );
}

export default Seo;
