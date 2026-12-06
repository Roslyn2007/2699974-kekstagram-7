import { initScale } from './scale.js';
import { resetEffects } from './effects.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const cancelButton = document.querySelector('#upload-cancel');
const hashtagsInput = document.querySelector('.text__hashtags');
const descriptionInput = document.querySelector('.text__description');

// Инициализация Pristine
const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
});

// Валидация хэштегов
const validateHashtags = (value) => {
  if (!value.trim()) {
    return true;
  }

  const hashtags = value.toLowerCase().split(/\s+/);

  if (hashtags.length > 5) {
    return false;
  }

  const uniqueHashtags = new Set(hashtags);
  if (uniqueHashtags.size !== hashtags.length) {
    return false;
  }

  const regex = /^#[a-zа-яё0-9]{1,19}$/i;
  return hashtags.every((tag) => regex.test(tag));
};

const validateDescription = (value) => value.length <= 140;

pristine.addValidator(hashtagsInput, validateHashtags, 'Неправильно введены хэштеги');
pristine.addValidator(descriptionInput, validateDescription, 'Комментарий не должен превышать 140 символов');

const closeForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  pristine.reset();
  uploadInput.value = '';

  // eslint-disable-next-line no-use-before-define
  document.removeEventListener('keydown', onEscKeyDown);
};

const onEscKeyDown = (evt) => {
  if (evt.target === hashtagsInput || evt.target === descriptionInput) {
    return;
  }

  if (evt.key === 'Escape') {
    closeForm();
  }
};

uploadInput.addEventListener('change', () => {
  if (uploadInput.files.length > 0) {
    uploadOverlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onEscKeyDown);

    // Инициализируем масштаб и сбрасываем эффекты при каждом открытии
    initScale();
    resetEffects();
  }
});

cancelButton.addEventListener('click', closeForm);

uploadForm.addEventListener('submit', (evt) => {
  const isValid = pristine.validate();

  if (!isValid) {
    evt.preventDefault();
  }
});
