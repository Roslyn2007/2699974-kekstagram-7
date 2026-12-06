import { generatePhotos } from './data.js';
import { renderThumbnails } from './thumbnails.js';
import { showBigPicture } from './big-picture.js';
import './form.js';

const similarPhotos = generatePhotos();

// Передаем showBigPicture как функцию, которая вызовется при клике на миниатюру
renderThumbnails(similarPhotos, showBigPicture);
