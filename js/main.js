import { renderThumbnails } from './thumbnails.js';
import { showBigPicture } from './big-picture.js';
import { getData } from './api.js';
import { showMessage } from './messages.js';
import { showFilters, initFilters } from './filters.js';
import './form.js';

const onPhotosLoad = (photos) => {
  renderThumbnails(photos, showBigPicture);
  showFilters();
  initFilters(photos, (filteredPhotos) => {
    renderThumbnails(filteredPhotos, showBigPicture);
  });
};

getData()
  .then(onPhotosLoad)
  .catch(() => {
    showMessage('error');
    const errorElement = document.querySelector('.error');
    if (errorElement) {
      errorElement.classList.add('data-error');
    }
  });
