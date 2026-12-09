import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { ProjectGallery, type Shot } from "./ProjectGallery";
import { TechList } from "./TechBadge";

type Link = { href: string; label: string; kind: "code" | "external" };

type Props = {
  title: string;
  description: string;
  tags: string[];
  stack: string[];
  highlights?: string[];
  gallery?: { shots: Shot[]; width: number; height: number };
  links?: Link[];
};

export function ProjectItem({ title, description, tags, stack, highlights, gallery, links }: Props) {
  return (
    <article className={`project${gallery ? "" : " project--text"}`}>
      {gallery ? <ProjectGallery title={title} {...gallery} /> : null}

      <div className="project-body">
        <p className="project-tags">{tags.join(" · ")}</p>
        <h3>{title}</h3>
        <TechList items={stack} />
        <p>{description}</p>
        {highlights ? (
          <ul className="dash-list">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        {links?.length ? (
          <div className="project-links">
            {links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="pill-button">
                {link.kind === "code" ? <FaGithub aria-hidden="true" /> : <ExternalLink aria-hidden="true" />}
                {link.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
