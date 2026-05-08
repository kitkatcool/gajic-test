"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./TaglineSection.module.css";

const stats = [
  { value: 3, suffix: "+", label: "Godine\niskustva" },
  { value: 20, suffix: "+", label: "Zadovoljnih klijenata" },
  { value: 10, suffix: "+", label: "Članova\ntima" },
  { value: 100, suffix: "%", label: "Fokus na rezultat" },
];

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const duration = 1500;
          const start = performance.now();
          const animate = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            setCount(Math.floor(progress * value));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className={styles.stat} ref={ref}>
      <div className={styles.statNumber}>
        <span className={styles.numValue}>{count}</span>
        <span className={styles.numSuffix}>{suffix}</span>
      </div>
      <p className={styles.statLabel}>{label}</p>
    </div>
  );
}

export default function TaglineSection() {
  return (
    <section className={styles.section}>
      <div className={styles.taglineWrap}>
        <p className={styles.tagline}>
          Dobar dizajn je{" "}
          <span className={styles.highlight}>strategija, psihologija i performans</span>
          {" "}spojeni u jedno digitalno iskustvo koje{" "}
          <span className={styles.highlight}>gradi poverenje i konvertuje</span>.
        </p>
      </div>

      <div className={styles.statsRow}>
        {stats.map((s) => (
          <StatCounter key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
