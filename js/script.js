// ============================================================
// js/script.js — БЛЕСК DETAILING
// ============================================================

// Импортируем только то, что нужно для проверки пользователя
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

// Берем готовый экземпляр Auth из window (он создается в index.html)
const auth = window.auth;

document.addEventListener('DOMContentLoaded', () => {
    
    // ============================================================
    // 1. АВТОРИЗАЦИЯ И МОДАЛЬНОЕ ОКНО ПОЛЬЗОВАТЕЛЯ
    // ============================================================
    const userBtn = document.querySelector('.user-btn');
    
    if (userBtn) {
        // Динамически создаем модальное окно, если его нет в HTML
        if (!document.getElementById('userModal')) {
            const modalHTML = `
                <div class="user-modal" id="userModal">
                    <div class="user-modal-content">
                        <button class="user-modal-close" id="closeUserModal">×</button>
                        <div class="user-modal-avatar" id="modalAvatar">U</div>
                        <h3 id="modalUserName">Имя</h3>
                        <span class="user-email" id="modalUserEmail">email@mail.ru</span>
                        <button class="logout-btn" id="logoutBtn">ВЫЙТИ ИЗ АККАУНТА</button>
                    </div>
                </div>
            `;
            document.body.insertAdjacentHTML('beforeend', modalHTML);
        }

        const modal = document.getElementById('userModal');
        const closeBtn = document.getElementById('closeUserModal');
        const logoutBtn = document.getElementById('logoutBtn');
        const nameText = document.getElementById('modalUserName');
        const emailText = document.getElementById('modalUserEmail');
        const avatar = document.getElementById('modalAvatar');

        let currentUser = null;

        // Слушаем изменения состояния (вошел / вышел)
        onAuthStateChanged(auth, (user) => {
            currentUser = user;
        });

        // Клик по иконке человечка
        userBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (currentUser) {
                // Если пользователь авторизован - показываем окно
                const displayName = currentUser.displayName || 'Клиент';
                nameText.textContent = displayName;
                emailText.textContent = currentUser.email;
                avatar.textContent = displayName.charAt(0).toUpperCase();
                modal.classList.add('active');
            } else {
                // Если не авторизован - перекидываем на auth.html
                window.location.href = 'auth.html';
            }
        });

        // Закрытие окна (по крестику или клику на фон)
        if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));
        modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });

        // Выход из аккаунта
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                signOut(auth).then(() => {
                    modal.classList.remove('active');
                    nameText.textContent = '';
                    emailText.textContent = '';
                    window.location.reload(); // Перезагружаем страницу
                });
            });
        }
    }

    // ============================================================
    // 2. МОБИЛЬНОЕ МЕНЮ (БУРГЕР И АККОРДЕОН)
    // ============================================================
    const burgerBtn = document.getElementById('burger-btn');
    const mobileNav = document.getElementById('mobile-nav');

    if (burgerBtn && mobileNav) {
        burgerBtn.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
        });
    }

    // Аккордеон для "Услуги" в мобильном меню
    const mobileUslugiToggle = document.getElementById('mobile-uslugi-toggle');
    const mobileUslugiSubmenu = document.getElementById('mobile-uslugi-submenu');

    if (mobileUslugiToggle && mobileUslugiSubmenu) {
        mobileUslugiToggle.addEventListener('click', (e) => {
            e.preventDefault();
            mobileUslugiToggle.classList.toggle('active');
            mobileUslugiSubmenu.classList.toggle('active');
        });
    }

    // Закрываем меню при клике на любую ссылку в нем
    if (mobileNav) {
        mobileNav.querySelectorAll('a:not(.mobile-nav-toggle)').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
            });
        });
    }

    // ============================================================
    // 3. РЕКЛАМНЫЙ БАННЕР (КАРУСЕЛЬ)
    // ============================================================
    const promoSlides = document.querySelectorAll('.promo-slide');
    const promoDots = document.querySelectorAll('.dot');
    const promoPrev = document.getElementById('promo-prev');
    const promoNext = document.getElementById('promo-next');
    
    if (promoSlides.length > 0 && promoPrev && promoNext) {
        let promoIndex = 0;
        let promoInterval;

        function showPromoSlide(index) {
            promoSlides.forEach(slide => slide.classList.remove('active'));
            promoDots.forEach(dot => dot.classList.remove('active'));
            promoSlides[index].classList.add('active');
            promoDots[index].classList.add('active');
        }

        function nextPromoSlide() {
            promoIndex = (promoIndex + 1) % promoSlides.length;
            showPromoSlide(promoIndex);
        }

        function startPromoAutoPlay() {
            promoInterval = setInterval(nextPromoSlide, 5000);
        }

        promoNext.addEventListener('click', () => {
            clearInterval(promoInterval);
            nextPromoSlide();
            startPromoAutoPlay();
        });

        promoPrev.addEventListener('click', () => {
            clearInterval(promoInterval);
            promoIndex = (promoIndex - 1 + promoSlides.length) % promoSlides.length;
            showPromoSlide(promoIndex);
            startPromoAutoPlay();
        });

        promoDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                clearInterval(promoInterval);
                promoIndex = index;
                showPromoSlide(promoIndex);
                startPromoAutoPlay();
            });
        });

        startPromoAutoPlay();
    }

    // ============================================================
    // 4. КАРУСЕЛЬ ТИПОВ КУЗОВА
    // ============================================================
    const carData = {
        mini: {
            title: "Городской хэтчбек",
            desc: "Быстрый уход и защита для компактных автомобилей.",
            price: "от 8 900 ₽",
            category: "КАТЕГОРИЯ 01 / 04",
            img: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=2070&auto=format&fit=crop"
        },
        sedan: {
            title: "Бизнес-седан",
            desc: "Комплексный уход и восстановление глубокого глянца.",
            price: "от 11 900 ₽",
            category: "КАТЕГОРИЯ 02 / 04",
            img: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop"
        },
        jeep_crossover: {
            title: "Джип / Кроссовер",
            desc: "Специализированная химия для больших площадей и сложных форм кузова.",
            price: "от 15 500 ₽",
            category: "КАТЕГОРИЯ 03 / 04",
            img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop"
        },
        minivan: {
            title: "Семейный минивэн",
            desc: "Деликатная химчистка просторного салона и уход за кузовом.",
            price: "от 16 900 ₽",
            category: "КАТЕГОРИЯ 04 / 04",
            img: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?q=80&w=2070&auto=format&fit=crop"
        }
    };

    const keys = Object.keys(carData);
    let currentIndex = 1; // Начинаем с седана

    const tabs = document.querySelectorAll('.tab-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    const carImg = document.getElementById('car-img');
    const carTitle = document.getElementById('car-title');
    const carDesc = document.getElementById('car-desc');
    const carPrice = document.getElementById('car-price');
    const carCategory = document.getElementById('car-category');

    const mobileTrigger = document.getElementById('mobile-select-trigger');
    const mobileMenu = document.getElementById('mobile-select-menu');
    const mobileClose = document.getElementById('mobile-select-close');
    const mobileOptions = document.querySelectorAll('.mobile-select-options li');
    const mobileSelectedText = document.getElementById('mobile-selected-text');
    const mobileMenuActiveText = document.getElementById('mobile-menu-active-text');

    if (carImg && tabs.length > 0) {
                function updateCarousel(index) {
            const key = keys[index];
            const data = carData[key];

            // 1. Текст меняем сразу (мгновенно)
            carTitle.textContent = data.title;
            carDesc.textContent = data.desc;
            carPrice.textContent = data.price;
            carCategory.textContent = data.category;

            // 2. Плавно скрываем старую картинку
            carImg.style.opacity = 0;

            // 3. Создаем невидимую картинку в памяти, чтобы загрузить её ДО того, как показывать
            const tempImg = new Image();
            tempImg.src = data.img;
            
            tempImg.onload = () => {
                // Когда новая картинка полностью загрузилась, меняем src и показываем её
                carImg.src = data.img;
                carImg.style.opacity = 1;
            };

            // Обновляем табы на ПК
            tabs.forEach(t => t.classList.remove('active'));
            if (tabs[index]) tabs[index].classList.add('active');

            // Обновляем мобильный селект
            if (mobileOptions.length > 0) {
                mobileOptions.forEach(opt => opt.classList.remove('active'));
                const activeOption = document.querySelector(`.mobile-select-options li[data-value="${key}"]`);
                if (activeOption) {
                    activeOption.classList.add('active');
                    const text = activeOption.textContent.replace('✓', '').trim();
                    mobileSelectedText.textContent = text;
                    mobileMenuActiveText.textContent = text;
                }
            }
        }

        // Клики по табам ПК
        tabs.forEach((tab, index) => {
            tab.addEventListener('click', () => {
                currentIndex = index;
                updateCarousel(currentIndex);
            });
        });

        // Стрелки ПК
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % keys.length;
                updateCarousel(currentIndex);
            });
        }
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + keys.length) % keys.length;
                updateCarousel(currentIndex);
            });
        }

        // Мобильный селект
        if (mobileTrigger && mobileMenu) {
            mobileTrigger.addEventListener('click', () => {
                mobileTrigger.classList.toggle('open');
                mobileMenu.classList.toggle('active');
            });

            if (mobileClose) {
                mobileClose.addEventListener('click', () => {
                    mobileTrigger.classList.remove('open');
                    mobileMenu.classList.remove('active');
                });
            }

            mobileOptions.forEach(option => {
                option.addEventListener('click', () => {
                    const value = option.getAttribute('data-value');
                    const index = keys.indexOf(value);
                    if (index !== -1) {
                        currentIndex = index;
                        updateCarousel(currentIndex);
                    }
                    mobileTrigger.classList.remove('open');
                    mobileMenu.classList.remove('active');
                });
            });
        }
    }

});