import { fetchBooks } from "./api.js";
import { createBookRow } from "../types/books.js";

const bookTable = document.getElementById("book-table") as HTMLTableElement;

const books = await fetchBooks();

const bookList = books.map((book) => createBookRow(book));
bookTable.append(...bookList);
