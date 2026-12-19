import { initScale, resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendData } from './api.js';
import { showMessage } from './messages.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = document.querySelector('.img-upload__input');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const cancelButton = document.querySelector('#upload-cancel');
const submitButton = uploadForm.querySelector('#upload-submit');
const hashtagsInput = document.querySelector('.text__hashtags');
const descriptionInput = document.querySelector('.text__description');
const previewImg = document.querySelector('.img-upload__preview img');

// Инициализация Pristine
const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
});

// Валидация хэштегов (разные сообщения для разных ошибок, ТЗ 3.2)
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

const closeForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  pristine.reset();
  uploadInput.value = '';
  previewImg.src = 'img/upload-default-image.jpg';

  resetScale();
  resetEffects();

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
    previewImg.src = URL.createObjectURL(uploadInput.files[0]);

    uploadOverlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onEscKeyDown);

    initScale();
    resetEffects();
  }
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
