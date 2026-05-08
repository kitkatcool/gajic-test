"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./GajicNavbar.module.css";

const navLinks = [
  { label: "Početna", href: "/" },
  { label: "Usluge", href: "/usluge" },
  { label: "Projekti", href: "/projekti" },
  { label: "Kontakt", href: "/zapocni-projekat" },
];

export default function GajicNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setMenuOpen(false);
      if (href === "#pocetna") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.logo} aria-label="Gajic Agency početna">
          <Image
            src="/gajic/logo.png"
            alt="Gajic Agency logo"
            width={172}
            height={146}
            priority
          />
        </Link>

        <ul className={styles.links}>
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={styles.navLink}
                onClick={(e) => handleAnchorClick(e, link.href)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/zapocni-projekat"
          className={styles.ctaBtn}
          onClick={(e) => handleAnchorClick(e, "/zapocni-projekat")}
          aria-label="Zakaži poziv"
        >
          Zakaži poziv
          <Image
            src="/gajic/icons/phone-icon.svg"
            alt=""
            width={18}
            height={18}
            className={styles.phoneIcon}
          />
        </Link>

        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </nav>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""}`}>
        <ul className={styles.mobileLinks}>
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={styles.mobileLink}
                onClick={(e) => handleAnchorClick(e, link.href)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/zapocni-projekat"
          className={`${styles.ctaBtn} ${styles.mobileCta}`}
          onClick={(e) => handleAnchorClick(e, "/zapocni-projekat")}
        >
          Zakaži poziv
          <Image
            src="/gajic/icons/phone-icon.svg"
            alt=""
            width={18}
            height={18}
            className={styles.phoneIcon}
          />
        </Link>
      </div>
    </header>
  );
}
