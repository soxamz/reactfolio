import { Card, Chip, Link } from "@heroui/react";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

const projects = [
  { name: "Sprinkles", href: "", image: "sprinkles.webp", category: "Food & hospitality", description: "A restaurant website." },
  { name: "Paper Bag", href: "", image: "paper-bag.webp", category: "E-commerce", description: "An online shopping website." },
  { name: "My Blogs", href: "", image: "my-blogs.webp", category: "Publishing", description: "A personal blogging website." },
  { name: "Canopy", href: "", image: "canopy.webp", category: "Education", description: "An online educational website." },
];

export default function Projects() {
  return (
    <section className="folio-night work-section" data-theme="dark" id="projects" aria-labelledby="projects-title">
      <div className="folio-shell">
        <div className="section-heading-row">
          <h2 id="projects-title" className="folio-heading">Selected <em>work.</em></h2>
          <p>Projects built with React and Tailwind CSS.</p>
        </div>
        <div className="work-grid">
          {projects.map(({ name, href, image, category, description }) => (
            <Card key={name} className="work-card">
              <div className="work-image">
                <img
                  src={`${import.meta.env.BASE_URL}images/${image}`}
                  alt=""
                  width={800}
                  height={800}
                  loading="lazy"
                />
              </div>
              <Card.Content className="work-details">
                <div>
                  <h3>
                    {href ? <Link href={href}>{name} <ArrowUpRightIcon className="size-4" aria-hidden="true" /></Link> : name}
                  </h3>
                  <p>{description}</p>
                </div>
                <Chip variant="secondary" size="sm" className="work-category">
                  <Chip.Label>{category}</Chip.Label>
                </Chip>
              </Card.Content>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
