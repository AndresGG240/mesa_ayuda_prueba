const sections = document.querySelectorAll('[data-background]');
const backgroundImages = document.querySelectorAll('.background__image');

const setActiveBackground = (name) => {
  backgroundImages.forEach((image) => {
    image.classList.toggle('is-active', image.classList.contains(`background__image--${name}`));
  });
};

const observer = new IntersectionObserver(
  (entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach((entry) => {
        const bgName = entry.target.getAttribute('data-background');
        setActiveBackground(bgName);
      });
  },
  {
    threshold: 0.5,
  }
);

sections.forEach((section) => observer.observe(section));
