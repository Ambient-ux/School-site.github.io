// Инициализация всех тултипов
document.addEventListener('DOMContentLoaded', function () {
     var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
     var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
          return new bootstrap.Tooltip(tooltipTriggerEl);
     });
});


// Уведомление 
function showToast() {
     const toastEl = document.getElementById('liveToast');
     const toast = new bootstrap.Toast(toastEl);
     toast.show();
}



// Улучшенная плавная прокрутка для всех ссылок с #
document.addEventListener('DOMContentLoaded', function () {
     const links = document.querySelectorAll('a[href^="#"]:not([href="#"])');

     links.forEach(link => {
          link.addEventListener('click', function (e) {
               e.preventDefault();

               const targetId = this.getAttribute('href');
               const targetElement = document.querySelector(targetId);

               if (targetElement) {
                    const headerHeight = document.querySelector('.navbar')?.offsetHeight || 70;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

                    window.scrollTo({
                         top: targetPosition,
                         behavior: 'smooth'
                    });
               }
          });
     });
});


// Плавное появление элементов
document.addEventListener('DOMContentLoaded', function () {
     const fadeElements = document.querySelectorAll('.service-card, .feature-card, .section-title, .about-text');

     // Добавляем класс для CSS-анимации
     fadeElements.forEach(el => el.classList.add('fade-on-scroll'));

     const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
               if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
               }
          });
     }, { threshold: 2, rootMargin: '0px 0px -20px 0px' });

     fadeElements.forEach(el => observer.observe(el));
});


// Кнопка "Наверх" с плавным появлением
document.addEventListener('DOMContentLoaded', function () {
     // Создаём кнопку, если её нет
     if (!document.getElementById('backToTop')) {
          const btn = document.createElement('button');
          btn.id = 'backToTop';
          btn.innerHTML = '<i class="bi bi-arrow-up"></i>';
          btn.setAttribute('aria-label', 'Наверх');
          document.body.appendChild(btn);

          // Стили для кнопки (можно добавить в CSS)
          const style = document.createElement('style');
          style.textContent = `
      #backToTop {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 45px;
        height: 45px;
        border-radius: 50%;
        background: white;
        border: 1px solid #e0e0e0;
        color: #5a5a5a;
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s;
        z-index: 1000;
      }
      #backToTop:hover {
        background: #f0f0f0;
        color: #1a1a1a;
      }
      #backToTop.show {
        opacity: 1;
        visibility: visible;
      }
    `;
          document.head.appendChild(style);
     }

     const backToTop = document.getElementById('backToTop');

     window.addEventListener('scroll', () => {
          if (window.scrollY > 300) {
               backToTop.classList.add('show');
          } else {
               backToTop.classList.remove('show');
          }
     });

     backToTop.addEventListener('click', () => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
     });
});