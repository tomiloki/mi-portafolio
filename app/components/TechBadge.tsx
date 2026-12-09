import type { IconType } from "react-icons";
import {
  SiCloudflare,
  SiDjango,
  SiDocker,
  SiElectron,
  SiJupyter,
  SiLaravel,
  SiMariadb,
  SiPandas,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSap,
  SiScikitlearn,
  SiVercel,
  SiWordpress,
} from "react-icons/si";

const ICONS: Record<string, IconType> = {
  "Cloudflare R2": SiCloudflare,
  Django: SiDjango,
  Docker: SiDocker,
  Electron: SiElectron,
  Jupyter: SiJupyter,
  Laravel: SiLaravel,
  MariaDB: SiMariadb,
  Pandas: SiPandas,
  PHP: SiPhp,
  PostgreSQL: SiPostgresql,
  Python: SiPython,
  React: SiReact,
  SAP: SiSap,
  "scikit-learn": SiScikitlearn,
  Vercel: SiVercel,
  WordPress: SiWordpress,
};

export function TechList({ items }: { items: string[] }) {
  return (
    <ul className="tech-list" aria-label="Tecnologías">
      {items.map((name) => {
        const Icon = ICONS[name];
        return (
          <li key={name} className="tech-badge">
            {Icon ? <Icon aria-hidden="true" /> : null}
            {name}
          </li>
        );
      })}
    </ul>
  );
}
