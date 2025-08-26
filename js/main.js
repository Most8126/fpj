// js/main.js
document.addEventListener('DOMContentLoaded', function () {
  // BURGER MENU
  const burger = document.getElementById('burgerBtn');
  const mainNav = document.getElementById('mainNav');

  burger.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    burger.classList.toggle('open');
  });

  // Close nav on link click (mobile)
  document.querySelectorAll('#mainNav a').forEach(a => {
    a.addEventListener('click', () => {
      mainNav.classList.remove('open');
      burger.classList.remove('open');
    });
  });

  // PLANS: select / active
  const planEls = document.querySelectorAll('.plan');
  const selectBtns = document.querySelectorAll('.btn-select');

  function setActivePlan(planEl) {
    planEls.forEach(el => el.classList.remove('active'));
    planEl.classList.add('active');
    // optionally add a class to visually highlight; keep data-plan if needed
  }

  selectBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const plan = e.target.closest('.plan');
      setActivePlan(plan);
      // small animation feedback
      e.target.blur();
    });
  });

  // Optionally set default active (Premium)
  const defaultPlan = document.querySelector('.plan--highlight');
  if (defaultPlan) setActivePlan(defaultPlan);

  // ------------------- SLIDER ----------------------
  const slider = document.getElementById('slider');
  const slides = document.querySelectorAll('.slide');
  const points = document.querySelectorAll('.point');
  const prevBtn = document.getElementById('arrow-left');
  const nextBtn = document.getElementById('arrow-right');

  let index = 0; // активний слайд

  function updateSlider() {
    // рухаємо весь слайдер
    slider.style.transform = `translateX(-${index * (100 / 3)}%)`;

    // оновлюємо точки
    points.forEach((p, i) => {
      p.classList.toggle('active-point', i === index);
    });

    // оновлюємо рамку (active-slide)
    slides.forEach((s, i) => {
      const content = s.querySelector('.slider-content');
      content.classList.toggle('active-slide', i === index);
    });
  }

  nextBtn.addEventListener('click', () => {
    index = (index + 1) % slides.length;
    updateSlider();
  });

  prevBtn.addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length;
    updateSlider();
  });

  // клік по точках
  points.forEach((point, i) => {
    point.addEventListener('click', () => {
      index = i;
      updateSlider();
    });
  });

  updateSlider()});