const API_URL = "/api/books";

export async function getBooks() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Erreur lors du chargement des livres");
  }

  return response.json();
}

export async function getBook(id: string) {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Livre introuvable");
  }

  return response.json();
}

export async function createBook(data: unknown) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la création");
  }

  return response.json();
}

export async function updateBook(id: string, data: unknown) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la modification");
  }

  return response.json();
}

export async function deleteBook(id: string) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la suppression");
  }

  return response.json();
}