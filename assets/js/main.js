const swiper = new Swiper('.swiper', {
  slidesPerView: 3,
  spaceBetween: 20,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  breakpoints: {
    640: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
  },
});
document.addEventListener('DOMContentLoaded', function () {


  var wrap = document.querySelector('.possibilities-wrapper');
  var b1 = wrap.querySelector('.industries-list-left');
  var b2 = wrap.querySelector('.industries-list-right');

  function setHeights() {
    wrap.style.setProperty('--h1', b1.offsetHeight + 'px');
    wrap.style.setProperty('--h2', b2.offsetHeight + 'px');
  }

  setHeights();

  // пересчитывать при изменении размеров блоков (ресайз окна, перенос текста, загрузка картинок)
  var ro = new ResizeObserver(setHeights);
  ro.observe(b1);
  ro.observe(b2);


});