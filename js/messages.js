export const showMessage = (type) => {
  const template = document.querySelector(`#${type}`);
  const fragment = template.content.cloneNode(true);
  const section = fragment.querySelector(`.${type}`);

  section.style.zIndex = '100';

  document.body.append(section);

  const onEsc = (evt) => {
    if (evt.key === 'Escape') {
      section.remove();
      document.removeEventListener('keydown', onEsc);
    }
  };

  const close = () => {
    section.remove();
    document.removeEventListener('keydown', onEsc);
  };

  section.querySelector(`.${type}__button`).addEventListener('click', close);

  section.addEventListener('click', (evt) => {
    if (evt.target === section) {
      close();
    }
  });

  document.addEventListener('keydown', onEsc);
};
