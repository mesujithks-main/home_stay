import './styles.css';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('is-open');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('is-open', !isOpen);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
matchMedia('(min-width: 801px)').addEventListener('change', closeMenu);

const form = document.querySelector('#availability-form');
const checkIn = document.querySelector('#check-in');
const checkOut = document.querySelector('#check-out');
const roomType = document.querySelector('#room-type');

function localDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function nextDay(value) {
  const date = new Date(`${value}T12:00:00`);
  date.setDate(date.getDate() + 1);
  return localDate(date);
}

function validateDates() {
  checkIn.min = localDate(new Date());
  checkOut.min = nextDay(checkIn.value || checkIn.min);
  checkOut.setCustomValidity(
    checkOut.value && checkOut.value < checkOut.min
      ? 'Please choose a check-out date after your check-in date.'
      : ''
  );
}

validateDates();
checkIn.addEventListener('input', validateDates);
checkOut.addEventListener('input', validateDates);
form.addEventListener('submit', event => {
  event.preventDefault();
  validateDates();
  if (!form.reportValidity()) return;
  const details = new FormData(form);
  const message = [
    "Hello Divya's Homestay! I'd like to check availability.",
    `Check in: ${details.get('checkin')}`,
    `Check out: ${details.get('checkout')}`,
    `Adults: ${details.get('adults')}`,
    `Children: ${details.get('children')}`,
    `Room type: ${roomType.selectedOptions[0].textContent}`,
    'Please let me know the available rooms and rates. Thank you!'
  ].join('\n');
  const url = new URL(form.action);
  url.searchParams.set('text', message);
  window.location.assign(url.href);
});

const photoButtons = [...document.querySelectorAll('.gallery-photo')];
const photoDialog = document.querySelector('#photo-dialog');
const expandedPhoto = document.querySelector('#expanded-photo');
let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + photoButtons.length) % photoButtons.length;
  const image = photoButtons[currentPhoto].querySelector('img');
  expandedPhoto.src = image.src;
  expandedPhoto.alt = image.alt;
  document.querySelector('#photo-caption').textContent = image.alt;
  document.querySelector('#photo-count').textContent = `${currentPhoto + 1} / ${photoButtons.length}`;
}

photoButtons.forEach((button, index) => {
  button.setAttribute('aria-label', `View photo: ${button.querySelector('img').alt}`);
  button.addEventListener('click', () => {
    showPhoto(index);
    photoDialog.showModal();
    document.body.classList.add('dialog-open');
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => photoDialog.close());
document.querySelector('#previous-photo').addEventListener('click', () => showPhoto(currentPhoto - 1));
document.querySelector('#next-photo').addEventListener('click', () => showPhoto(currentPhoto + 1));
photoDialog.addEventListener('click', event => {
  if (event.target === photoDialog) {
    const bounds = photoDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) photoDialog.close();
  }
});
photoDialog.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    photoDialog.close();
  }
  if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
  if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
});
photoDialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));

const sections = [...navigation.querySelectorAll('a')].map(link => ({
  link,
  section: document.querySelector(link.getAttribute('href'))
}));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        sections.forEach(({ link, section }) => {
          const active = section === entry.target;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    });
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  sections.forEach(({ section }) => observer.observe(section));
}

document.querySelector('#year').textContent = new Date().getFullYear();
window.addEventListener('load', () => {
  if (typeof window.jotformEmbedHandler === 'function') {
    window.jotformEmbedHandler("iframe[id='JotFormIFrame-262833319679066']", 'https://form.jotform.com/');
  }
});
