"use client";
import { SecondaryButton } from "@/components/ui";
import styles from "./index.module.css";
import Image from "next/image";

export default function NetworkSection() {
  return (
    <section className={styles.networkSectionWrapper}>
        <div className={styles.networkSectionImage} />
        <Image
          src="/assets/dots.svg"
          alt="Network section svg accent"
          className={styles.networkSectionSvg}
          height={254}
          width={264}
        />
        <div className={styles.networkSectionContent}>
          <h3 className={styles.networkSectionHeader}>
            Need to offer <span className={styles.networkSectionHeaderAccent}>nationwide</span> access to health care providers?
          </h3>
          <div className={styles.networkSectionContentRow}>
            <div className={styles.networkSectionContentContainer}>
              <p className={styles.networkSectionContentText}>
                MagnaCare has an extensive PPO network that includes all 50 states and Puerto Rico, with top-rated doctors and hospitals, as well as inpatient and outpatient services such as rehab centers, urgent care centers and ambulatory surgery centers.
              </p>
              <SecondaryButton onClick={() => alert("Contact us button clicked")}>Contact Us</SecondaryButton>
            </div>
            <div className={styles.networkSectionContentContainer}>
              <Image
                className={styles.networkSectionMap}
                src="/assets/map.svg"
                alt="Network section map"
                height={395}
                width={640}
              />
              <Image
                className={styles.networkSectionMarker}
                src="/assets/marker.svg"
                alt="Network section map marker"
                height={203}
                width={203}
              />
            </div>
          </div>
        </div>
    </section>
  );
}