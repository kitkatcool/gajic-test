import Image from "next/image";
import styles from "./ProcessRoadmap.module.css";

const steps = [
  {
    icon: "/gajic/icons/process-discovery.svg",
    title: "Analiza zahteva",
    text: "Definišemo ciljeve, publiku, funkcionalnosti i jasnu strukturu pre dizajna.",
  },
  {
    icon: "/gajic/icons/process-design.svg",
    title: "Dizajn sistema",
    text: "Kreiramo vizuelni pravac, komponente, ekrane i responsive ponašanje.",
  },
  {
    icon: "/gajic/icons/process-dev.svg",
    title: "Razvoj interfejsa",
    text: "Pretvaramo dizajn u stabilan kod, povezane rute, forme i interakcije.",
  },
  {
    icon: "/gajic/icons/process-launch.svg",
    title: "Finalna provera",
    text: "Proveravamo performanse, responzivnost, linkove i spremnost za lansiranje.",
  },
];

export default function ProcessRoadmap() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <span className={styles.label}>Naš pristup</span>
        <h2>Proces koji vodi od ideje do gotovog digitalnog proizvoda</h2>
        <p>Svaki korak je transparentan, jasno definisan i usmeren na rezultat.</p>
      </div>
      <div className={styles.grid}>
        {steps.map((step, index) => (
          <article key={step.title} className={styles.card}>
            <div className={styles.iconWrap}>
              <Image src={step.icon} alt="" width={22} height={22} />
            </div>
            <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
