"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./ProjectContactForm.module.css";

interface ProjectFormState {
  ime: string;
  prezime: string;
  email: string;
  kompanija: string;
  opis: string;
}

const initialForm: ProjectFormState = {
  ime: "",
  prezime: "",
  email: "",
  kompanija: "",
  opis: "",
};

export default function ProjectContactForm() {
  const [form, setForm] = useState<ProjectFormState>(initialForm);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof ProjectFormState, string>>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof ProjectFormState, string>> = {};

    if (!form.ime.trim()) nextErrors.ime = "Unesite ime.";
    if (!form.prezime.trim()) nextErrors.prezime = "Unesite prezime.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Unesite ispravan email.";
    }
    if (!form.opis.trim()) nextErrors.opis = "Ukratko opišite projekat.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSent(true);
    setErrors({});
    setForm(initialForm);
  };

  if (sent) {
    return (
      <div className={styles.success}>
        <h2>Hvala na prijavi.</h2>
        <p>Primili smo osnovne informacije i javljamo se sa sledećim korakom.</p>
        <button type="button" className={styles.resetBtn} onClick={() => setSent(false)}>
          Pošalji novi upit
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <label className={styles.group}>
          Ime
          <input name="ime" value={form.ime} onChange={handleChange} aria-invalid={Boolean(errors.ime)} />
          {errors.ime && <span>{errors.ime}</span>}
        </label>
        <label className={styles.group}>
          Prezime
          <input name="prezime" value={form.prezime} onChange={handleChange} aria-invalid={Boolean(errors.prezime)} />
          {errors.prezime && <span>{errors.prezime}</span>}
        </label>
      </div>
      <label className={styles.group}>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} />
        {errors.email && <span>{errors.email}</span>}
      </label>
      <label className={styles.group}>
        Ime kompanije
        <input name="kompanija" value={form.kompanija} onChange={handleChange} />
      </label>
      <label className={styles.group}>
        Poruka
        <textarea name="opis" rows={6} value={form.opis} onChange={handleChange} aria-invalid={Boolean(errors.opis)} />
        {errors.opis && <span>{errors.opis}</span>}
      </label>
      <button type="submit" className={styles.submitBtn}>
        Pošalji upit
        <Image src="/gajic/icons/arrow-external.svg" alt="" width={11} height={11} className={styles.icon} />
      </button>
    </form>
  );
}
