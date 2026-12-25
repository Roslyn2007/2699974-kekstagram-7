import { isEscapeKey } from './util.js';

const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const socialCaption = bigPicture.querySelector('.social__caption');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCommentCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const cancelButton = bigPicture.querySelector('.big-picture__cancel');

const COMMENTS_STEP = 5;
const COMMENT_AVATAR_SIZE = 35;

let currentPhoto = null;
let renderedCommentsCount = 0;
let onDocumentKeydown = null;

const createCommentElement = (comment) => {
  const li = document.createElement('li');
  li.classList.add('social__comment');

  const img = document.createElement('img');
  img.classList.add('social__picture');
  img.src = comment.avatar;
  img.alt = comment.name;
  img.width = COMMENT_AVATAR_SIZE;
  img.height = COMMENT_AVATAR_SIZE;

  const p = document.createElement('p');
  p.classList.add('social__text');
  p.textContent = comment.message;

  li.append(img, p);
  return li;
};

const updateCommentCounter = () => {
  socialCommentCount.innerHTML = `${renderedCommentsCount} из <span class="comments-count">${currentPhoto.comments.length}</span> комментариев`;
};

const renderNextComments = () => {
  const fragment = document.createDocumentFragment();
  const nextComments = currentPhoto.comments.slice(renderedCommentsCount, renderedCommentsCount + COMMENTS_STEP);

  nextComments.forEach((comment) => {
    fragment.append(createCommentElement(comment));
  });

  socialComments.append(fragment);
  renderedCommentsCount += nextComments.length;

  updateCommentCounter();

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

  cancelButton.removeEventListener('click', closeBigPicture);
  commentsLoader.removeEventListener('click', onLoadMoreClick);
  document.removeEventListener('keydown', onDocumentKeydown);
  onDocumentKeydown = null;
};

const showBigPicture = (photo) => {
  currentPhoto = photo;
  renderedCommentsCount = 0;

  bigPictureImg.src = photo.url;
  bigPictureImg.alt = photo.description;
  likesCount.textContent = photo.likes;
  socialCaption.textContent = photo.description;

  socialComments.innerHTML = '';
  socialCommentCount.classList.remove('hidden');

  if (photo.comments.length === 0) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }

  renderNextComments();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt) && !bigPicture.classList.contains('hidden')) {
      closeBigPicture();
    }
  };
  document.addEventListener('keydown', onDocumentKeydown);
  cancelButton.addEventListener('click', closeBigPicture);
  commentsLoader.addEventListener('click', onLoadMoreClick);
};

export { showBigPicture };
