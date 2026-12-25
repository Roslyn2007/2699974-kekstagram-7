const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;
const SCALE_PERCENT_DIVISOR = 100;

const uploadForm = document.querySelector('.img-upload__form');
const scaleSmaller = uploadForm.querySelector('.scale__control--smaller');
const scaleBigger = uploadForm.querySelector('.scale__control--bigger');
const scaleValue = uploadForm.querySelector('.scale__control--value');
const previewImage = uploadForm.querySelector('.img-upload__preview img');

let currentScale = DEFAULT_SCALE;
let isInitialized = false;

const updateScale = (newScale) => {
  currentScale = newScale;
  scaleValue.value = `${currentScale}%`;
  previewImage.style.transform = `scale(${currentScale / SCALE_PERCENT_DIVISOR})`;
};

const onScaleSmallerClick = () => {
  if (currentScale > MIN_SCALE) {
    updateScale(currentScale - SCALE_STEP);
  }
};

const onScaleBiggerClick = () => {
  if (currentScale < MAX_SCALE) {
    updateScale(currentScale + SCALE_STEP);
  }
};

const resetScale = () => {
  updateScale(DEFAULT_SCALE);
};

const initScale = () => {
  updateScale(DEFAULT_SCALE);
  if (!isInitialized) {
    scaleSmaller.addEventListener('click', onScaleSmallerClick);
    scaleBigger.addEventListener('click', onScaleBiggerClick);
    isInitialized = true;
  }
};

export { initScale, resetScale };
