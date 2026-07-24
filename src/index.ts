import { fetchBooks } from "./api.js";
import { getBookRow } from "../types/books.js";

const bookTable = document.getElementById("book-table") as HTMLTableElement;
const searchForm = document.getElementById("search-form") as HTMLFormElement;
const searchResultsList =
  document.querySelector<HTMLUListElement>("#search-results");
const searchInput = document.getElementById("query") as HTMLInputElement;
const filterSelection = document.getElementById(
  "by-publisher",
) as HTMLSelectElement;

if (!searchResultsList) {
  throw new Error("HTML broken...");
}

const books = await fetchBooks();

const bookList = books.map((book) => getBookRow(book));
bookTable.append(...bookList);

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.target as HTMLFormElement;
  const data = new FormData(form);
  const query = data.get("query" as string);
  if (!query || typeof query !== "string") {
    return;
  }
  searchInput.value = "";
  searchResultsList.innerHTML = "";
  // bookTable.innerHTML = "";

  const foundBooks = books
    .filter((book) => book.title.toLowerCase().includes(query.toLowerCase()))
    .map((book) => getBookRow(book));

  if (foundBooks.length <= 0) {
    const p = document.createElement("p");
    p.textContent = "No search results found. Try another term.";
    searchResultsList.append(p);
  }

  searchResultsList.append(...foundBooks);
});

filterSelection.addEventListener("change", () => {
  const selectedValue = filterSelection.value;
  bookTable.innerHTML = "";

  if (selectedValue === "-") {
    const allBooks = books.map((book) => getBookRow(book));
    bookTable.append(...allBooks);
    return;
  }

  const filteredBooks = books.filter(
    (book) => book.publisher.toLowerCase() === selectedValue,
  );
  const filterOption = filteredBooks.map((book) => getBookRow(book));
  bookTable.append(...filterOption);
});
