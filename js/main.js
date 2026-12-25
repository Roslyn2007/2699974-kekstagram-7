import { renderThumbnails } from './thumbnails.js';
import { showBigPicture } from './big-picture.js';
import { getData } from './api.js';
import { showFilters, initFilters, setFilterData } from './filters.js';
import './form.js';

const picturesContainer = document.querySelector('.pictures');

const onFilterChange = (filteredPhotos) => {
  renderThumbnails(filteredPhotos, showBigPicture);
};

initFilters(null, onFilterChange);

const onPhotosLoad = (photos) => {
  renderThumbnails(setFilterData(photos), showBigPicture);
  showFilters();
};

const onDataLoadError = () => {
  const errorMessage = document.createElement('p');
  errorMessage.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';
  errorMessage.classList.add('data-error');

  picturesContainer.before(errorMessage);
};

getData()
  .then(onPhotosLoad)
  .catch(onDataLoadError);
