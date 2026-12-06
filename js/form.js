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
  if (!value.trim()) {return true;} // Поле необязательное

  const hashtags = value.toLowerCase().split(/\s+/);

  if (hashtags.length > 5) {return false;} // Не более 5 хэштегов

  const uniqueHashtags = new Set(hashtags);
  if (uniqueHashtags.size !== hashtags.length) {return false;} // Нет повторов

  const regex = /^#[a-zа-яё0-9]{1,19}$/i; // От 1 до 19 символов после #
  return hashtags.every((tag) => regex.test(tag));
};

// Валидация комментария (не более 140 символов)
const validateDescription = (value) => value.length <= 140;

// Привязываем валидаторы
pristine.addValidator(hashtagsInput, validateHashtags, 'Неправильно введены хэштеги');
pristine.addValidator(descriptionInput, validateDescription, 'Комментарий не должен превышать 140 символов');

// --- Логика открытия и закрытия формы ---

const closeForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  // Сбрасываем форму, ошибки валидации и поле выбора файла
  uploadForm.reset();
  pristine.reset();
  uploadInput.value = ''; // Важно для повторного выбора того же файла

  // Отключаем правило для линтера, так как функция объявлена ниже
  // eslint-disable-next-line no-use-before-define
  document.removeEventListener('keydown', onEscKeyDown);
};

const onEscKeyDown = (evt) => {
  // Если фокус в полях ввода, Esc не закрывает окно
  if (evt.target === hashtagsInput || evt.target === descriptionInput) {
    return;
  }

  if (evt.key === 'Escape') {
    closeForm();
  }
};

// Открытие формы при выборе файла
uploadInput.addEventListener('change', () => {
  if (uploadInput.files.length > 0) {
    uploadOverlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onEscKeyDown);
  }
});

// Закрытие по крестику
cancelButton.addEventListener('click', closeForm);

// Валидация при отправке
uploadForm.addEventListener('submit', (evt) => {
  const isValid = pristine.validate();

  if (!isValid) {
    evt.preventDefault(); // Блокируем отправку, если есть ошибки
  }
});
