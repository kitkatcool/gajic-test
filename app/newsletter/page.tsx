import CtaLink from "../components/CtaLink";
import GajicFooter from "../components/GajicFooter";
import GajicNavbar from "../components/GajicNavbar";
import NewsletterForm from "../components/NewsletterForm";
import styles from "../services.module.css";

export default function NewsletterPage() {
  return (
    <div className={styles.page}>
      <GajicNavbar />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div>
            <span className={styles.eyebrow}>Prijava na newsletter</span>
            <h1 className={styles.title}>Kratke ideje za bolji digitalni proizvod</h1>
            <p className={styles.subtitle}>
              Newsletter ekran iz Figma dizajna sa funkcionalnom email validacijom i potvrdom prijave.
            </p>
            <div className={styles.actions}>
              <CtaLink href="/projekti" variant="outline">Pogledaj projekte</CtaLink>
            </div>
          </div>
        </section>
        <section className={styles.figmaPanel}>
          <NewsletterForm />
        </section>
      </main>
      <GajicFooter />
    </div>
  );
}
