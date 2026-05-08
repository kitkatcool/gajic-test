import Image from "next/image";
import styles from "./ShowcaseStrip.module.css";

interface ShowcaseItem {
  src: string;
  alt: string;
}

const showcaseItems: ShowcaseItem[] = [
  { src: "/gajic/images/project-courtix.jpg", alt: "Courtix web dizajn" },
  { src: "/gajic/images/project-ferro.jpg", alt: "Ferro Decor online prodavnica" },
  { src: "/gajic/images/project-nike-new.png", alt: "Nike Tech web koncept" },
  { src: "/gajic/images/project-nike.svg", alt: "Nike e-commerce koncept" },
  { src: "/gajic/images/project-adidas.svg", alt: "Adidas digital kampanja" },
  { src: "/gajic/images/service-ad-app1.png", alt: "Health app dashboard" },
];

const webDesignItems = [
  { src: "/gajic/images/project-nike-new.png", alt: "Nike Tech web koncept" },
  { src: "/gajic/images/project-courtix.jpg", alt: "Courtix web dizajn" },
  { src: "/gajic/images/project-ferro.jpg", alt: "Ferro Decor online prodavnica" },
  { src: "/gajic/images/project-nike.svg", alt: "Nike e-commerce koncept" },
  { src: "/gajic/images/project-adidas.svg", alt: "Adidas digital kampanja" },
  { src: "/gajic/images/service-ad-app1.png", alt: "Health app dashboard" },
];

interface ShowcaseStripProps {
  variant?: "default" | "wide";
  items?: ShowcaseItem[];
}

export default function ShowcaseStrip({ variant = "default", items }: ShowcaseStripProps) {
  const stripItems = items || (variant === "wide" ? webDesignItems : showcaseItems);

  return (
    <div className={`${styles.wrapper} ${variant === "wide" ? styles.wide : ""}`}>
      <div className={styles.track}>
        {[...stripItems, ...stripItems].map((item, i) => (
          <div key={i} className={styles.card}>
            <Image
              src={item.src}
              alt={item.alt}
              width={640}
              height={384}
              className={styles.cardImg}
              sizes="(max-width: 768px) 72vw, 390px"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
