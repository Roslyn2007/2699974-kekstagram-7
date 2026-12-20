// Настройки для каждого эффекта (мин, макс, шаг, старт, единица измерения, CSS-свойство)
const EFFECTS = {
  none: { min: 0, max: 100, step: 1, start: 100, unit: '', style: '', hidden: true },
  chrome: { min: 0, max: 1, step: 0.1, start: 1, unit: '', style: 'grayscale', hidden: false },
  sepia: { min: 0, max: 1, step: 0.1, start: 1, unit: '', style: 'sepia', hidden: false },
  marvin: { min: 0, max: 100, step: 1, start: 100, unit: '%', style: 'invert', hidden: false },
  phobos: { min: 0, max: 3, step: 0.1, start: 3, unit: 'px', style: 'blur', hidden: false },
  heat: { min: 1, max: 3, step: 0.1, start: 3, unit: '', style: 'brightness', hidden: false }
};

const imagePreview = document.querySelector('.img-upload__preview img');
const effectLevelSlider = document.querySelector('.effect-level__slider');
const effectLevelValue = document.querySelector('.effect-level__value');
const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectsRadios = document.querySelectorAll('.effects__radio');

let currentEffect = 'none';

// Инициализация слайдера (noUiSlider глобально доступен)
noUiSlider.create(effectLevelSlider, {
  range: { min: EFFECTS.none.min, max: EFFECTS.none.max },
  start: EFFECTS.none.start,
  step: EFFECTS.none.step,
  connect: 'lower',
});

// Прячем слайдер при старте (так как выбран эффект "Оригинал")
effectLevelContainer.classList.add('hidden');

// Обработчик движения слайдера
effectLevelSlider.noUiSlider.on('update', (values) => {
  const value = Number(values[0]);
  effectLevelValue.value = value; // Записываем в скрытое поле

  if (currentEffect !== 'none') {
    const effect = EFFECTS[currentEffect];
    imagePreview.style.filter = `${effect.style}(${value}${effect.unit})`;
  }
});

// Функция переключения эффекта
const updateEffect = (effectName) => {
  currentEffect = effectName;
  const effect = EFFECTS[effectName];

  if (effect.hidden) {
    effectLevelContainer.classList.add('hidden');
    imagePreview.style.filter = '';
  } else {
    effectLevelContainer.classList.remove('hidden');
    // Обновляем настройки слайдера под новый эффект и сбрасываем ползунок
    effectLevelSlider.noUiSlider.updateOptions({
      range: { min: effect.min, max: effect.max },
      start: effect.start,
      step: effect.step,
    });
  }
};

// Слушаем клики по радио-кнопкам эффектов
effectsRadios.forEach((radio) => {
  radio.addEventListener('change', (evt) => {
    updateEffect(evt.target.value);
  });
});

export const resetEffects = () => {
  effectsRadios[0].checked = true; // Ставим галочку на "Оригинал"
  updateEffect('none');
};
