import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          Bibliothèque Digitale
        </Link>

        <nav className={styles.nav}>
          <Link href="/" className={styles.active}>
            Accueil
          </Link>
        </nav>

        <Link href="/books/create" className={styles.button}>
          + Ajouter un livre
        </Link>
      </div>
    </header>
  );
}