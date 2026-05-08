import Image from "next/image";
import { notFound } from "next/navigation";
import CtaLink from "../../components/CtaLink";
import ContactSection from "../../components/ContactSection";
import ShowcaseStrip from "../../components/ShowcaseStrip";
import GajicFooter from "../../components/GajicFooter";
import GajicNavbar from "../../components/GajicNavbar";
import { getService, services } from "../../data/gajicContent";
import styles from "./service.module.css";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

const processIcons = [
  "/gajic/icons/process-discovery.svg",
  "/gajic/icons/process-design.svg",
  "/gajic/icons/process-dev.svg",
  "/gajic/icons/process-launch.svg",
];

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  const heroTitle = service.heroTitle || service.title;
  const heroSubtitle = service.heroSubtitle || service.intro;

  return (
    <div className={styles.page}>
      <GajicNavbar />
      <main className={styles.main}>
        {/* Hero */}
        <section className={styles.hero}>
          <h1 className={styles.heroTitle}>{heroTitle}</h1>
          <p className={styles.heroSub}>{heroSubtitle}</p>
          <div className={styles.heroCta}>
            <CtaLink href="/zapocni-projekat">Započni projekat</CtaLink>
          </div>
        </section>

        {/* Showcase strip */}
        <ShowcaseStrip
          variant="wide"
          items={service.gallery.map((src) => ({
            src,
            alt: `${service.title} primer`,
          }))}
        />

        {/* What-is section */}
        {service.whatIs ? (
          <section className={styles.textSection}>
            <span className={styles.label}>{service.whatIs.label}</span>
            <h2 className={styles.sectionTitle}>{service.whatIs.title}</h2>
            <div className={styles.prose}>
              {service.whatIs.paragraphs.map((p, i) => (
                <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
              ))}
            </div>
          </section>
        ) : (
          <section className={styles.textSection}>
            <span className={styles.label}>{service.eyebrow}</span>
            <h2 className={styles.sectionTitle}>Šta je {service.title.toLowerCase()}?</h2>
            <div className={styles.prose}>
              <p>{service.description}</p>
            </div>
          </section>
        )}

        {/* Approach section */}
        {service.approach ? (
          <section className={styles.textSection}>
            <h2 className={styles.sectionTitle}>{service.approach.title}</h2>
            <div className={styles.prose}>
              {service.approach.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <ol className={styles.numberedList}>
                {service.approach.listItems.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ol>
              <p>{service.approach.closing}</p>
            </div>
          </section>
        ) : null}

        {/* Process section */}
        <section className={styles.processSection}>
          <span className={styles.processLabel}>Proces rada</span>
          <p className={styles.processSub}>
            Digitalna rešenja osmišljena da unaprede korisničko iskustvo i donesu konkretne poslovne rezultate.
          </p>
          <div className={styles.processGrid}>
            {service.process.map((step, i) => (
              <article key={step.title} className={styles.processCard}>
                <div className={styles.processCardHeader}>
                  <Image
                    src={service.processIcons?.[i] || processIcons[i]}
                    alt=""
                    width={22}
                    height={22}
                    className={styles.processIcon}
                  />
                  <h3 className={styles.processCardTitle}>{step.title}</h3>
                </div>
                <p className={styles.processCardText}>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Deliverables section */}
        <section className={styles.textSection}>
          <h2 className={styles.sectionTitle}>
            {service.deliverablesTitle || "Šta dobijate:"}
          </h2>
          <ol className={styles.centeredList}>
            {(service.deliverablesItems || service.deliverables).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
          {service.deliverablesNote && (
            <p className={styles.note}>{service.deliverablesNote}</p>
          )}
        </section>

        {/* When/fit section */}
        <section className={styles.textSection}>
          <h2 className={styles.sectionTitle}>
            {service.fitTitle || `Kada je ${service.title.toLowerCase()} prava usluga za vas?`}
          </h2>
          {service.fitSubtitle && (
            <p className={styles.fitSub}>{service.fitSubtitle}</p>
          )}
          <ol className={styles.centeredList}>
            {(service.fitItems || service.fit).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        </section>

        {/* Contact section */}
        <ContactSection hideStartLink />
      </main>
      <GajicFooter />
    </div>
  );
}
