const swiper = new Swiper('.swiper', {
  slidesPerView: 1,
  spaceBetween: 10,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.nav-next',
    prevEl: '.nav-prev',
  },
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    1300: {
      slidesPerView: 4,
      spaceBetween: 30,
    },
  },
});
document.addEventListener('DOMContentLoaded', function () {

// Возможности
  var wrap = document.querySelector('.possibilities-wrapper');
  var b1 = wrap.querySelector('.industries-list-left');
  var b2 = wrap.querySelector('.industries-list-right');

  function setHeights() {
    wrap.style.setProperty('--h1', b1.offsetHeight + 'px');
    wrap.style.setProperty('--h2', b2.offsetHeight + 'px');
  }

  setHeights();

  var ro = new ResizeObserver(setHeights);
  ro.observe(b1);
  ro.observe(b2);
// Возможности
// -----------
// Слайдер на главной
(function () {
  document.querySelectorAll('.hero-slider').forEach(function (box) {
    var slides = box.querySelectorAll('.hs-slide');
    if (slides.length < 2) return;
    var hold = +box.dataset.hold || 10000;
    var fade = +box.dataset.fade || 1500;
    var dip = box.dataset.dip === 'true';
    box.style.setProperty('--hs-fade', fade + 'ms');
    if (dip) box.classList.add('is-dip');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove('is-active');
      i = (i + 1) % slides.length;
      slides[i].classList.add('is-active');
    }, hold + (dip ? fade * 2 : fade));
  });
})();
// Слайдер на главной
// -----------
(function () {
    var KEY = 'cookieConsentAccepted';
    var banner = document.getElementById('cookieBanner');
    var button = document.getElementById('cookieAccept');
    if (!banner || !button) return;

    var accepted = false;
    try {
      accepted = localStorage.getItem(KEY) === 'yes';
    } catch (e) {}

    if (!accepted) {
      banner.hidden = false;
    }

    button.addEventListener('click', function () {
      try {
        localStorage.setItem(KEY, 'yes');
      } catch (e) {}
      banner.hidden = true;
    });
  })();

  //---
  function onEntry(entry) {
  entry.forEach(change => {
    if (change.isIntersecting) {
     change.target.classList.add('element-show');
    }
  });
}
  let options = {
  threshold: [0.5] };
let observer2 = new IntersectionObserver(onEntry, options);
let elements = document.querySelectorAll('.element-animation');

for (let elm of elements) {
  observer2.observe(elm);
}
});