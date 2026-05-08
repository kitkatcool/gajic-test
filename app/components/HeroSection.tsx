import Image from "next/image";
import Link from "next/link";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero} id="pocetna">
      <div className={styles.inner}>
        <h1 className={styles.title}>
          Transformišemo ideje u digitalna rešenja koja prodaju
        </h1>
        <p className={styles.subtitle}>
          Dizajniramo i razvijamo web i digitalna iskustva koja nisu tu samo da izgledaju lepo,
          već da privuku pažnju, zadrže korisnike i donesu konkretne rezultate.
        </p>
        <Link href="/zapocni-projekat" className={styles.ctaBtn} aria-label="Započni projekat">
          Započni projekat
          <Image
            src="/gajic/icons/arrow-external.svg"
            alt=""
            width={14}
            height={14}
            className={styles.ctaIcon}
          />
        </Link>
      </div>
    </section>
  );
}
