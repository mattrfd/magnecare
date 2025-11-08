import Image from "next/image";
import styles from "./index.module.css";

export default function HeroSection() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroSectionRadialGradient} />
      <div className={styles.heroSectionContent}>
        <div className={styles.heroSectionContentInner}>
          <h2 className={styles.heroSectionSubtitle}>Choose Your</h2>
          <Image
            className={styles.heroSectionMainImage}
            src="/assets/access.svg"
            alt="Image of doctor and patient"
            height={548}
            width={900}
          />

          <div className={styles.heroSectionBand1} />
          <div className={styles.heroSectionBand2} />
        </div>
      </div>
      <Image
        className={styles.heroSectionImage1}
        src="/assets/img-3.png"
        alt="Image of doctor taking notes"
        height={391}
        width={302}
      />
      <div className={styles.heroSectionRow}>
        <Image
          src="/assets/img-2.png"
          alt="Image of doctor and patient"
          height={508}
          width={369}
        />
        <p className={styles.heroSectionDescription}>
          Expand your provider network <span className={styles.heroSectionDescriptionAccent}>anywhere</span> in the country. Or lease just the network locations you need. With MagnaCare Access, <strong>the choice is yours.</strong>
        </p>
      </div>
    </section>
  );
}