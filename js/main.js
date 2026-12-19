import { renderThumbnails } from './thumbnails.js';
import { showBigPicture } from './big-picture.js';
import { getData } from './api.js';
import { showMessage } from './messages.js';
import './form.js';

getData()
  .then((photos) => {
    renderThumbnails(photos, showBigPicture);
  })
  .catch(() => {
    showMessage('error');
  });
