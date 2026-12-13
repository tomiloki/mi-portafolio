import Image from "next/image";
import { Briefcase, CodeXml, Mail, UserRound } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { AnimatedSection } from "./components/AnimatedSection";
import { ProjectItem } from "./components/ProjectItem";
import { SectionTitle } from "./components/SectionTitle";
import { TechList } from "./components/TechBadge";

const EMAIL = "tomiescalantte@gmail.com";
const GITHUB = "https://github.com/tomiloki";
const LINKEDIN = "https://www.linkedin.com/in/tomas-escalante-o/";

const EXPERIENCE = [
  {
    role: "Desarrollador Full Stack",
    company: "LeveraWeb",
    period: "Mayo 2026 - Actualidad",
    note: "Práctica profesional, luego freelance",
    points: [
      "Integración con ERP corporativos de 2 clientes (SAP y Softland) para sincronizar stock y ventas entre sitio web, Mercado Libre y otros canales, eliminando la actualización manual de stock.",
      "Integración con marketplaces y couriers: APIs de Mercado Libre y Envíame para pedidos y despachos.",
      "Desarrollo de procesos ETL en Windmill para automatizar el flujo de datos entre sistemas.",
      "Desarrollo de sitios web para clientes y mantención de sitios en producción sobre WordPress.",
      "Gestión de servidores con Docker, migraciones y backups en Cloudflare R2.",
    ],
    stack: ["SAP", "Softland", "Mercado Libre API", "Envíame", "Windmill", "WordPress", "Docker", "Cloudflare R2"],
  },
];

const AUTOPARTS_SHOTS = [
  { src: "/projects/autoparts/1-portada.jpg", label: "Portada" },
  { src: "/projects/autoparts/2-catalogo.jpg", label: "Catálogo" },
  { src: "/projects/autoparts/3-producto.jpg", label: "Producto" },
  { src: "/projects/autoparts/4-carrito.jpg", label: "Carrito" },
  { src: "/projects/autoparts/5-orden.jpg", label: "Orden y pago" },
  { src: "/projects/autoparts/6-admin.jpg", label: "Panel admin" },
];

const ACE_SHOTS = [
  { src: "/projects/ace/1-inicio.jpg", label: "Inicio" },
  { src: "/projects/ace/2-locaciones.jpg", label: "Locaciones" },
  { src: "/projects/ace/3-pantallas.jpg", label: "Pantallas" },
  { src: "/projects/ace/4-contenidos.jpg", label: "Contenidos" },
  { src: "/projects/ace/5-playlist.jpg", label: "Playlist" },
  { src: "/projects/ace/6-programacion.jpg", label: "Programación" },
  { src: "/projects/ace/7-monitoreo.jpg", label: "Monitoreo" },
];

const LIVIO_SHOTS = [
  { src: "/projects/livio/1-monitoreo.jpg", label: "Monitoreo" },
  { src: "/projects/livio/2-ruta-en-curso.jpg", label: "Ruta en curso" },
  { src: "/projects/livio/3-rutas.jpg", label: "Rutas del día" },
  { src: "/projects/livio/4-armado-de-ruta.jpg", label: "Armado de ruta" },
  { src: "/projects/livio/5-pedidos.jpg", label: "Pedidos" },
];

const ATRASOS_SHOTS = [
  { src: "/projects/atrasos/1-atrasos.png", label: "Atrasos" },
  { src: "/projects/atrasos/2-dia.png", label: "Por día" },
  { src: "/projects/atrasos/3-variables.png", label: "Variables" },
  { src: "/projects/atrasos/4-confusion.png", label: "Matriz de confusión" },
  { src: "/projects/atrasos/5-umbral.png", label: "Umbral" },
  { src: "/projects/atrasos/6-segmentos.png", label: "Segmentos" },
];

export default function Home() {
  return (
    <main className="page">
      <section id="inicio" className="hero">
        <Image src="/foto.png" alt="Tomás Escalante" width={160} height={160} className="hero-avatar" priority />
        <h1>Tomás Escalante</h1>
        <p className="hero-summary">
          <span className="accent">Desarrollador full stack</span> de Santiago, Chile. Desarrollo web,
          backend e integraciones entre sistemas.
        </p>
        <div className="hero-links">
          <a href={`mailto:${EMAIL}`} className="pill-button">
            <Mail aria-hidden="true" strokeWidth={1.75} />
            Correo
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="pill-button">
            <FaLinkedin aria-hidden="true" />
            LinkedIn
          </a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="pill-button">
            <FaGithub aria-hidden="true" />
            GitHub
          </a>
        </div>
      </section>

      <section id="experiencia" className="section">
        <AnimatedSection>
          <SectionTitle icon={Briefcase}>Experiencia</SectionTitle>
          <ol className="timeline">
            {EXPERIENCE.map((job) => (
              <li key={job.company} className="timeline-item">
                <div className="timeline-meta">
                  <h3>{job.role}</h3>
                  <p className="timeline-company">{job.company}</p>
                  <p className="timeline-period">{job.period}</p>
                  <p className="timeline-period">{job.note}</p>
                </div>
                <div className="timeline-body">
                  <ul className="dash-list">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <TechList items={job.stack} />
                </div>
              </li>
            ))}
          </ol>
        </AnimatedSection>
      </section>

      <section id="proyectos" className="section">
        <AnimatedSection>
          <SectionTitle icon={CodeXml}>Proyectos</SectionTitle>
          <div className="project-list">
            <ProjectItem
              title="AutoParts"
              tags={["Proyecto personal", "Demo en vivo"]}
              gallery={{ shots: AUTOPARTS_SHOTS, width: 1536, height: 864 }}
              stack={["Django", "DRF", "React", "PostgreSQL", "Webpay", "Vercel"]}
              description="E-commerce de repuestos B2C y B2B: tienda, canal para distribuidores, pagos con Webpay y panel de administración."
              highlights={[
                "Canal para distribuidores con precios mayoristas y aprobación de cuentas.",
                "Pagos con Webpay en ambiente de integración.",
                "Panel de administración con métricas de ventas, pedidos, ofertas y portada.",
              ]}
              links={[
                { href: "https://github.com/tomiloki/AutoParts", label: "Código", kind: "code" },
                { href: "https://autoparts-web-eight.vercel.app", label: "Demo", kind: "external" },
              ]}
            />

            <ProjectItem
              title="ACE — Cartelería digital"
              tags={["Proyecto de título", "2026"]}
              gallery={{ shots: ACE_SHOTS, width: 1536, height: 795 }}
              stack={["Laravel", "Filament", "MariaDB", "Electron", "Docker", "Azure"]}
              description="Plataforma para administrar pantallas a distancia y programar su contenido por fechas y horarios, hecha para el cliente Lumina Motion."
              highlights={[
                "Liderazgo de un equipo de 3: definición de sprints, reparto de tareas y revisión de PRs.",
                "Diseño de la arquitectura, API, BD y desarrollo del frontend.",
                "Incorporación de agentes de IA al desarrollo, con revisión del código generado antes de cada entrega.",
              ]}
            />

            <ProjectItem
              title="Predicción de atrasos en última milla"
              tags={["Proyecto académico", "Minería de datos"]}
              gallery={{ shots: ATRASOS_SHOTS, width: 1200, height: 680 }}
              stack={["Python", "scikit-learn", "XGBoost", "Pandas", "Jupyter"]}
              description="Proyecto de minería de datos con CRISP-DM sobre datos reales de rutas: modelos para anticipar qué entregas de última milla llegarán tarde y cuánto se atrasarán."
              highlights={[
                "Clasificación y regresión con Random Forest, XGBoost y regresión logística; clustering con KMeans y GMM para agrupar entregas por nivel de riesgo.",
                "Variables construidas solo con información pasada, partición temporal y validación cruzada por tiempo para evitar fuga de datos.",
                "Umbral de alerta elegido según el costo de cada error, pensando en cómo lo usaría una torre de control.",
              ]}
              links={[
                { href: "https://github.com/tomiloki/last-mile-delay-prediction", label: "Código", kind: "code" },
                {
                  href: "https://github.com/tomiloki/last-mile-delay-prediction/blob/main/Informe_Final_Mineria.pdf",
                  label: "Informe",
                  kind: "external",
                },
              ]}
            />

            <ProjectItem
              title="Livio — SaaS logístico B2B"
              tags={["Proyecto propio", "En desarrollo"]}
              gallery={{ shots: LIVIO_SHOTS, width: 1536, height: 864 }}
              stack={["Node.js", "Express", "PostgreSQL", "Next.js", "React Native"]}
              description="Software para pymes de reparto que hoy operan con WhatsApp, Excel y llamadas. Validé el problema con empresas del rubro y hoy estoy desarrollando el producto."
              highlights={[
                "Diseño del flujo del día: pedido por WhatsApp, asignación del operador, entrega con foto, firma y GPS, y cierre de jornada.",
                "Arquitectura multi-tenant en Node.js y PostgreSQL, con roles por empresa y registros de entrega que no se pueden modificar.",
              ]}
            />
          </div>
        </AnimatedSection>
      </section>

      <section id="sobre-mi" className="section">
        <AnimatedSection>
          <SectionTitle icon={UserRound}>Sobre mí</SectionTitle>
          <div className="about">
            <p>
              Desarrollador full stack egresado de Ingeniería en Informática (Duoc UC), con experiencia en
              desarrollo web. Trabajo en el <span className="mark">diseño de la arquitectura, el backend y el
              frontend</span>, y tengo facilidad para <span className="mark">liderar equipos</span>, entender lo
              que necesita un cliente y explicar lo técnico en lenguaje simple.
            </p>
            <Image src="/foto.png" alt="Tomás Escalante" width={380} height={380} className="about-photo" />
          </div>
        </AnimatedSection>
      </section>
    </main>
  );
}
