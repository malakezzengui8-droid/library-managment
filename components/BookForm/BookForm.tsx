"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createBook, updateBook } from "@/services/book.service";
import { Book } from "@/types/Book";
import styles from "./BookForm.module.css";

interface BookFormProps {
  book?: Book;
}

export default function BookForm({ book }: BookFormProps) {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    isbn: "",
    category: "",
    publicationYear: "",
    description: "",
    available: true,
  });

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        category: book.category,
        publicationYear: String(book.publicationYear),
        description: book.description,
        available: book.available,
      });
    }
  }, [book]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const data = {
        ...formData,
        publicationYear: Number(formData.publicationYear),
      };

      if (book) {
        await updateBook(book._id, data);
        alert("Livre modifié avec succès !");
      } else {
        await createBook(data);
        alert("Livre ajouté avec succès !");
      }

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Une erreur est survenue.");
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>

      <div className={styles.group}>
        <label>Titre *</label>

        <input
          type="text"
          name="title"
          placeholder="Ex : Les Misérables"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.row}>

        <div className={styles.group}>
          <label>Auteur *</label>

          <input
            type="text"
            name="author"
            placeholder="Victor Hugo"
            value={formData.author}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.group}>
          <label>ISBN *</label>

          <input
            type="text"
            name="isbn"
            placeholder="978-3-16-148410-0"
            value={formData.isbn}
            onChange={handleChange}
            required
          />
        </div>

      </div>

      <div className={styles.row}>

        <div className={styles.group}>
          <label>Catégorie *</label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Sélectionner une catégorie</option>
            <option>Roman</option>
            <option>Science</option>
            <option>Informatique</option>
            <option>Histoire</option>
            <option>Philosophie</option>
          </select>
        </div>

        <div className={styles.group}>
          <label>Année de publication *</label>

          <input
            type="number"
            name="publicationYear"
            placeholder="2024"
            value={formData.publicationYear}
            onChange={handleChange}
            required
          />
        </div>

      </div>

      <div className={styles.group}>
        <label>Description *</label>

        <textarea
          name="description"
          rows={6}
          placeholder="Résumé du livre..."
          value={formData.description}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.buttons}>

        <button
          type="button"
          className={styles.cancel}
          onClick={() => router.push("/")}
        >
          Annuler
        </button>

        <button
          type="submit"
          className={styles.save}
        >
          {book ? "Mettre à jour" : "Enregistrer"}
        </button>

      </div>

    </form>
  );
}