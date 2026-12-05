import { Link } from "react-router-dom";
import Seo from "@/components/seo";
import { Button } from "@/components/ui/button";

function NotFound() {
  return (
    <section className="container-page py-24 text-center md:py-32">
      <Seo title="Page not found" />
      <meta name="robots" content="noindex" />
      <p className="font-script text-4xl text-rose">Oops</p>
      <h1 className="text-4xl md:text-6xl">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-ink-soft">
        The page you're looking for has moved or doesn't exist.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link to="/">Back to home</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link to="/services">See services</Link>
        </Button>
      </div>
    </section>
  );
}

export default NotFound;
