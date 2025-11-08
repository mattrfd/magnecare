import styles from "./index.module.css";

export default function Notification() {
  return (
    <div className={styles.notification}>
      <span className={styles.notificationText}>
        This is an example of a notification message. It can be used to promote a specific campaign, etc.
      </span>
    </div>
  );
}