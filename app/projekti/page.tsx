import Image from "next/image";
import Link from "next/link";
import CtaLink from "../components/CtaLink";
import GajicFooter from "../components/GajicFooter";
import GajicNavbar from "../components/GajicNavbar";
import NewsletterForm from "../components/NewsletterForm";
import { projects } from "../data/gajicContent";
import styles from "../services.module.css";

export default function ProjectsPage() {
  const webProjects = projects.filter((project) => project.category === "web");
  const appProjects = projects.filter((project) => project.category === "app");

  return (
    <div className={styles.page}>
      <GajicNavbar />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div>
            <span className={styles.eyebrow}>Pogledaj sve projekte</span>
            <h1 className={styles.title}>Projekti koji govore kroz rezultate</h1>
            <p className={styles.subtitle}>
              Web i mobile app projekti iz Figma dizajna povezani su u jednu funkcionalnu portfolio sekciju.
            </p>
            <div className={styles.actions}>
              <CtaLink href="/projekti/web-sajtovi">Web sajtovi</CtaLink>
              <CtaLink href="/projekti/mobilne-aplikacije" variant="outline">Mobile app</CtaLink>
            </div>
          </div>
          <div className={styles.media}>
            <Image
              src="/gajic/images/project-courtix.jpg"
              alt="Portfolio projekti"
              fill
              className={styles.heroImage}
              priority
              sizes="(max-width: 900px) 100vw, 520px"
            />
          </div>
        </section>

        <section className={styles.section} id="web">
          <div className={styles.centerHeader}>
            <span className={styles.eyebrow}>Pogledaj sve projekte web sajt</span>
            <h2 className={styles.sectionTitle}>Web projekti</h2>
          </div>
          <ProjectGrid projects={webProjects} />
        </section>

        <section className={styles.section} id="app">
          <div className={styles.centerHeader}>
            <span className={styles.eyebrow}>Pogledaj sve projekte mob app</span>
            <h2 className={styles.sectionTitle}>Mobile app projekti</h2>
          </div>
          <ProjectGrid projects={appProjects} />
        </section>

        <section className={styles.section}>
          <NewsletterForm />
        </section>
      </main>
      <GajicFooter />
    </div>
  );
}

function ProjectGrid({ projects: items }: { projects: typeof projects }) {
  return (
    <div className={styles.projectGrid}>
      {items.map((project) => (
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
  );
}
