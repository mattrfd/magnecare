"use client";
import Image from "next/image";
import styles from "./index.module.css";

export default function Header() {
  return (
    <div className={styles.header}>
      <Image
        className={styles.logo}
        src="/assets/logo.svg"
        alt="Magnacare Logo"
        width={234}
        height={26}
      />
      <button className={styles.navigationToggle} onClick={() => alert("Navigation toggle was clicked")}>
        <Image
          className={styles.navigationIcon}
          src="/assets/menu.svg"
          alt="Navigation Menu Icon"
          width={28}
          height={20}
        />
      </button>
    </div>
  );
}