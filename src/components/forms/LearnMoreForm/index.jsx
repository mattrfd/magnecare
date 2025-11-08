"use client";
import { Input, PrimaryButton } from "@/components/ui";
import styles from "./index.module.css";

export default function LearnMoreForm() {
  return (
    <form className={styles.learnMoreForm}>
      <Input
        type="text"
        placeholder="Email Address"
        aria-label="Email address"
      />
      <PrimaryButton type="submit" aria-label="Submit email for more information" onClick={() => alert("Learn more button clicked!")}>
        Learn More
      </PrimaryButton>
    </form>
  );
};