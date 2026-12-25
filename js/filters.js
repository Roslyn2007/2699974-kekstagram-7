import { debounce, shuffleArray } from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const filtersContainer = document.querySelector('.img-filters');
const filterButtons = filtersContainer.querySelectorAll('.img-filters__button');
const defaultButton = filtersContainer.querySelector('#filter-default');
const randomButton = filtersContainer.querySelector('#filter-random');
const discussedButton = filtersContainer.querySelector('#filter-discussed');

const Filter = {
  DEFAULT: 'default',
  RANDOM: 'random',
  DISCUSSED: 'discussed',
};

let activeFilter = Filter.DEFAULT;
let photosData = null;

const sortByComments = (photos) =>
  [...photos].sort((a, b) => b.comments.length - a.comments.length);

const getFilteredPhotos = (filter) => {
  switch (filter) {
    case Filter.RANDOM:
      return shuffleArray(photosData).slice(0, RANDOM_PHOTOS_COUNT);
    case Filter.DISCUSSED:
      return sortByComments(photosData);
    case Filter.DEFAULT:
    default:
      return photosData;
  }
};

export const showFilters = () => {
  filtersContainer.classList.remove('img-filters--inactive');
};

export const setFilterData = (photos) => {
  photosData = photos;
  return getFilteredPhotos(activeFilter);
};

export const initFilters = (photos, onFilterChange) => {
  photosData = photos;

  const updatePhotos = debounce(() => {
    onFilterChange(getFilteredPhotos(activeFilter));
  }, DEBOUNCE_DELAY);

  const onButtonClick = (evt) => {
    const clickedButton = evt.currentTarget;

    if (clickedButton === defaultButton) {
      activeFilter = Filter.DEFAULT;
    } else if (clickedButton === randomButton) {
      activeFilter = Filter.RANDOM;
    } else if (clickedButton === discussedButton) {
      activeFilter = Filter.DISCUSSED;
    }

    filterButtons.forEach((button) => {
      button.classList.toggle(
        'img-filters__button--active',
        button === clickedButton
      );
    });

    if (photosData !== null) {
      updatePhotos();
    }
  };

  defaultButton.addEventListener('click', onButtonClick);
  randomButton.addEventListener('click', onButtonClick);
  discussedButton.addEventListener('click', onButtonClick);
};
