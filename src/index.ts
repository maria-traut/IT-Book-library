import { fetchBooks } from "./api.js";
import { renderBookRow } from "../types/books.js";
import type { TPublisher } from "../types/publishers.js";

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

// book table
const bookList = books.map((book) => renderBookRow(book));
bookTableBody.append(...bookList);
updateBookCount(books.length);

// search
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
    .map((book) => renderBookRow(book));

  if (foundBooks.length <= 0) {
    const p = document.createElement("p");
    p.textContent = "No search results found. Try another term.";
    noResultsMessage.append(p);
  }

  bookTableBody.append(...foundBooks);
  updateBookCount(foundBooks.length);
});

// filter
const publishers = books.map((book) => book.publisher);
const uniquePublishers = publishers.filter(
  (publisher, index) => publishers.indexOf(publisher) === index,
);
uniquePublishers.forEach((uniqueP) => {
  const option = document.createElement("option");
  option.value = uniqueP.toLowerCase();
  option.textContent = uniqueP;
  filterSelection.append(option);
});

filterSelection.addEventListener("change", () => {
  const selectedValue = filterSelection.value as TPublisher;
  bookTableBody.innerHTML = "";

  if (selectedValue === "-") {
    const allBooks = books.map((book) => renderBookRow(book));
    bookTableBody.append(...allBooks);
    updateBookCount(allBooks.length);
    return;
  }

  const filteredBooks = books
    .filter((book) => book.publisher.toLowerCase() === selectedValue)
    .map((book) => renderBookRow(book));
  bookTableBody.append(...filteredBooks);
  updateBookCount(filteredBooks.length);
});

// count
function updateBookCount(count: number) {
  bookCount.textContent = `${count} Books displayed`;
}
