import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className="container">
        <strong className={styles.logo}>6037 Venture Partnership</strong>
      </div>
    </header>
  );
}
