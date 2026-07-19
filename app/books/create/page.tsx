import BookForm from "@/components/BookForm/BookForm";
import styles from "./page.module.css";

export default function CreateBookPage() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>

        <h1>Nouveau Livre</h1>

        <p>
          Veuillez remplir les détails du livre pour enrichir la collection.
        </p>

        <BookForm />

      </div>
    </div>
  );
}