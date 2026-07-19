"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

import BookCard from "@/components/BookCard/BookCard";
import SearchBar from "@/components/SearchBar/SearchBar";
import Filter from "@/components/Filter/Filter";
import { getBooks } from "@/services/book.service";
import { Book } from "@/types/Book";

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tous");

  useEffect(() => {
    async function loadBooks() {
      try {
        const data = await getBooks();
        setBooks(data);
        setFilteredBooks(data);
      } catch (error) {
        console.error(error);
      }
    }

    loadBooks();
  }, []);

  useEffect(() => {
    let result = books;

    if (search) {
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(search.toLowerCase()) ||
          book.author.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filter === "Disponible") {
      result = result.filter((book) => book.available);
    }

    if (filter === "Emprunté") {
      result = result.filter((book) => !book.available);
    }

    setFilteredBooks(result);
  }, [books, search, filter]);

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <h1>Catalogue des livres</h1>

        <p>
          Gérez efficacement votre collection de livres.
          Recherchez, filtrez et mettez à jour le statut
          de vos ouvrages en toute simplicité dans un
          environnement ordonné et professionnel.
        </p>
      </section>

      <section className={styles.controls}>
        <SearchBar value={search} onChange={setSearch} />

        <Filter value={filter} onChange={setFilter} />
      </section>

      <section className={styles.grid}>
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookCard
              key={book._id}
              book={book}
            />
          ))
        ) : (
          <p>Aucun livre trouvé.</p>
        )}
      </section>
    </div>
  );
}