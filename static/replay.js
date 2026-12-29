// A click or a tap on the home page's logo plays its animation again. With reduced motion there is none,
// so there is no button either.
const mark = document.querySelector('.hero .mark');
if (mark?.getAnimations && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'replay';
  button.setAttribute('aria-label', 'Replay the logo animation');
  button.addEventListener('click', () => {
    for (const animation of mark.getAnimations({ subtree: true })) {
      animation.cancel();
      animation.play();
    }
  });
  mark.parentElement.append(button);
}
