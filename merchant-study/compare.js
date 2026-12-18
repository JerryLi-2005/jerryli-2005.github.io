(() => {
  const root = document.getElementById('merchant-flow');
  if (!root) return;

  const pair = root.querySelector('.pair');
  const slider = pair.querySelector('input');
  const zoom = root.querySelector('.zoom-range');
  const steps = root.querySelectorAll('.step button');
  const presets = root.querySelectorAll('[data-split]');
  const expand = root.querySelector('.expand');
  function update() {
    zoom.value = slider.value;
    pair.style.setProperty('--cut', slider.value + '%');
    pair.classList.toggle('single', ['0', '100'].includes(slider.value));
    presets.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.split === slider.value)));
  }
  slider.oninput = update;
  zoom.oninput = () => {
    slider.value = zoom.value;
    update();
  };
  presets.forEach(
    (btn) =>
      (btn.onclick = () => {
        slider.value = btn.dataset.split;
        update();
      }),
  );
  steps.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        steps.forEach((step, j) => step.setAttribute('aria-pressed', String(i === j)));
        root.querySelectorAll('.layer').forEach((el, j) => (el.hidden = j !== i));
        root.querySelectorAll('.annotation').forEach((el, j) => (el.hidden = j !== i));
      }),
  );
  expand.onclick = () => {
    const large = root.classList.toggle('large');
    expand.setAttribute('aria-expanded', String(large));
    expand.firstElementChild.hidden = large;
    expand.lastElementChild.hidden = !large;
    const display = root.querySelector('.display');
    display.scrollLeft = (display.scrollWidth - display.clientWidth) / 2;
    display.scrollIntoView({ block: 'center' });
  };
  update();
})();
