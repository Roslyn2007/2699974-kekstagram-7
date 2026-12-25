import { debounce, shuffleArray } from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const Filter = {
  DEFAULT: 'default',
  RANDOM: 'random',
  DISCUSSED: 'discussed',
};

const filtersContainer = document.querySelector('.img-filters');
const filterButtons = filtersContainer.querySelectorAll('.img-filters__button');
const defaultButton = filtersContainer.querySelector('#filter-default');
const randomButton = filtersContainer.querySelector('#filter-random');
const discussedButton = filtersContainer.querySelector('#filter-discussed');

let activeFilter = Filter.DEFAULT;
let loadedPhotos = null;

const sortByComments = (photos) =>
  [...photos].sort((firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length);

const getFilteredPhotos = (filter) => {
  switch (filter) {
    case Filter.RANDOM:
      return shuffleArray(loadedPhotos).slice(0, RANDOM_PHOTOS_COUNT);
    case Filter.DISCUSSED:
      return sortByComments(loadedPhotos);
    case Filter.DEFAULT:
    default:
      return loadedPhotos;
  }
};

const showFilters = () => {
  filtersContainer.classList.remove('img-filters--inactive');
};

const setFilterData = (photos) => {
  loadedPhotos = photos;
  return getFilteredPhotos(activeFilter);
};

const initFilters = (photos, onFilterChange) => {
  loadedPhotos = photos;

  const updatePhotos = debounce(() => {
    onFilterChange(getFilteredPhotos(activeFilter));
  }, DEBOUNCE_DELAY);

  const onFilterButtonClick = (evt) => {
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

    if (loadedPhotos !== null) {
      updatePhotos();
    }
  };

  defaultButton.addEventListener('click', onFilterButtonClick);
  randomButton.addEventListener('click', onFilterButtonClick);
  discussedButton.addEventListener('click', onFilterButtonClick);
};

export { initFilters, setFilterData, showFilters };
