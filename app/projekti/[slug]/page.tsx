import Image from "next/image";
import { notFound } from "next/navigation";
import CtaLink from "../../components/CtaLink";
import GajicFooter from "../../components/GajicFooter";
import GajicNavbar from "../../components/GajicNavbar";
import { getProject, projects } from "../../data/gajicContent";
import styles from "../../services.module.css";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <div className={styles.page}>
      <GajicNavbar />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div>
            <span className={styles.eyebrow}>Projekat strana</span>
            <h1 className={styles.title}>{project.title}</h1>
            <p className={styles.subtitle}>{project.overview}</p>
            <div className={styles.actions}>
              <CtaLink href="/zapocni-projekat">Započni sličan projekat</CtaLink>
              <CtaLink href="/projekti" variant="outline">Svi projekti</CtaLink>
            </div>
          </div>
          <div className={styles.media}>
            <Image
              src={project.image}
              alt={project.title}
              fill
              className={styles.heroImage}
              priority
              sizes="(max-width: 900px) 100vw, 520px"
            />
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.projectSlider} aria-label={`${project.title} galerija`}>
            <div className={styles.projectSliderTrack}>
              {[project.image, project.image, project.image, project.image, project.image, project.image, project.image, project.image].map((src, index) => (
                <div key={`${project.slug}-gallery-${index}`} className={styles.gallerySlide}>
                  <Image
                    src={src}
                    alt={`${project.title} galerija ${index + 1}`}
                    fill
                    className={styles.projectImage}
                    sizes="(max-width: 768px) 68vw, 260px"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className={styles.mockupStage}>
            <div className={styles.phoneMockups}>
              {[0, 1].map((index) => (
                <div key={index} className={styles.phoneFrame}>
                  <Image
                    src={project.image}
                    alt={`${project.title} ekran ${index + 1}`}
                    fill
                    className={styles.projectImage}
                    sizes="188px"
                  />
                </div>
              ))}
            </div>
            <div className={styles.projectCard}>
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
              <h2>O projektu</h2>
              <p>{project.overview}</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.wideGallery}>
            <article className={styles.metricCard}>
              <h3>Cilj projekta</h3>
              <p>{project.challenge}</p>
            </article>
            <article className={styles.metricCard}>
              <h3>Naše rešenje</h3>
              <p>{project.solution}</p>
            </article>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.centerHeader}>
            <span className={styles.eyebrow}>Rezultati</span>
            <h2 className={styles.sectionTitle}>Šta je isporučeno</h2>
          </div>
          <div className={styles.metricsGrid}>
            {project.results.map((item) => (
              <article key={item} className={styles.metricCard}>
                <Image src="/gajic/icons/check-circle.svg" alt="" width={18} height={18} className={styles.metricIcon} />
                <h3>{item}</h3>
                <p>Element implementiran kroz vizuelni sistem i jasnu korisničku putanju.</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.contact}>
          <span className={styles.eyebrow}>Kontakt</span>
          <h2>Želiš projekat poput {project.shortTitle}?</h2>
          <p>Popuni kratak upit i dobićeš predlog sledećih koraka.</p>
          <div className={styles.actions}>
            <CtaLink href="/zapocni-projekat">Započni projekat</CtaLink>
          </div>
        </section>
      </main>
      <GajicFooter />
    </div>
  );
}
