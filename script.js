// Shared navigation and carbon-footprint calculator
const menuButton = document.querySelector('.menu-btn');
if (menuButton) menuButton.addEventListener('click', () => document.querySelector('.nav').classList.toggle('open'));
const form = document.querySelector('#footprint-form');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const distance = Number(document.querySelector('#distance').value);
    const electricity = Number(document.querySelector('#electricity').value);
    const transport = { car: 0.21, bike: 0.10, bus: 0.08, train: 0.04, cycle: 0 }[document.querySelector('#transport').value];
    const travel = distance * 30 * transport;
    const power = electricity * 0.7;
    const diet = { plant: 90, mixed: 150, meat: 220 }[document.querySelector('#diet').value];
    const lifestyle = { low: 45, average: 90, high: 150 }[document.querySelector('#lifestyle').value];
    const life = diet + lifestyle;
    const total = travel + power + life;
    document.querySelector('#total').textContent = total.toFixed(1);
    document.querySelector('#result-message').textContent = total < 250 ? 'Your estimated footprint is relatively low. Keep building good habits!' : total < 500 ? 'There is room to reduce your footprint with a few practical changes.' : 'Consider focusing on the category with the largest contribution first.';
    [['travel', travel], ['power', power], ['life', life]].forEach(([key, value]) => {
      document.querySelector(`#${key}-value`).textContent = value.toFixed(1);
      document.querySelector(`#${key}-bar`).style.width = `${total ? value / total * 100 : 0}%`;
    });
    document.querySelector('#result').hidden = false;
    document.querySelector('#result').scrollIntoView({ block: 'nearest' });
  });
  form.addEventListener('reset', () => { document.querySelector('#result').hidden = true; });
}
