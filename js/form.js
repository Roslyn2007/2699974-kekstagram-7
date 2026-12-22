import { initScale, resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendData } from './api.js';
import { showMessage } from './messages.js';

const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const cancelButton = document.querySelector('#upload-cancel');
const submitButton = uploadForm.querySelector('#upload-submit');
const hashtagsInput = document.querySelector('.text__hashtags');
const descriptionInput = document.querySelector('.text__description');
const previewImg = document.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');

let previewUrl = null;

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
});

const validateHashtagsCount = (value) => {
  if (!value.trim()) {
    return true;
  }
  return value.trim().split(/\s+/).length <= 5;
};

const validateHashtagsDuplicates = (value) => {
  if (!value.trim()) {
    return true;
  }
  const hashtags = value.toLowerCase().trim().split(/\s+/);
  return new Set(hashtags).size === hashtags.length;
};

const validateHashtagsFormat = (value) => {
  if (!value.trim()) {
    return true;
  }
  const regex = /^#[a-zа-яё0-9]{1,19}$/i;
  return value.trim().split(/\s+/).every((tag) => regex.test(tag));
};

const validateDescription = (value) => value.length <= 140;

pristine.addValidator(hashtagsInput, validateHashtagsCount, 'Нельзя указать больше пяти хэш-тегов');
pristine.addValidator(hashtagsInput, validateHashtagsDuplicates, 'Хэш-теги не должны повторяться');
pristine.addValidator(hashtagsInput, validateHashtagsFormat, 'Неправильно введён хэш-тег');
pristine.addValidator(descriptionInput, validateDescription, 'Комментарий не должен превышать 140 символов');

const resetPreview = () => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  previewImg.src = DEFAULT_PREVIEW_SRC;
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = '';
  });
};

const closeForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  pristine.reset();
  uploadInput.value = '';

  resetPreview();
  resetScale();
  resetEffects();

  // eslint-disable-next-line no-use-before-define
  document.removeEventListener('keydown', onEscKeyDown);
};

const onEscKeyDown = (evt) => {
  if (evt.target === hashtagsInput || evt.target === descriptionInput) {
    return;
  }

  if (document.querySelector('.error') || document.querySelector('.success')) {
    return;
  }

  if (evt.key === 'Escape') {
    closeForm();
  }
};

uploadInput.addEventListener('change', () => {
  if (uploadInput.files.length === 0) {
    return;
  }

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }

  previewUrl = URL.createObjectURL(uploadInput.files[0]);

  previewImg.src = previewUrl;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url("${previewUrl}")`;
  });

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onEscKeyDown);

  initScale();
  resetEffects();
});

cancelButton.addEventListener('click', closeForm);

uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButton.disabled = true;

  const formData = new FormData(uploadForm);

  sendData(formData)
    .then(() => {
      closeForm();
      showMessage('success');
    })
    .catch(() => {
      showMessage('error');
    })
    .finally(() => {
      submitButton.disabled = false;
    });
});
