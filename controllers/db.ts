const authors = [
  { id: 1, name: "Author One" },
  { id: 2, name: "Author Two" },
  { id: 3, name: "Author Three" },
];

export async function getAuthorById(authorID: number) {
  const author = authors.find((author) => author.id === authorID);
  return author;
}
