import { fetchBookByIsnb } from "./api.js";
import type { TBookDetails } from "../types/books.js";

const title = document.getElementById("book-title") as HTMLSpanElement;
const subtitle = document.getElementById("book-subtitle") as HTMLSpanElement;
const abstract = document.getElementById(
  "book-abstract",
) as HTMLParagraphElement;
const author = document.getElementById("book-author") as HTMLSpanElement;
const publisher = document.getElementById("book-publisher") as HTMLSpanElement;
const pages = document.getElementById("book-pages") as HTMLSpanElement;
const cover = document.getElementById("book-cover") as HTMLImageElement;

const searchParams = new URLSearchParams(document.location.search);
const isbn = searchParams.get("isbn");

if (!isbn) {
  throw new Error("No ISBN provided");
}

const book = await fetchBookByIsnb(isbn);

function renderBookDetails(book: TBookDetails) {
  title.textContent = book.title;
  subtitle.textContent = book.subtitle;
  abstract.textContent = book.abstract;
  author.textContent = book.author;
  publisher.textContent = book.publisher;
  pages.textContent = String(book.numPages);
  cover.src = book.cover;
}

renderBookDetails(book);
