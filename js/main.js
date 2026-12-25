import { renderThumbnails } from './thumbnails.js';
import { showBigPicture } from './big-picture.js';
import { getData } from './api.js';
import { showMessage } from './messages.js';
import { showFilters, initFilters, setFilterData } from './filters.js';
import './form.js';

initFilters(null, (filteredPhotos) => {
  renderThumbnails(filteredPhotos, showBigPicture);
});

const onPhotosLoad = (photos) => {
  renderThumbnails(setFilterData(photos), showBigPicture);
  showFilters();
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
