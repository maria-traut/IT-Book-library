import type { IBook } from "../types/books.js";

export async function fetchBooks(): Promise<IBook[]> {
  const response = await fetch("http://localhost:4730/books");
  const data = await response.json();
  return data as IBook[];
}

fetchBooks();
