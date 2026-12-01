const initNavigation = () => {
  const links = document.querySelectorAll('[data-section]');
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-links a');

  const show = (id) => {
    sections.forEach((section) => {
      section.classList.toggle('active', section.id === id);
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === id);
    });
  };

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      show(link.dataset.section);
    });
  });

  return { show };
};

export default initNavigation;