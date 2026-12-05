import { generatePhotos } from './data.js';
import { renderThumbnails } from './thumbnails.js';

const similarPhotos = generatePhotos();

renderThumbnails(similarPhotos);
