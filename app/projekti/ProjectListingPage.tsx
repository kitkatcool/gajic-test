import Image from "next/image";
import Link from "next/link";
import CtaLink from "../components/CtaLink";
import GajicFooter from "../components/GajicFooter";
import GajicNavbar from "../components/GajicNavbar";
import type { ProjectItem } from "../data/gajicContent";
import styles from "../services.module.css";

interface ProjectListingPageProps {
  eyebrow: string;
  title: string;
  description: string;
  projects: ProjectItem[];
  alternateHref: string;
  alternateLabel: string;
}

export default function ProjectListingPage({
  eyebrow,
  title,
  description,
  projects,
  alternateHref,
  alternateLabel,
}: ProjectListingPageProps) {
  return (
    <div className={styles.page}>
      <GajicNavbar />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div>
            <span className={styles.eyebrow}>{eyebrow}</span>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.subtitle}>{description}</p>
            <div className={styles.actions}>
              <CtaLink href={alternateHref} variant="outline">{alternateLabel}</CtaLink>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.projectGrid}>
            {projects.map((project) => (
              <article key={project.slug} className={styles.projectCard}>
                <Link href={`/projekti/${project.slug}`} className={styles.projectMedia} aria-label={project.title}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className={styles.projectImage}
                    sizes="(max-width: 768px) 100vw, 520px"
                  />
                </Link>
                <div className={styles.tags}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
                <h2>{project.title}</h2>
                <p>{project.overview}</p>
                <Link href={`/projekti/${project.slug}`} className={styles.cardLink}>
                  Pogledaj projekat
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <GajicFooter />
    </div>
  );
}
