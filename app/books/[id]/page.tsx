"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { getBook, deleteBook } from "@/services/book.service";
import { Book } from "@/types/Book";
import styles from "./page.module.css";

export default function BookDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [book, setBook] = useState<Book | null>(null);

  useEffect(() => {
    async function loadBook() {
      try {
        const data = await getBook(id as string);
        setBook(data);
      } catch (error) {
        console.error(error);
      }
    }

    loadBook();
  }, [id]);

  async function handleDelete() {
    const confirmDelete = confirm(
      "Voulez-vous vraiment supprimer ce livre ?"
    );

    if (!confirmDelete) return;

    try {
      await deleteBook(id as string);
      alert("Livre supprimé avec succès.");
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la suppression.");
    }
  }

  if (!book) {
    return <h2 className={styles.loading}>Chargement...</h2>;
  }

  return (
    <div className={styles.container}>

      <div className={styles.back}>
        <Link href="/">← Retour au catalogue</Link>
        <span>/</span>
        <p>Détail du livre</p>
      </div>

      <div className={styles.content}>

        <div className={styles.left}>

          <div className={styles.imageCard}>
            <img
              src="https://covers.openlibrary.org/b/id/240727-L.jpg"
              alt={book.title}
            />
          </div>

          <div className={styles.statusCard}>
            <div className={styles.row}>
              <span>Statut actuel</span>

              <span
                className={
                  book.available
                    ? styles.available
                    : styles.borrowed
                }
              >
                ● {book.available ? "Disponible" : "Emprunté"}
              </span>
            </div>

            <hr />

            <div>
              <small>Localisation</small>

              <p>Étagère A-12, Section Technique</p>
            </div>
          </div>

        </div>

        <div className={styles.right}>

          <p className={styles.category}>
            {book.category.toUpperCase()}
          </p>

          <h1>{book.title}</h1>

          <h2>Par {book.author}</h2>

          <div className={styles.infos}>

            <div>
              <small>ISBN-13</small>
              <strong>{book.isbn}</strong>
            </div>

            <div>
              <small>Année d'édition</small>
              <strong>{book.publicationYear}</strong>
            </div>

            <div>
              <small>Format</small>
              <strong>Relié / 450 pages</strong>
            </div>

            <div>
              <small>Langue</small>
              <strong>Français</strong>
            </div>

          </div>

          <div className={styles.resume}>
            <h3>Résumé de l'ouvrage</h3>

            <p>{book.description}</p>
          </div>

          <div className={styles.actions}>

            <button
              className={styles.edit}
              onClick={() =>
                router.push(`/books/edit/${id}`)
              }
            >
              ✏ Modifier
            </button>

            <button
              className={styles.delete}
              onClick={handleDelete}
            >
              🗑 Supprimer le livre
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}