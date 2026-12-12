import { Link, buttonVariants } from "@heroui/react";
import { ArrowDownIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";

const cover = import.meta.env.BASE_URL + "images/cover.jpg";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="folio-shell folio-hero">
      <div className="hero-copy">
        <p className="folio-kicker">Frontend development <span aria-hidden="true">/</span> UI design</p>
        <h1 id="hero-title">
          Designing for <em>the web.</em>
        </h1>
        <p className="hero-intro">
          I’m Sohom Mondal, a frontend developer and UI/UX designer based in India.
          I build responsive websites with React and Tailwind CSS.
        </p>
        <div className="hero-actions">
          <Link href="#projects" className={buttonVariants({ className: "folio-button", size: "lg" })}>
            Explore my work <ArrowDownIcon aria-hidden="true" className="size-4" />
          </Link>
          <Link href="#contact" className="folio-text-link">
            Get in touch <ArrowUpRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
      <figure className="hero-cover">
        <div className="hero-art">
          <img
            src={cover}
            alt="Vintage computer displaying a lime-green wireframe globe"
            width={1254}
            height={1254}
            fetchPriority="high"
          />
        </div>
      </figure>
    </section>
  );
}
