import type { IBook, TBookDetails } from "../types/books.js";

export async function fetchBooks(): Promise<IBook[]> {
  const response = await fetch("http://localhost:4730/books");
  if (!response) throw new Error("API fetching error");
  const data = await response.json();
  return data as IBook[];
}

export async function fetchBookByIsnb(isbn: string): Promise<TBookDetails> {
  const response = await fetch(`http://localhost:4730/books/${isbn}`);
  const data = await response.json();
  return data as TBookDetails;
}
