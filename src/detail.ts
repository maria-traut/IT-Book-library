import { fetchBooks } from "./api.js";

const title = document.getElementById("book-title") as HTMLTitleElement;
const subtitle = document.getElementById("book-subtitle") as HTMLTitleElement;
const abstract = document.getElementById(
  "book-abstract",
) as HTMLParagraphElement;
const author = document.getElementById("book-author") as HTMLUListElement;
const publisher = document.getElementById("book-publisher") as HTMLUListElement;
const pages = document.getElementById("book-pages") as HTMLUListElement;
const cover = document.getElementById("book-cover") as HTMLImageElement;

const books = await fetchBooks();
