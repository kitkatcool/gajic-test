"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./FAQSection.module.css";

const faqItems = [
  {
    num: "01",
    question: "Kako da započnem saradnju?",
    answer:
      "Jednostavno! Popunite formu za projekat ili nam pošaljite poruku sa osnovnim informacijama o vašoj ideji.",
  },
  {
    num: "02",
    question: "Koliko traje izrada sajta ili aplikacije?",
    answer:
      "Vreme izrade zavisi od obima projekta. Obično dizajn traje 2–4 nedelje, a razvoj 4–12 nedelja. Dajemo preciznu procenu na prvom pozivu.",
  },
  {
    num: "03",
    question: "Da li radite redizajn sajtova i aplikacija?",
    answer:
      "Da, redizajn je jedan od naših čestih zadataka. Analiziramo postojeće rešenje i predlažemo unapređenja.",
  },
  {
    num: "04",
    question: "Da li nudite održavanje?",
    answer:
      "Da, nudimo mesečne pakete održavanja koji uključuju tehničku podršku, ažuriranja i praćenje performansi.",
  },
  {
    num: "05",
    question: "Kolika je cena projekta?",
    answer:
      "Cena zavisi od obima projekta. Kontaktirajte nas i dobićete besplatnu procenu prilagođenu vašim potrebama.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.label}>Pitanja i odgovori</span>
          <h2 className={styles.heading}>Imate pitanja? Imamo odgovore.</h2>
          <p className={styles.text}>
            Sve što treba da znate pre nego što započnemo saradnju jasno, konkretno i bez skrivenih detalja.
          </p>
          <p className={styles.text2}>
            Verujemo u jasnu komunikaciju i dobro definisan proces. Ako razmišljaš o saradnji, ovde počinje prvi korak.
          </p>
          <Link
            href="/zapocni-projekat"
            className={`${styles.ctaBtn} ${styles.ctaDesktop}`}
          >
            Započni projekat
            <Image
              src="/gajic/icons/arrow-external.svg"
              alt=""
              width={11}
              height={11}
              className={styles.ctaIcon}
            />
          </Link>
        </div>

        <div className={styles.right}>
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.num}
                className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ""}`}
              >
                <button
                  className={styles.faqBtn}
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.faqNum}>{item.num}</span>
                  <div className={styles.faqBody}>
                    <span className={styles.faqQuestion}>{item.question}</span>
                    {isOpen && (
                      <div className={styles.faqAnswer}>
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                  <span className={styles.faqToggle}>
                    {isOpen ? (
                      <span className={styles.minusBtn}>-</span>
                    ) : (
                      <span className={styles.plusBtn}>+</span>
                    )}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.footerMobile}>
        <Link
          href="/zapocni-projekat"
          className={styles.ctaBtn}
        >
          Započni projekat
          <Image
            src="/gajic/icons/arrow-external.svg"
            alt=""
            width={11}
            height={11}
            className={styles.ctaIcon}
          />
        </Link>
      </div>
    </section>
  );
}
