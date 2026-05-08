"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./GajicFooter.module.css";

const navLinks = [
  { label: "Početna", href: "/" },
  { label: "Usluge", href: "/usluge" },
  { label: "Projekti", href: "/projekti" },
  { label: "Kontakt", href: "/zapocni-projekat" },
];
const serviceLinks = [
  { label: "Web dizajn", href: "/usluge/web-dizajn" },
  { label: "App dizajn", href: "/usluge/app-dizajn" },
  { label: "Web razvoj", href: "/usluge/web-razvoj" },
  { label: "App razvoj", href: "/usluge/app-razvoj" },
];
const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "Twitter", href: "https://x.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Linkedin", href: "https://www.linkedin.com/" },
];

export default function GajicFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandCol}>
          <Image
            src="/gajic/footer-logo.png"
            alt="Gajic Agency"
            width={122}
            height={46}
            className={styles.logo}
          />
          <p className={styles.brandDesc}>
            Gradimo digitalna iskustva koja kombinuju dizajn, funkcionalnost i strategiju.
            Naš fokus je na rešenjima koja grade poverenje, jačaju brend i podržavaju rast.
          </p>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Navigacija</h4>
          <ul className={styles.colLinks}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={styles.colLink}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Naše usluge</h4>
          <ul className={styles.colLinks}>
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={styles.colLink}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Zapratite nas</h4>
          <ul className={styles.colLinks}>
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={styles.colLink}
                  aria-label={link.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright}>2026 © GajicAgency | Sva prava zadržana</p>
      </div>
    </footer>
  );
}
