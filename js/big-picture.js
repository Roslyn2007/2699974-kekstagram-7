const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const socialCaption = bigPicture.querySelector('.social__caption');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCommentCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const cancelButton = bigPicture.querySelector('.big-picture__cancel');

// Функция создания одного комментария (по разметке из ТЗ)
const createCommentElement = (comment) => {
  const li = document.createElement('li');
  li.classList.add('social__comment');

  const img = document.createElement('img');
  img.classList.add('social__picture');
  img.src = comment.avatar;
  img.alt = comment.name;
  img.width = 35;
  img.height = 35;

  const p = document.createElement('p');
  p.classList.add('social__text');
  p.textContent = comment.message;

  li.append(img, p);
  return li;
};

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');

  // Снимаем обработчики, чтобы не копились
  // eslint-disable-next-line no-use-before-define
  document.removeEventListener('keydown', onEscKeyDown);
  cancelButton.removeEventListener('click', closeBigPicture);
};

const onEscKeyDown = (evt) => {
  if (evt.key === 'Escape') {
    closeBigPicture();
  }
};

export const showBigPicture = (photo) => {
  // Заполняем данные
  bigPictureImg.src = photo.url;
  bigPictureImg.alt = photo.description;
  likesCount.textContent = photo.likes;
  commentsCount.textContent = photo.comments.length;
  socialCaption.textContent = photo.description;

  // Отрисовываем комментарии
  socialComments.innerHTML = ''; // Очищаем старые комментарии
  const fragment = document.createDocumentFragment();

  photo.comments.forEach((comment) => {
    fragment.append(createCommentElement(comment));
  });

  socialComments.append(fragment);

  // Прячем счетчик и кнопку загрузки комментариев (по заданию)
  socialCommentCount.classList.add('hidden');
  commentsLoader.classList.add('hidden');

  // Показываем окно и блокируем скролл
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  // Вешаем обработчики закрытия
  document.addEventListener('keydown', onEscKeyDown);
  cancelButton.addEventListener('click', closeBigPicture);
};
