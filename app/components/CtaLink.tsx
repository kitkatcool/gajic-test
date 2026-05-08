"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./CtaLink.module.css";

interface CtaLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}

export default function CtaLink({
  href,
  children,
  variant = "primary",
  className = "",
}: CtaLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return;

    e.preventDefault();
    if (href === "#pocetna") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
  };

  const classes = `${styles.link} ${variant === "outline" ? styles.outline : styles.primary} ${className}`;

  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} onClick={handleClick}>
        {children}
        <Image src="/gajic/icons/arrow-external.svg" alt="" width={11} height={11} className={styles.icon} />
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      <Image src="/gajic/icons/arrow-external.svg" alt="" width={11} height={11} className={styles.icon} />
    </Link>
  );
}
