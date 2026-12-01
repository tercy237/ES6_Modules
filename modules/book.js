let lastId = 0;

const generateId = () => {
  const now = Date.now();
  lastId = now > lastId ? now : lastId + 1;
  return lastId;
};

const createBook = (title, author) => ({
  id: generateId(),
  title,
  author,
});

export { generateId };
export default createBook;