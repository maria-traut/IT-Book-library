async function fetchBooks() {
  const response = await fetch("http://localhost:4730/books");
  console.log(response);
  const data = await response.json();
  return data;
}

fetchBooks();
