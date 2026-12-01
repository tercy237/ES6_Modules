import createBook from './book.js';
import { STORAGE_KEY, loadBooks, saveBooks } from './storage.js';

const createBookCollection = (storageKey = STORAGE_KEY) => {
  let books = loadBooks(storageKey);

  const getBooks = () => [...books];

  // Return true if the book was added successfully.
  const addBook = (title, author) => {
    const trimmedTitle = title.trim();
    const trimmedAuthor = author.trim();

    if (!trimmedTitle || !trimmedAuthor) return false;

    books = [...books, createBook(trimmedTitle, trimmedAuthor)];
    saveBooks(books, storageKey);
    return true;
  };

  const removeBook = (id) => {
    books = books.filter((book) => book.id !== id);
    saveBooks(books, storageKey);
  };

  return { getBooks, addBook, removeBook };
};

export default createBookCollection;