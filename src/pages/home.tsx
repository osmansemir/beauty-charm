import About from "@/components/about";
import Contact from "@/components/contact";
import Hero from "@/components/hero";
import Services from "@/components/services";

function Home() {
  return (
    <div className="container-page">
      <Hero />
      <About />
      <Services />
      <Contact />
    </div>
  );
}

export default Home;
