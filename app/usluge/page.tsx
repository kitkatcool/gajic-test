import Image from "next/image";
import Link from "next/link";
import CtaLink from "../components/CtaLink";
import GajicFooter from "../components/GajicFooter";
import GajicNavbar from "../components/GajicNavbar";
import { services } from "../data/gajicContent";
import styles from "../services.module.css";

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <GajicNavbar />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div>
            <span className={styles.eyebrow}>Usluge</span>
            <h1 className={styles.title}>Dizajn i razvoj za digitalne proizvode koji imaju jasan cilj</h1>
            <p className={styles.subtitle}>
              Svaka usluga iz Figma dizajna ima poseban tok, jasne isporuke i CTA za početak projekta.
            </p>
            <div className={styles.actions}>
              <CtaLink href="/zapocni-projekat">Započni projekat</CtaLink>
              <CtaLink href="/projekti" variant="outline">Pogledaj projekte</CtaLink>
            </div>
          </div>
          <div className={styles.media}>
            <Image
              src="/gajic/images/showcase-1.jpg"
              alt="Gajic Agency usluge"
              fill
              className={styles.heroImage}
              priority
              sizes="(max-width: 900px) 100vw, 520px"
            />
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.serviceGrid}>
            {services.map((service) => (
              <article key={service.slug} className={styles.serviceCard}>
                <div className={styles.serviceTop}>
                  <Image src={service.icon} alt="" width={42} height={42} className={styles.serviceIcon} />
                  <h2>{service.title}</h2>
                </div>
                <p>{service.description}</p>
                <Link href={`/usluge/${service.slug}`} className={styles.cardLink}>
                  Saznaj više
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
