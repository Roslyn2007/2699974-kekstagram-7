const EFFECTS = {
  none: { min: 0, max: 100, step: 1, start: 100, unit: '', style: '', hidden: true },
  chrome: { min: 0, max: 1, step: 0.1, start: 1, unit: '', style: 'grayscale', hidden: false },
  sepia: { min: 0, max: 1, step: 0.1, start: 1, unit: '', style: 'sepia', hidden: false },
  marvin: { min: 0, max: 100, step: 1, start: 100, unit: '%', style: 'invert', hidden: false },
  phobos: { min: 0, max: 3, step: 0.1, start: 3, unit: 'px', style: 'blur', hidden: false },
  heat: { min: 1, max: 3, step: 0.1, start: 3, unit: '', style: 'brightness', hidden: false },
};

const uploadForm = document.querySelector('.img-upload__form');
const imagePreview = uploadForm.querySelector('.img-upload__preview img');
const effectLevelSlider = uploadForm.querySelector('.effect-level__slider');
const effectLevelValue = uploadForm.querySelector('.effect-level__value');
const effectLevelContainer = uploadForm.querySelector('.img-upload__effect-level');
const effectsRadios = uploadForm.querySelectorAll('.effects__radio');

let currentEffect = 'none';

noUiSlider.create(effectLevelSlider, {
  range: { min: EFFECTS.none.min, max: EFFECTS.none.max },
  start: EFFECTS.none.start,
  step: EFFECTS.none.step,
  connect: 'lower',
});

effectLevelContainer.classList.add('hidden');

effectLevelSlider.noUiSlider.on('update', (values) => {
  const value = values[0];
  effectLevelValue.value = value;

  if (currentEffect !== 'none') {
    const effect = EFFECTS[currentEffect];
    imagePreview.style.filter = `${effect.style}(${value}${effect.unit})`;
  }
});

const updateEffect = (effectName) => {
  currentEffect = effectName;
  const effect = EFFECTS[effectName];

  if (effect.hidden) {
    effectLevelContainer.classList.add('hidden');
    imagePreview.style.filter = '';
  } else {
    effectLevelContainer.classList.remove('hidden');
    effectLevelSlider.noUiSlider.updateOptions({
      range: { min: effect.min, max: effect.max },
      start: effect.start,
      step: effect.step,
    });
  }
};

effectsRadios.forEach((radio) => {
  radio.addEventListener('change', (evt) => {
    updateEffect(evt.target.value);
  });
});

export const resetEffects = () => {
  effectsRadios[0].checked = true;
  updateEffect('none');
};
