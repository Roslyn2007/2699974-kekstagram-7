import { isEscapeKey } from './util.js';

let activeMessage = null;
let onEscKeydown = null;

export const isMessageVisible = () => activeMessage !== null;

const closeMessage = () => {
  if (!activeMessage) {
    return;
  }

  activeMessage.remove();
  activeMessage = null;
  document.removeEventListener('keydown', onEscKeydown);
};

const onMessageClick = (evt) => {
  const isBackdrop = evt.target === activeMessage;
  const isButton = evt.target.matches('.error__button, .success__button');

  if (isBackdrop || isButton) {
    closeMessage();
  }
};

onEscKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    closeMessage();
  }
};

export const showMessage = (type) => {
  const template = document.querySelector(`#${type}`);
  const fragment = template.content.cloneNode(true);
  const section = fragment.querySelector(`.${type}`);

  activeMessage = section;
  document.body.append(section);

  section.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onEscKeydown);
};
