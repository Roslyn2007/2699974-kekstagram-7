const debounce = (callback, timeoutDelay) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), timeoutDelay);
  };
};

const isEscapeKey = (evt) => evt.key === 'Escape';

const shuffleArray = (elements) => {
  const shuffledElements = [...elements];

  for (let i = shuffledElements.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledElements[i], shuffledElements[j]] = [shuffledElements[j], shuffledElements[i]];
  }

  return shuffledElements;
};

export { debounce, isEscapeKey, shuffleArray };
