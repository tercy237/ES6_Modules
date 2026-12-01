import createBookCollection from './modules/collection.js';
import createBookList from './modules/booklist.js';
import setupForm from './modules/form.js';
import initNavigation from './modules/navigation.js';
import startClock from './modules/clock.js';

const form = document.getElementById('form');
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const list = document.getElementById('book-list');
const dateElement = document.getElementById('date');

const collection = createBookCollection();
const bookList = createBookList(list, collection);

setupForm(form, titleInput, authorInput, (title, author) => {
  const added = collection.addBook(title, author);
  if (added) bookList.render();
  return added;
});

initNavigation();
startClock(dateElement);
bookList.render();