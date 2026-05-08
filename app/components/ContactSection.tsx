"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./ContactSection.module.css";

interface FormState {
  ime: string;
  prezime: string;
  email: string;
  kompanija: string;
  poruka: string;
}

interface ContactSectionProps {
  hideStartLink?: boolean;
}

export default function ContactSection({ hideStartLink = false }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    ime: "",
    prezime: "",
    email: "",
    kompanija: "",
    poruka: "",
  });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.ime.trim()) nextErrors.ime = "Unesite ime.";
    if (!form.prezime.trim()) nextErrors.prezime = "Unesite prezime.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Unesite ispravan email.";
    }
    if (!form.poruka.trim()) nextErrors.poruka = "Unesite poruku.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSent(true);
    setErrors({});
    setForm({ ime: "", prezime: "", email: "", kompanija: "", poruka: "" });
  };

  return (
    <section className={styles.section} id="kontakt">
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.label}>Kontakt</span>
          <h2 className={styles.heading}>
            Nisi siguran/na koja usluga ti je potrebna?
          </h2>
          <p className={styles.desc}>
            Ako nisi siguran/na da li ti je potreban dizajn, razvoj ili kompletna realizacija,
            pošalji nam poruku i pomoći ćemo ti da pronađeš pravo rešenje.
          </p>
          {!hideStartLink && (
            <Link href="/zapocni-projekat" className={styles.startLink}>
              Otvori detaljnu formu
            </Link>
          )}
          <div className={styles.imageWrap}>
            <Image
              src="/gajic/images/contact-person.jpg"
              alt="Konsultant"
              fill
              className={styles.contactImg}
            />
          </div>
        </div>

        <div className={styles.right}>
          {sent ? (
            <div className={styles.successMsg}>
              <p>Hvala! Poruka je primljena. Javićemo vam se uskoro.</p>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.row}>
                <div className={styles.formGroup}>
                  <label htmlFor="ime" className={styles.formLabel}>Ime</label>
                  <input
                    id="ime"
                    name="ime"
                    type="text"
                    className={styles.input}
                    value={form.ime}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.ime)}
                    required
                  />
                  {errors.ime && <span className={styles.errorText}>{errors.ime}</span>}
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="prezime" className={styles.formLabel}>Prezime</label>
                  <input
                    id="prezime"
                    name="prezime"
                    type="text"
                    className={styles.input}
                    value={form.prezime}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.prezime)}
                    required
                  />
                  {errors.prezime && <span className={styles.errorText}>{errors.prezime}</span>}
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.formLabel}>Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={styles.input}
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  required
                />
                {errors.email && <span className={styles.errorText}>{errors.email}</span>}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="kompanija" className={styles.formLabel}>Ime kompanije</label>
                <input
                  id="kompanija"
                  name="kompanija"
                  type="text"
                  className={styles.input}
                  value={form.kompanija}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="poruka" className={styles.formLabel}>Poruka</label>
                <textarea
                  id="poruka"
                  name="poruka"
                  className={`${styles.input} ${styles.textarea}`}
                  value={form.poruka}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.poruka)}
                  rows={6}
                  required
                />
                {errors.poruka && <span className={styles.errorText}>{errors.poruka}</span>}
              </div>

              <button type="submit" className={styles.submitBtn} aria-label="Pošalji poruku">
                Pošalji poruku
                <Image
                  src="/gajic/icons/arrow-external.svg"
                  alt=""
                  width={11}
                  height={11}
                  className={styles.submitIcon}
                />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
