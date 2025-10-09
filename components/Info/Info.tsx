import Image from "next/image";
import styles from "./Info.module.css";

export default function Info() {
  return (
    <div className={styles.info}>
      <Image
        src="/images/avatar.png"
        alt="Avatar"
        width={120}
        height={120}
      />
      <div>
        <h3>Book a Session</h3>
        <p>Choose a date and time that is convenient for you to e-meet your stylist</p>
      </div>
    </div>
  )
}