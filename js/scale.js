const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;

const uploadForm = document.querySelector('.img-upload__form');
const scaleSmaller = uploadForm.querySelector('.scale__control--smaller');
const scaleBigger = uploadForm.querySelector('.scale__control--bigger');
const scaleValue = uploadForm.querySelector('.scale__control--value');
const imagePreview = uploadForm.querySelector('.img-upload__preview img');

let currentScale = DEFAULT_SCALE;
let isInitialized = false;

const updateScale = (newScale) => {
  currentScale = newScale;
  scaleValue.value = `${currentScale}%`;
  imagePreview.style.transform = `scale(${currentScale / 100})`;
};

const onSmallerClick = () => {
  if (currentScale > MIN_SCALE) {
    updateScale(currentScale - SCALE_STEP);
  }
};

const onBiggerClick = () => {
  if (currentScale < MAX_SCALE) {
    updateScale(currentScale + SCALE_STEP);
  }
};

export const resetScale = () => {
  updateScale(DEFAULT_SCALE);
};

export const initScale = () => {
  updateScale(DEFAULT_SCALE);
  if (!isInitialized) {
    scaleSmaller.addEventListener('click', onSmallerClick);
    scaleBigger.addEventListener('click', onBiggerClick);
    isInitialized = true;
  }
};
