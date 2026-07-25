export interface IBook {
  id: string;
  title: string;
  subtitle: string;
  isbn: string;
  abstract: string;
  author: string;
  publisher: string;
  price: string;
  numPages: number;
  cover: string;
  userId: number;
}

type TBookPreview = Pick<IBook, "title" | "author" | "isbn" | "publisher">;

export type TBookDetails = Omit<IBook, "id" | "isbn" | "price" | "userId">;

export type TPublisherFilter = "-" | "leanpub" | "mcgraw-hill";

export function renderBookRow(book: TBookPreview): HTMLTableRowElement {
  const bookRow = document.createElement("tr");

  const title = document.createElement("td");
  title.textContent = book.title;

  const author = document.createElement("td");
  author.textContent = book.author;

  const isbn = document.createElement("td");
  isbn.textContent = book.isbn;

  const publisher = document.createElement("td");
  publisher.textContent = book.publisher;

  const likeButton = document.createElement("button");
  likeButton.className = "button button-clear fav-btn";
  likeButton.innerHTML = `
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      class="fav"
                    >
                      <path
                        d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z"
                      />
                    </svg>`;

  const detailsButton = document.createElement("button");
  detailsButton.className = "button";
  detailsButton.textContent = "Detail";

  detailsButton.addEventListener("click", () => {
    location.href = `/detail?isbn=${book.isbn}`;
  });

  bookRow.append(likeButton, title, author, isbn, publisher, detailsButton);

  return bookRow;
}
