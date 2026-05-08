"use client";

import { useState } from "react";
import styles from "./NewsletterForm.module.css";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Unesite ispravan email.");
      return;
    }

    setSent(true);
    setError("");
    setEmail("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <label htmlFor="newsletter-email">Prijava na newsletter</label>
      <p>Trendovi, saveti i kratke ideje za bolji digitalni proizvod — jednom mesečno.</p>
      <div className={styles.row}>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
            setSent(false);
          }}
          placeholder="Email adresa"
          aria-invalid={Boolean(error)}
        />
        <button type="submit">Prijavi se</button>
      </div>
      {error && <span className={styles.error}>{error}</span>}
      {sent && <span className={styles.success}>Uspešno ste prijavljeni.</span>}
    </form>
  );
}
