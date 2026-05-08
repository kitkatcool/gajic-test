import Image from "next/image";
import Link from "next/link";
import { services } from "../data/gajicContent";
import styles from "./ServicesSection.module.css";

export default function ServicesSection() {
  return (
    <section className={styles.section} id="usluge">
      <div className={styles.header}>
        <span className={styles.label}>Usluge</span>
        <h2 className={styles.title}>Šta nudimo</h2>
        <p className={styles.subtitle}>
          Digitalna rešenja osmišljena da unaprede korisničko iskustvo i donesu konkretne poslovne rezultate.
        </p>
      </div>

      <div className={styles.grid}>
        {services.map((svc) => (
          <div key={svc.title} className={styles.card}>
            <div className={styles.cardTop}>
              <Image
                src={svc.icon}
                alt={svc.title}
                width={45}
                height={45}
                className={styles.icon}
              />
              <h3 className={styles.cardTitle}>{svc.title}</h3>
            </div>
            <p className={styles.cardDesc}>{svc.description}</p>
            <div className={styles.cardFooter}>
              <Link href={`/usluge/${svc.slug}`} className={styles.learnBtn} aria-label={`Saznaj više o ${svc.title}`}>
                Saznaj više
                <Image
                  src="/gajic/icons/arrow-icon.svg"
                  alt=""
                  width={11}
                  height={11}
                  className={styles.arrowIcon}
                />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
