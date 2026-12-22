// Picking a project keeps its technologies loaded and empties the other slots.
// Each container lists its projects in data-in, for example data-in="tms mobile".

const buttons = [...document.querySelectorAll('#picker button')];
const containers = document.querySelectorAll('#yard li');
const trolley = document.getElementById('trolley');
const load = document.getElementById('load');
const positions = { all: 50, tms: 30, mobile: 66, shared: 42, factory: 74 };

function show(project) {
  containers.forEach(container => {
    const used = project === 'all' || container.dataset.in.split(' ').includes(project);
    container.classList.toggle('out', !used);
  });
  buttons.forEach(button => {
    const active = button.dataset.project === project;
    button.setAttribute('aria-pressed', active);
    if (active) load.textContent = button.textContent;
  });
  trolley.style.setProperty('--at', `${positions[project]}%`);
}

buttons.forEach(button => {
  button.addEventListener('click', () => show(button.dataset.project));
});

const copy = document.getElementById('copy');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('nclam.work.2002@gmail.com');
    copy.textContent = 'Copied';
  } catch {
    copy.textContent = 'Select the address to copy it';
  }
  setTimeout(() => { copy.textContent = 'Copy email'; }, 2000);
});
