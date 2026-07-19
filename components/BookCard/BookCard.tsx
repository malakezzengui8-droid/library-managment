"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteBook } from "@/services/book.service";
import { Book } from "@/types/Book";
import styles from "./BookCard.module.css";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  const router = useRouter();

  async function handleDelete() {
    const confirmDelete = confirm(
      "Voulez-vous supprimer ce livre ?"
    );

    if (!confirmDelete) return;

    try {
      await deleteBook(book._id);

      alert("Livre supprimé.");

      router.refresh();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img
          src="https://covers.openlibrary.org/b/id/240727-L.jpg"
          alt={book.title}
          className={styles.image}
        />

        <span
          className={`${styles.badge} ${
            book.available
              ? styles.available
              : styles.borrowed
          }`}
        >
          {book.available ? "Disponible" : "Emprunté"}
        </span>
      </div>

      <div className={styles.content}>
        <h2>{book.title}</h2>

        <p className={styles.author}>
          {book.author}
        </p>

        <div className={styles.tags}>
          <span>{book.category}</span>

          <span>{book.publicationYear}</span>
        </div>

        <div className={styles.actions}>
          <Link href={`/books/${book._id}`}>
            Détails
          </Link>

          <div className={styles.icons}>
            <Link href={`/books/edit/${book._id}`}>
              ✏️
            </Link>

            <button onClick={handleDelete}>
              🗑️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}