import { useParams } from "react-router-dom";

function ServiceDetail() {
  const { slug } = useParams();
  return <h1 className="font-serif text-4xl py-10">{slug}</h1>;
}

export default ServiceDetail;
