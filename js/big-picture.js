const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const socialCaption = bigPicture.querySelector('.social__caption');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCommentCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const cancelButton = bigPicture.querySelector('.big-picture__cancel');

const COMMENTS_STEP = 5; // Количество комментариев для одной загрузки
let currentPhoto = null;
let renderedCommentsCount = 0;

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

// Обновление текста счетчика (например, "5 из 12 комментариев")
const updateCommentCounter = () => {
  socialCommentCount.innerHTML = `${renderedCommentsCount} из <span class="comments-count">${currentPhoto.comments.length}</span> комментариев`;
};

// Отрисовка следующих 5 комментариев
const renderNextComments = () => {
  const fragment = document.createDocumentFragment();
  // Берем следующую порцию из массива
  const nextComments = currentPhoto.comments.slice(renderedCommentsCount, renderedCommentsCount + COMMENTS_STEP);

  nextComments.forEach((comment) => {
    fragment.append(createCommentElement(comment));
  });

  socialComments.append(fragment);
  renderedCommentsCount += nextComments.length;

  updateCommentCounter();

  // Если показали все комментарии, прячем кнопку "Загрузить еще"
  if (renderedCommentsCount >= currentPhoto.comments.length) {
    commentsLoader.classList.add('hidden');
  }
};

const onLoadMoreClick = () => {
  renderNextComments();
};

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');

  // Снимаем обработчики, чтобы не копились
  // eslint-disable-next-line no-use-before-define
  document.removeEventListener('keydown', onEscKeyDown);
  cancelButton.removeEventListener('click', closeBigPicture);
  commentsLoader.removeEventListener('click', onLoadMoreClick);
};

const onEscKeyDown = (evt) => {
  if (evt.key === 'Escape') {
    closeBigPicture();
  }
};

export const showBigPicture = (photo) => {
  currentPhoto = photo;
  renderedCommentsCount = 0;

  // Заполняем данные
  bigPictureImg.src = photo.url;
  bigPictureImg.alt = photo.description;
  likesCount.textContent = photo.likes;
  socialCaption.textContent = photo.description;

  // Очищаем старые комментарии
  socialComments.innerHTML = '';

  // Показываем счетчик и кнопку загрузки (убираем hidden)
  socialCommentCount.classList.remove('hidden');

  // Если комментариев нет, кнопку сразу прячем
  if (photo.comments.length === 0) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }

  // Отрисовываем первую порцию комментариев (первые 5)
  renderNextComments();

  // Показываем окно и блокируем скролл
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  // Вешаем обработчики
  document.addEventListener('keydown', onEscKeyDown);
  cancelButton.addEventListener('click', closeBigPicture);
  commentsLoader.addEventListener('click', onLoadMoreClick);
};
