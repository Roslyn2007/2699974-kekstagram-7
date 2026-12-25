import { initScale, resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendData } from './api.js';
import { showMessage, isMessageVisible } from './messages.js';
import { isEscapeKey } from './util.js';

const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';
const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('#upload-cancel');
const submitButton = uploadForm.querySelector('#upload-submit');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');

let previewUrl = null;
let onDocumentKeydown = null;

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
});

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const validateHashtagsCount = (value) => getHashtags(value).length <= MAX_HASHTAGS;

const validateHashtagsDuplicates = (value) => {
  const hashtags = getHashtags(value).map((hashtag) => hashtag.toLowerCase());
  return hashtags.length === new Set(hashtags).size;
};

const validateHashtagsFormat = (value) => {
  const regex = new RegExp(`^#[a-zа-яё0-9]{1,${MAX_HASHTAG_LENGTH - 1}}$`, 'i');
  return getHashtags(value).every((hashtag) => regex.test(hashtag));
};

const validateDescription = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(hashtagsInput, validateHashtagsCount, 'Нельзя указать больше пяти хэш-тегов');
pristine.addValidator(hashtagsInput, validateHashtagsDuplicates, 'Хэш-теги не должны повторяться');
pristine.addValidator(hashtagsInput, validateHashtagsFormat, 'Неправильно введён хэш-тег');
pristine.addValidator(descriptionInput, validateDescription, 'Комментарий не должен превышать 140 символов');

const revokePreviewUrl = () => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }
};

const resetPreview = () => {
  revokePreviewUrl();

  previewImage.src = DEFAULT_PREVIEW_SRC;
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = '';
  });
};

const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  pristine.reset();
  uploadInput.value = '';

  resetPreview();
  resetScale();
  resetEffects();

  document.removeEventListener('keydown', onDocumentKeydown);
};

onDocumentKeydown = (evt) => {
  if (evt.target === hashtagsInput || evt.target === descriptionInput) {
    return;
  }

  if (isMessageVisible()) {
    return;
  }

  if (isEscapeKey(evt)) {
    closeUploadForm();
  }
};

const onUploadInputChange = () => {
  if (uploadInput.files.length === 0) {
    return;
  }

  revokePreviewUrl();

  previewUrl = URL.createObjectURL(uploadInput.files[0]);

  previewImage.src = previewUrl;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url("${previewUrl}")`;
  });

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);

  initScale();
  resetEffects();
};

const onCancelButtonClick = (evt) => {
  evt.preventDefault();
  closeUploadForm();
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButton.disabled = true;

  const formData = new FormData(uploadForm);

  sendData(formData)
    .then(() => {
      closeUploadForm();
      showMessage('success');
    })
    .catch(() => {
      showMessage('error');
    })
    .finally(() => {
      submitButton.disabled = false;
    });
};

uploadInput.addEventListener('change', onUploadInputChange);
cancelButton.addEventListener('click', onCancelButtonClick);
uploadForm.addEventListener('submit', onFormSubmit);
