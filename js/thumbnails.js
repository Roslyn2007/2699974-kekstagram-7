const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

const createThumbnail = (photo, openPicture) => {
  const thumbnail = pictureTemplate.cloneNode(true);
  const image = thumbnail.querySelector('.picture__img');
  const likesElement = thumbnail.querySelector('.picture__likes');
  const commentsElement = thumbnail.querySelector('.picture__comments');

  image.src = photo.url;
  image.alt = photo.description;
  likesElement.textContent = photo.likes;
  commentsElement.textContent = photo.comments.length;

  const onThumbnailClick = (evt) => {
    evt.preventDefault();
    openPicture(photo);
  };

  thumbnail.addEventListener('click', onThumbnailClick);

  return thumbnail;
};

const removeThumbnails = () => {
  picturesContainer.querySelectorAll('.picture').forEach((picture) => {
    picture.remove();
  });
};

const renderThumbnails = (photos, openPicture) => {
  removeThumbnails();

  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    fragment.append(createThumbnail(photo, openPicture));
  });

  picturesContainer.append(fragment);
};

export { renderThumbnails };
