"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./TestimonialsSection.module.css";

const testimonials = [
  {
    quote:
      'Iskreno, najviše me iznenadilo koliko su brzo "uhvatili" šta zapravo želim. Nisam imao jasno definisan pravac na početku, ali su kroz par razgovora izvukli suštinu i pretvorili je u sajt koji sada stvarno radi posao.',
    name: "Marko Vuković",
    role: "Osnivač FitCore studija",
    avatar: "/gajic/images/reviewer-avatar.png",
  },
  {
    quote:
      "Profesionalan pristup, brza komunikacija i odličan rezultat. Preporučujem svima koji žele sajt koji zaista radi za njihov biznis.",
    name: "Ana Nikolić",
    role: "CEO StartUpBH",
    avatar: "/gajic/images/reviewer-avatar.png",
  },
  {
    quote:
      "Sajt je premašio sva naša očekivanja. Dizajn je moderan, jedinstven i u potpunosti odražava viziju našeg brenda. Proces izrade bio je izuzetno profesionalan i brz.",
    name: "Nikola Jovanović",
    role: "Direktor, NJ Trade",
    avatar: "/gajic/images/reviewer-avatar.png",
  },
  {
    quote:
      "Najbolja investicija za naš biznis ove godine. Sajt nije samo vizuelno apela, već je i izuzetno funkcionalan, što je odmah rezultiralo povećanim brojem upita.",
    name: "Stefan Marković",
    role: "Vlasnik Wood&Steel",
    avatar: "/gajic/images/reviewer-avatar.png",
  },
  {
    quote:
      "Saradnja je bila zaista besprekorna. Svaki detalj je pažljivo isplaniran od samog početka, a komunikacija je ostala na vrhunskom nivou tokom celog procesa realizacije.",
    name: "Filip Kostić",
    role: "Marketing Menadžer",
    avatar: "/gajic/images/reviewer-avatar.png",
  },
];

const avatarInitials = ["M", "N", "A", "S", "F"];

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Šta klijenti kažu</h2>
        <p className={styles.subtitle}>
          Iskustva onih koji su nam ukazali poverenje i sa nama gradili svoja digitalna rešenja.
        </p>
      </div>

      <div className={styles.card}>
        <div className={styles.leftPanel}>
          <div className={styles.ratingTop}>
            <div className={styles.ratingScore}>5.0</div>
            <Image
              src="/gajic/icons/stars-rating.svg"
              alt="5 stars"
              width={94}
              height={19}
              className={styles.starsImg}
            />
            <p className={styles.reviewCount}>20 + recenzija</p>
          </div>
          
          <div className={styles.ratingBottom}>
            <p className={styles.ratingDesc}>
              Iskustva klijenata koja potvrđuju kvalitet, posvećenost i rezultate koje isporučujemo.
            </p>
            <div className={styles.avatarGroup}>
              {avatarInitials.map((init) => (
                <div key={init} className={styles.avatarCircle}>{init}</div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.rightPanel}>
          <Image
            src="/gajic/icons/stars-review.svg"
            alt="5 stars"
            width={94}
            height={19}
            className={styles.starsReview}
          />
          
          <p className={styles.quote}>{t.quote}</p>
          
          <div className={styles.footer}>
            <div className={styles.authorRow}>
              <div className={styles.authorAvatar}>
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={40}
                  height={40}
                  className={styles.avatarImg}
                />
              </div>
              <div>
                <p className={styles.authorName}>{t.name}</p>
                <p className={styles.authorRole}>{t.role}</p>
              </div>
            </div>

            <div className={styles.navArrows}>
              <button
                className={styles.arrowBtn}
                onClick={() => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
                aria-label="Previous testimonial"
              >
                <Image src="/gajic/icons/arrow-prev.svg" alt="prev" width={20} height={4} />
              </button>
              <button
                className={styles.arrowBtn}
                onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
                aria-label="Next testimonial"
              >
                <Image
                  src="/gajic/icons/arrow-prev.svg"
                  alt="next"
                  width={20}
                  height={4}
                  className={styles.rotate}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
