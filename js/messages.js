import { isEscapeKey } from './util.js';

const messageTemplates = {
  success: document.querySelector('#success'),
  error: document.querySelector('#error'),
};

let activeMessage = null;
let onDocumentKeydown = null;

const isMessageVisible = () => activeMessage !== null;

const closeMessage = () => {
  if (!activeMessage) {
    return;
  }

  activeMessage.remove();
  activeMessage = null;
  document.removeEventListener('keydown', onDocumentKeydown);
};

const onMessageClick = (evt) => {
  const isBackdrop = evt.target === activeMessage;
  const isButton = evt.target.matches('.error__button, .success__button');

  if (isBackdrop || isButton) {
    closeMessage();
  }
};

onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    closeMessage();
  }
};

const showMessage = (type) => {
  const template = messageTemplates[type];
  const fragment = template.content.cloneNode(true);
  const message = fragment.firstElementChild;

  activeMessage = message;
  document.body.append(message);

  message.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onDocumentKeydown);
};

export { isMessageVisible, showMessage };
