import createBook, { generateId } from './book.js';

const STORAGE_KEY = 'books';

const DEFAULT_BOOKS = [
  ['Animal Farm', 'George Orwell'],
  ['Crown of Thorns', 'Unknown'],
  ['Macbeth', 'William Shakespeare'],
];

const getDefaultBooks = () => DEFAULT_BOOKS.map(([title, author]) => createBook(title, author));

// Old saved books may have duplicate ids, so make sure each id is different.
const withUniqueIds = (books) => {
  const seen = new Set();
  return books.map((book) => {
    const unique = seen.has(book.id) ? { ...book, id: generateId() } : book;
    seen.add(unique.id);
    return unique;
  });
};

const saveBooks = (books, key = STORAGE_KEY) => {
  localStorage.setItem(key, JSON.stringify(books));
};

const loadBooks = (key = STORAGE_KEY) => {
  const savedBooks = localStorage.getItem(key);

  if (savedBooks) {
    try {
      const parsed = JSON.parse(savedBooks);
      if (Array.isArray(parsed)) return withUniqueIds(parsed);
    } catch (error) {
      // Unreadable data: fall through to the default books.
    }
  }

  const defaults = getDefaultBooks();
  saveBooks(defaults, key);
  return defaults;
};

export { STORAGE_KEY, loadBooks, saveBooks };