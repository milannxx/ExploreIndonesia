const swiper = new Swiper('.secrets_slider_viewport', {
    // Основные настройки
    slidesPerView: 1, // Сколько слайдов показывать
    spaceBetween: 20, // Расстояние между ними
    loop: true,       // Бесконечный цикл
    
    // Подключаем стрелки
    navigation: {
        nextEl: '.next',
        prevEl: '.prev',
    },

    // Подключаем точки (пагинацию)
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

    // Адаптив под разные экраны
    breakpoints: {
        1024: {
            slidesPerView: 3,
        }
    }
});


// // слайдер

// document.addEventListener('DOMContentLoaded', () => {
//     const track = document.getElementById('secretsTrack');
//     const dots = document.querySelectorAll('.dot');
//     const prevBtn = document.querySelector('.slider_arrow.prev');
//     const nextBtn = document.querySelector('.slider_arrow.next');

//     // Получаем оригинальные слайды
//     const slides = Array.from(document.querySelectorAll('.secrets_slide'));
//     const total = slides.length;

//     // ШАГ 1: Клонируем первую и вторую карточки в конец, а последнюю в начало
//     // Это заполнит те самые "пустоты", которые ты видишь на 5-й точке
//     const firstClone = slides[0].cloneNode(true);
//     const secondClone = slides[1].cloneNode(true);
//     const lastClone = slides[total - 1].cloneNode(true);

//     track.appendChild(firstClone);
//     track.appendChild(secondClone);
//     track.prepend(lastClone);

//     let index = 1; // Начинаем с 1 (так как 0 - это клон последней)
//     let isMoving = false;

//     function move(animate = true) {
//         const width = slides[0].offsetWidth;
//         const gap = 31; // Твой отступ

//         track.style.transition = animate ? 'transform 0.5s ease-in-out' : 'none';
//         track.style.transform = `translateX(-${index * (width + gap)}px)`;

//         // Обновляем точки
//         let dotActive = index - 1;
//         if (index === 0) dotActive = total - 1;
//         if (index > total) dotActive = 0;

//         dots.forEach((d, i) => d.classList.toggle('active', i === dotActive));
//     }

//     // ШАГ 2: "Бесшовный" прыжок
//     track.addEventListener('transitionend', () => {
//         isMoving = false;
//         if (index > total) {
//             index = 1;
//             move(false);
//         }
//         if (index === 0) {
//             index = total;
//             move(false);
//         }
//     });

//     nextBtn.onclick = () => {
//         if (isMoving) return;
//         isMoving = true;
//         index++;
//         move();
//     };

//     prevBtn.onclick = () => {
//         if (isMoving) return;
//         isMoving = true;
//         index--;
//         move();
//     };

//     dots.forEach((dot, i) => {
//         dot.onclick = () => {
//             if (isMoving) return;
//             index = i + 1;
//             move();
//         };
//     });

//     // Старт
//     move(false);
// });

// бургер меню 

const burgerBtn = document.getElementById('burgerBtn');
const closeBtn = document.getElementById('closeBtn');
const menu = document.getElementById('menu');

burgerBtn.addEventListener('click', function () {
    menu.classList.add('active');
});

closeBtn.addEventListener('click', function () {
    menu.classList.remove('active');
});

const button = document.querySelector('.button');
const header = document.getElementById('header');

button.addEventListener('click', () => {
    header.scrollIntoView({
        behavior: 'smooth'
    });
});