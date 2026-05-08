import CtaLink from "../components/CtaLink";
import GajicFooter from "../components/GajicFooter";
import GajicNavbar from "../components/GajicNavbar";
import ProjectContactForm from "../components/ProjectContactForm";
import styles from "../services.module.css";

export default function StartProjectPage() {
  return (
    <div className={styles.page}>
      <GajicNavbar />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div>
            <span className={styles.eyebrow}>Forma Započni projekat</span>
            <h1 className={styles.title}>Započni projekat</h1>
            <p className={styles.subtitle}>
              Popuni osnovne informacije o ideji, usluzi i budžetu. Forma pokriva Figma ekran za početak projekta,
              validaciju i uspešnu potvrdu slanja.
            </p>
            <div className={styles.actions}>
              <CtaLink href="/usluge" variant="outline">Pogledaj usluge</CtaLink>
            </div>
          </div>
        </section>
        <section className={styles.figmaPanel}>
          <ProjectContactForm />
        </section>
      </main>
      <GajicFooter />
    </div>
  );
}
