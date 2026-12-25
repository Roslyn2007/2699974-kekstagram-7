const EFFECTS = {
  none: { min: 0, max: 100, step: 1, start: 100, unit: '', style: '', hidden: true },
  chrome: { min: 0, max: 1, step: 0.1, start: 1, unit: '', style: 'grayscale', hidden: false },
  sepia: { min: 0, max: 1, step: 0.1, start: 1, unit: '', style: 'sepia', hidden: false },
  marvin: { min: 0, max: 100, step: 1, start: 100, unit: '%', style: 'invert', hidden: false },
  phobos: { min: 0, max: 3, step: 0.1, start: 3, unit: 'px', style: 'blur', hidden: false },
  heat: { min: 1, max: 3, step: 0.1, start: 3, unit: '', style: 'brightness', hidden: false },
};

const uploadForm = document.querySelector('.img-upload__form');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectLevelSlider = uploadForm.querySelector('.effect-level__slider');
const effectLevelValue = uploadForm.querySelector('.effect-level__value');
const effectLevelContainer = uploadForm.querySelector('.img-upload__effect-level');
const effectsRadios = uploadForm.querySelectorAll('.effects__radio');
const noneEffectRadio = uploadForm.querySelector('#effect-none');

let currentEffect = noneEffectRadio.value;

const onSliderUpdate = (values) => {
  const value = values[0];
  effectLevelValue.value = value;

  if (currentEffect !== 'none') {
    const effect = EFFECTS[currentEffect];
    previewImage.style.filter = `${effect.style}(${value}${effect.unit})`;
  }
};

noUiSlider.create(effectLevelSlider, {
  range: { min: EFFECTS.none.min, max: EFFECTS.none.max },
  start: EFFECTS.none.start,
  step: EFFECTS.none.step,
  connect: 'lower',
});

effectLevelContainer.classList.add('hidden');
effectLevelSlider.noUiSlider.on('update', onSliderUpdate);

const updateEffect = (effectName) => {
  currentEffect = effectName;
  const effect = EFFECTS[effectName];

  if (effect.hidden) {
    effectLevelContainer.classList.add('hidden');
    previewImage.style.filter = '';
  } else {
    effectLevelContainer.classList.remove('hidden');
    effectLevelSlider.noUiSlider.updateOptions({
      range: { min: effect.min, max: effect.max },
      start: effect.start,
      step: effect.step,
    });
  }
};

const onEffectChange = (evt) => {
  updateEffect(evt.target.value);
};

effectsRadios.forEach((radio) => {
  radio.addEventListener('change', onEffectChange);
});

const resetEffects = () => {
  noneEffectRadio.checked = true;
  updateEffect(noneEffectRadio.value);
};

export { resetEffects };
