import { Chip } from "@heroui/react";

const skillGroups = [
  { title: "Frontend", skills: ["HTML & CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"] },
  { title: "Backend & data", skills: ["Node.js", "Python", "MySQL", "APIs", "MongoDB", "GraphQL"] },
];

export default function Skills() {
  return (
    <section className="folio-shell skills-section" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title" className="folio-heading">My <em>toolkit.</em></h2>
      <div className="skills-list">
        {skillGroups.map(({ title, skills }) => (
          <div className="skill-group" key={title}>
            <h3 className="folio-label">{title}</h3>
            <ul>
              {skills.map((skill) => (
                <li key={skill}>
                  <Chip variant="secondary"><Chip.Label>{skill}</Chip.Label></Chip>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
