"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import BookForm from "@/components/BookForm/BookForm";
import { getBook } from "@/services/book.service";
import { Book } from "@/types/Book";
import styles from "./page.module.css";

export default function EditBookPage() {
  const { id } = useParams();

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBook() {
      try {
        const data = await getBook(id as string);
        setBook(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadBook();
  }, [id]);

  if (loading) {
    return <h2>Chargement...</h2>;
  }

  if (!book) {
    return <h2>Livre introuvable.</h2>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Modifier le livre</h1>

        <p>Modifiez les informations du livre.</p>

        <BookForm book={book} />
      </div>
    </div>
  );
}