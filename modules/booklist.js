const GREY_TITLES = ['animal farm', 'crown of thorns', 'macbeth'];

const isGreyBook = (title) => GREY_TITLES.includes(title.trim().toLowerCase());

const createBookRow = (book, onRemove) => {
  const row = document.createElement('div');
  row.className = 'book';

  if (isGreyBook(book.title)) {
    row.classList.add('grey-book');
  }

  const text = document.createElement('p');
  text.textContent = `"${book.title}" by ${book.author}`;

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', () => onRemove(book.id));

  row.append(text, removeBtn);
  return row;
};

// Render the list again after a book is removed.
const createBookList = (list, collection) => {
  const render = () => {
    list.innerHTML = '';

    collection.getBooks().forEach((book) => {
      list.appendChild(createBookRow(book, (id) => {
        collection.removeBook(id);
        render();
      }));
    });
  };

  return { render };
};

export { isGreyBook };
export default createBookList;