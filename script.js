const themeButton = document.querySelector('.theme-toggle');
const themeLabel = document.querySelector('.theme-label');
const nextButton = document.querySelector('#next-photo');
const featuredPhoto = document.querySelector('#featured-photo');
const featuredCaption = document.querySelector('#featured-caption');
const captionButton = document.querySelector('#caption-toggle');
const photoCaptions = document.querySelectorAll('.photo-caption');

function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeLabel.textContent = dark ? 'Light mode' : 'Dark mode';
}

function changeTheme() {
  const dark = !document.body.classList.contains('dark');
  setTheme(dark);
  try {
    localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
  } catch (error) {
    // The switch also works when browser storage is unavailable.
  }
}

if (themeButton) {
  themeButton.hidden = false;
  try {
    setTheme(localStorage.getItem('portfolio-theme') === 'dark');
  } catch (error) {
    setTheme(false);
  }
  themeButton.addEventListener('click', changeTheme);
}

const photographs = [
  { file: 'street-02', alt: 'Two people carrying umbrellas cast shadows on a wall beside a bicycle.', caption: '01 / Umbrellas and shadows' },
  { file: 'street-01', alt: 'A person in an orange coat crosses a busy street beside a yellow taxi.', caption: '02 / Orange coat, West 35th Street' },
  { file: 'street-04', alt: 'Small purple flowers lie among bright shopping bags in a street bin.', caption: '03 / Flowers and bags' }
];
let photoIndex = 0;

function nextPhoto() {
  photoIndex = (photoIndex + 1) % photographs.length;
  const photo = photographs[photoIndex];
  featuredPhoto.srcset = `images/${photo.file}.jpg 1x, images/${photo.file}@2x.jpg 2x`;
  featuredPhoto.src = `images/${photo.file}.jpg`;
  featuredPhoto.alt = photo.alt;
  featuredCaption.textContent = photo.caption;
}

if (nextButton && featuredPhoto && featuredCaption) {
  nextButton.hidden = false;
  nextButton.addEventListener('click', nextPhoto);
}

function toggleCaptions() {
  const show = photoCaptions[0].hidden;
  photoCaptions.forEach(function (caption) {
    caption.hidden = !show;
  });
  captionButton.textContent = show ? 'Hide captions' : 'Show captions';
}

if (captionButton) {
  captionButton.hidden = false;
  captionButton.addEventListener('click', toggleCaptions);
}
