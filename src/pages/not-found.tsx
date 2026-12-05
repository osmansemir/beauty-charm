import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="font-serif text-4xl">Page not found</h1>
      <Link to="/" className="underline mt-4 inline-block">
        Back to home
      </Link>
    </div>
  );
}

export default NotFound;
