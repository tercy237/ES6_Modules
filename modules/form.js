// onAdd(title, author) must return true when the book was added.
const setupForm = (form, titleInput, authorInput, onAdd) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (onAdd(titleInput.value, authorInput.value)) {
      form.reset();
    }
  });
};

export default setupForm;