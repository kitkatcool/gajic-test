"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "../data/gajicContent";
import styles from "./ProjectCarousel.module.css";

interface ProjectCarouselProps {
  projects: ProjectItem[];
}

export default function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    if (paused || projects.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % projects.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [paused, projects.length]);

  const goTo = (nextIndex: number) => {
    setIndex((nextIndex + projects.length) % projects.length);
  };

  return (
    <div
      className={styles.carousel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0]?.clientX ?? null;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current;
        const end = e.changedTouches[0]?.clientX;
        touchStart.current = null;
        setPaused(false);
        if (start === null || end === undefined) return;
        const delta = end - start;
        if (Math.abs(delta) > 38) goTo(index + (delta < 0 ? 1 : -1));
      }}
      aria-roledescription="carousel"
      aria-label="Istaknuti projekti"
    >
      <div className={styles.viewport}>
        <div className={styles.track} style={{ transform: `translateX(-${index * 100}%)` }}>
          {projects.map((project) => (
            <article key={project.slug} className={styles.slide} aria-roledescription="slide">
              <Link href={`/projekti/${project.slug}`} className={styles.imageWrap} aria-label={project.title}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className={styles.image}
                  sizes="(max-width: 768px) 100vw, 760px"
                  priority={index === 0}
                />
              </Link>
              <div className={styles.meta}>
                <div className={styles.tags}>
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <h3>{project.title}</h3>
                <p>{project.overview}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <button type="button" className={styles.arrow} onClick={() => goTo(index - 1)} aria-label="Prethodni projekat">
          <Image src="/gajic/icons/arrow-prev.svg" alt="" width={20} height={4} />
        </button>
        <div className={styles.dots}>
          {projects.map((project, dotIndex) => (
            <button
              key={project.slug}
              type="button"
              className={`${styles.dot} ${dotIndex === index ? styles.dotActive : ""}`}
              onClick={() => goTo(dotIndex)}
              aria-label={`Prikaži ${project.title}`}
              aria-current={dotIndex === index}
            />
          ))}
        </div>
        <button type="button" className={`${styles.arrow} ${styles.next}`} onClick={() => goTo(index + 1)} aria-label="Sledeći projekat">
          <Image src="/gajic/icons/arrow-prev.svg" alt="" width={20} height={4} />
        </button>
      </div>
    </div>
  );
}
