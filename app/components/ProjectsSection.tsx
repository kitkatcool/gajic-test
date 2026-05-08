import Image from "next/image";
import Link from "next/link";
import { projects } from "../data/gajicContent";
import ProjectCarousel from "./ProjectCarousel";
import styles from "./ProjectsSection.module.css";

export default function ProjectsSection() {
  return (
    <section className={styles.section} id="projekti">
      <div className={styles.header}>
        <span className={styles.label}>Projekti</span>
        <h2 className={styles.title}>Radovi koji govore umesto nas</h2>
        <p className={styles.subtitle}>
          Digitalni proizvodi dizajnirani sa fokusom na jasnoću, funkcionalnost i dugoročni rast.
        </p>
      </div>

      <ProjectCarousel projects={projects} />

      <div className={styles.grid}>
        {projects.slice(0, 4).map((project) => (
          <div key={project.title} className={styles.card}>
            <Link
              href={`/projekti/${project.slug}`}
              className={styles.imageWrap}
              aria-label={`Otvori projekat ${project.title}`}
            >
              <Image
                src={project.image}
                alt={project.title}
                width={500}
                height={309}
                className={styles.projectImg}
                sizes="(max-width: 768px) 100vw, 500px"
              />
            </Link>
            <div className={styles.cardMeta}>
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
                <Link
                  href={`/projekti/${project.slug}`}
                  className={styles.visitBtn}
                  aria-label={`Otvori ${project.title}`}
                >
                  Pogledaj projekat
                  <Image
                    src="/gajic/icons/arrow-external.svg"
                    alt=""
                    width={10}
                    height={10}
                    className={styles.visitArrow}
                  />
                </Link>
              </div>
              <h3 className={styles.projectTitle}>{project.title}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.cta}>
        <Link href="/projekti" className={styles.portfolioBtn} aria-label="Pogledaj ceo portfolio">
          Pogledaj ceo portfolio
          <Image
            src="/gajic/icons/arrow-external.svg"
            alt=""
            width={11}
            height={11}
            className={styles.portfolioArrow}
          />
        </Link>
      </div>
    </section>
  );
}
