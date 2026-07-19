import { NextResponse } from "next/server";
import { BookSchema } from "@/lib/validators";
import { connectDB } from "@/lib/db";
import Book from "@/models/Book";

// GET : Récupérer tous les livres
export async function GET() {
  try {
    await connectDB();

    const books = await Book.find();

    return NextResponse.json(books, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Erreur serveur" },
      { status: 500 }
    );
  }
}

// POST : Ajouter un livre
export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();

    const validatedData = BookSchema.parse(body);

    const newBook = await Book.create(validatedData);

    return NextResponse.json(newBook, {
      status: 201,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Erreur de validation ou serveur",
      },
      {
        status: 500,
      }
    );
  }
}