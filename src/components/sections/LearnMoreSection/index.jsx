import styles from "./index.module.css";
import Image from "next/image";
import { LearnMoreForm } from "@/components/forms";

export default function LearnMoreSection() {
  return (
    <section className={styles.learnMoreSectionWrapper}>
      <div className={styles.learnMoreSectionContainer}>
        <Image
          src="/assets/cross.svg"
          alt="Cross accent"
          width={126}
          height={126}
          className={styles.learnMoreSectionAccent}
        />

        <div className={styles.learnMoreSection}>
          <LearnMoreForm />
          <p className={styles.learnMoreSectionContent}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>
        </div>
      </div>
    </section>
  );
}