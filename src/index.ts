import { fetchBooks } from "./api.js";
import { getBookRow } from "../types/types.js";
import type { TPublisherFilter } from "../types/types.js";

const bookTableBody = document.getElementById(
  "book-table-body",
) as HTMLTableSectionElement;
const searchForm = document.getElementById("search-form") as HTMLFormElement;
const noResultsMessage = document.getElementById(
  "no-results-message",
) as HTMLDivElement;
const searchInput = document.getElementById("query") as HTMLInputElement;
const filterSelection = document.getElementById(
  "by-publisher",
) as HTMLSelectElement;
const bookCount = document.getElementById("book-count") as HTMLHeadingElement;

const books = await fetchBooks();

const bookList = books.map((book) => getBookRow(book));
bookTableBody.append(...bookList);
updateBookCount(books.length);

//search
searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.target as HTMLFormElement;
  const data = new FormData(form);
  const query = data.get("query" as string);
  if (!query || typeof query !== "string") {
    return;
  }
  searchInput.value = "";
  noResultsMessage.innerHTML = "";
  bookTableBody.innerHTML = "";

  const foundBooks = books
    .filter((book) => book.title.toLowerCase().includes(query.toLowerCase()))
    .map((book) => getBookRow(book));

  if (foundBooks.length <= 0) {
    const p = document.createElement("p");
    p.textContent = "No search results found. Try another term.";
    noResultsMessage.append(p);
  }

  bookTableBody.append(...foundBooks);
  updateBookCount(foundBooks.length);
});

//filter
filterSelection.addEventListener("change", () => {
  const selectedValue = filterSelection.value as TPublisherFilter;
  bookTableBody.innerHTML = "";

  if (selectedValue === "-") {
    const allBooks = books.map((book) => getBookRow(book));
    bookTableBody.append(...allBooks);
    updateBookCount(allBooks.length);
    return;
  }

  const filteredBooks = books
    .filter((book) => book.publisher.toLowerCase() === selectedValue)
    .map((book) => getBookRow(book));
  bookTableBody.append(...filteredBooks);
  updateBookCount(filteredBooks.length);
});

// count
function updateBookCount(count: number) {
  bookCount.textContent = `${count} Books displayed`;
}
