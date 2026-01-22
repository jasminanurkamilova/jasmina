// ========== ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ==========
let currentTestimonial = 0;
let pricingPeriod = 'monthly';
let activeService = null;
let selectedPlan = null;

// ========== ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ ==========
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех функций
    initPreloader();
    initScrollProgress();
    initNavigation();
    initCounters();
    initTestimonials();
    initPricing();
    initPortfolio();
    initContactForm();
    initParticles();
    initSmoothScroll();
    initAnimations();
    
    // Проверка поддержки браузером
    checkBrowserSupport();
});

// ========== ПРЕЛОАДЕР ==========
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    
    // Показываем прелоадер минимум 2 секунды для эффекта
    setTimeout(() => {
        preloader.classList.add('hidden');
        
        // Удаляем из DOM после анимации
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 600);
    }, 2000);
}

// ========== ПРОГРЕСС БАР ПРИ СКРОЛЛЕ ==========
function initScrollProgress() {
    const progressBar = document.getElementById('progressBar');
    
    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ========== НАВИГАЦИЯ ==========
function initNavigation() {
    // Хедер при скролле
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Обновление активных ссылок в навигации
        updateActiveNavLink();
    });
    
    // Мобильное меню
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Блокировка скролла при открытом меню
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Закрытие меню при клике на ссылку
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Активная навигация
    updateActiveNavLink();
}

// Обновление активных ссылок
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ========== АНИМАЦИЯ СЧЕТЧИКОВ ==========
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    // Отслеживание появления счетчиков
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounterAnimation(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

function startCounterAnimation(counter) {
    const target = parseInt(counter.getAttribute('data-count'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += step;
        if (current < target) {
            counter.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target;
        }
    };
    
    updateCounter();
}

// ========== ОТЗЫВЫ (СЛАЙДЕР) ==========
function initTestimonials() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    
    // Показать первый отзыв
    showTestimonial(0);
    
    // Автоматическое переключение
    setInterval(() => {
        nextTestimonial();
    }, 5000);
}

function showTestimonial(index) {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    
    // Скрыть все отзывы
    testimonials.forEach(testimonial => {
        testimonial.classList.remove('active');
    });
    
    // Убрать активность со всех точек
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Показать выбранный отзыв
    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
    currentTestimonial = index;
}

function nextTestimonial() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
}

function goToTestimonial(index) {
    showTestimonial(index);
}

// ========== ЦЕНЫ (ПЕРЕКЛЮЧЕНИЕ) ==========
function initPricing() {
    const monthlyPrices = document.querySelectorAll('.amount.monthly');
    const yearlyPrices = document.querySelectorAll('.amount.yearly');
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    // Показываем месячные цены по умолчанию
    switchPricing('monthly');
}

function switchPricing(period) {
    const monthlyPrices = document.querySelectorAll('.amount.monthly');
    const yearlyPrices = document.querySelectorAll('.amount.yearly');
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    // Обновляем активную кнопку
    tabBtns.forEach(btn => {
        if (btn.textContent.includes(period === 'monthly' ? 'Ежемесячно' : 'Ежегодно')) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Показываем/скрываем цены
    if (period === 'monthly') {
        monthlyPrices.forEach(price => price.style.display = 'inline');
        yearlyPrices.forEach(price => price.style.display = 'none');
    } else {
        monthlyPrices.forEach(price => price.style.display = 'none');
        yearlyPrices.forEach(price => price.style.display = 'inline');
    }
    
    pricingPeriod = period;
    
    // Анимация карточек
    animatePricingCards();
}

function animatePricingCards() {
    const cards = document.querySelectorAll('.pricing-card');
    
    cards.forEach(card => {
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
            card.style.transform = 'scale(1)';
        }, 300);
    });
}

// ========== ПОРТФОЛИО (ФИЛЬТРАЦИЯ) ==========
function initPortfolio() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    // Клик по кнопкам фильтра
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Убираем активный класс со всех кнопок
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Добавляем активный класс текущей кнопке
            this.classList.add('active');
            
            // Фильтруем работы
            const filter = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            filterPortfolio(filter);
        });
    });
}

function filterPortfolio(category) {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    portfolioItems.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 100);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

function viewProject(id) {
    openModal('project', { projectId: id });
}

// ========== КОНТАКТНАЯ ФОРМА ==========
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitForm(e);
        });
    }
}

function submitForm(e) {
    e.preventDefault();
    
    // Получаем данные формы
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value
    };
    
    // Валидация
    if (!validateForm(formData)) {
        return;
    }
    
    // Показываем индикатор загрузки
    const submitBtn = document.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
    submitBtn.disabled = true;
    
    // Симуляция отправки на сервер
    setTimeout(() => {
        // В реальном приложении здесь был бы fetch или XMLHttpRequest
        
        // Показываем сообщение об успехе
        showNotification('Заявка успешно отправлена! Мы свяжемся с вами в течение 24 часов.', 'success');
        
        // Сбрасываем форму
        document.getElementById('contactForm').reset();
        
        // Восстанавливаем кнопку
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Закрываем модальное окно, если оно открыто
        closeModal();
    }, 2000);
}

function validateForm(data) {
    // Проверка email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('Пожалуйста, введите корректный email', 'error');
        return false;
    }
    
    // Проверка телефона
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]+$/;
    if (!phoneRegex.test(data.phone)) {
        showNotification('Пожалуйста, введите корректный номер телефона', 'error');
        return false;
    }
    
    return true;
}

// ========== МОДАЛЬНЫЕ ОКНА ==========
function openModal(type, data = {}) {
    const modal = document.querySelector('.modal');
    const modalContent = document.querySelector('.modal-content');
    
    // Очищаем содержимое
    modalContent.innerHTML = '';
    
    // Создаем содержимое в зависимости от типа
    let content = '';
    
    switch (type) {
        case 'subscribe':
            content = createSubscribeModal();
            break;
        case 'login':
            content = createLoginModal();
            break;
        case 'demo':
            content = createDemoModal();
            break;
        case 'team':
            content = createTeamModal();
            break;
        case 'project':
            content = createProjectModal(data.projectId);
            break;
        case 'portfolio':
            content = createPortfolioModal();
            break;
        default:
            content = '<h2>Модальное окно</h2><p>Контент модального окна</p>';
    }
    
    // Добавляем кнопку закрытия
    content += '<button class="close-modal" onclick="closeModal()">&times;</button>';
    
    // Вставляем содержимое
    modalContent.innerHTML = content;
    
    // Показываем модальное окно
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.querySelector('.modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Создание модального окна подписки
function createSubscribeModal() {
    return `
        <div class="modal-subscribe">
            <h2><i class="fas fa-crown"></i> Выберите подписку</h2>
            <p class="modal-subtitle">Начните получать премиум дизайн уже сегодня</p>
            
            <div class="modal-plans">
                <div class="modal-plan" onclick="selectPlan('start')">
                    <h3>СТАРТ</h3>
                    <div class="modal-price">89,000 ₸/мес</div>
                    <ul>
                        <li><i class="fas fa-check"></i> 15 задач в месяц</li>
                        <li><i class="fas fa-check"></i> 1 активный проект</li>
                        <li><i class="fas fa-check"></i> Дизайн соцсетей</li>
                    </ul>
                    <button class="btn-modal" onclick="selectPlan('start')">Выбрать</button>
                </div>
                
                <div class="modal-plan popular" onclick="selectPlan('business')">
                    <div class="modal-badge">ПОПУЛЯРНЫЙ</div>
                    <h3>БИЗНЕС</h3>
                    <div class="modal-price">159,000 ₸/мес</div>
                    <ul>
                        <li><i class="fas fa-check"></i> 40 задач в месяц</li>
                        <li><i class="fas fa-check"></i> 3 активных проекта</li>
                        <li><i class="fas fa-check"></i> Веб-дизайн</li>
                    </ul>
                    <button class="btn-modal popular" onclick="selectPlan('business')">Выбрать</button>
                </div>
                
                <div class="modal-plan premium" onclick="selectPlan('premium')">
                    <h3>ПРЕМИУМ</h3>
                    <div class="modal-price">299,000 ₸/мес</div>
                    <ul>
                        <li><i class="fas fa-check"></i> Безлимитные задачи</li>
                        <li><i class="fas fa-check"></i> 10 активных проектов</li>
                        <li><i class="fas fa-check"></i> Приоритетный доступ</li>
                    </ul>
                    <button class="btn-modal premium" onclick="selectPlan('premium')">Выбрать</button>
                </div>
            </div>
            
            <div class="modal-note">
                <i class="fas fa-info-circle"></i>
                <p>Все планы включают безлимитные правки и поддержку 24/7</p>
            </div>
        </div>
    `;
}

// Создание модального окна проекта
function createProjectModal(projectId) {
    const projects = {
        1: {
            title: 'TechBrand Corp - Полный ребрендинг',
            description: 'Комплексный ребрендинг технологической компании с созданием новой идентичности бренда.',
            services: ['Брендинг', 'Логотип', 'Фирменный стиль'],
            duration: '3 месяца',
            results: 'Увеличение узнаваемости бренда на 300%'
        },
        2: {
            title: 'E-Shop Pro - Дизайн интернет-магазина',
            description: 'Создание современного интернет-магазина с акцентом на пользовательский опыт и конверсию.',
            services: ['Веб-дизайн', 'UI/UX', 'Разработка'],
            duration: '2 месяца',
            results: 'Рост конверсии на 45%'
        },
        3: {
            title: 'Fitness App - Мобильное приложение',
            description: 'Дизайн фитнес-приложения с персонализированными тренировками и трекингом прогресса.',
            services: ['UI/UX', 'Мобильный дизайн', 'Прототипирование'],
            duration: '4 месяца',
            results: '500K+ скачиваний в первый месяц'
        },
        4: {
            title: 'Animation Studio - Анимированный брендинг',
            description: 'Создание анимированной идентичности для студии моушн-дизайна.',
            services: ['Моушн дизайн', 'Брендинг', '3D графика'],
            duration: '1 месяц',
            results: 'Победитель Design Awards 2023'
        }
    };
    
    const project = projects[projectId] || projects[1];
    
    return `
        <div class="modal-project">
            <h2>${project.title}</h2>
            
            <div class="project-gallery">
                <div class="project-image"></div>
            </div>
            
            <div class="project-details">
                <h3><i class="fas fa-info-circle"></i> О проекте</h3>
                <p>${project.description}</p>
                
                <div class="project-info-grid">
                    <div class="info-item">
                        <h4><i class="fas fa-tasks"></i> Услуги</h4>
                        <p>${project.services.join(', ')}</p>
                    </div>
                    <div class="info-item">
                        <h4><i class="fas fa-clock"></i> Срок</h4>
                        <p>${project.duration}</p>
                    </div>
                    <div class="info-item">
                        <h4><i class="fas fa-chart-line"></i> Результат</h4>
                        <p>${project.results}</p>
                    </div>
                </div>
                
                <button class="btn-modal" onclick="openModal('subscribe')">
                    <i class="fas fa-crown"></i> Заказать такой же проект
                </button>
            </div>
        </div>
    `;
}

// ========== ВЫБОР УСЛУГИ ==========
function selectService(service) {
    activeService = service;
    
    // Подсветка выбранной услуги
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.classList.remove('selected');
        if (card.getAttribute('data-service') === service) {
            card.classList.add('selected');
        }
    });
    
    // Прокрутка к контактной форме
    scrollToSection('contact');
    
    // Автозаполнение выбора услуги в форме
    const serviceSelect = document.getElementById('service');
    if (serviceSelect) {
        serviceSelect.value = service;
    }
    
    // Показываем уведомление
    showNotification(`Вы выбрали услугу: ${getServiceName(service)}`, 'info');
}

function getServiceName(service) {
    const names = {
        'branding': 'Брендинг',
        'web': 'Веб-дизайн',
        'uiux': 'UI/UX дизайн',
        'motion': 'Моушн дизайн'
    };
    return names[service] || service;
}

// ========== ВЫБОР ПЛАНА ==========
function selectPlan(plan) {
    selectedPlan = plan;
    
    // Анимация выбора
    const planCards = document.querySelectorAll('.pricing-card, .modal-plan');
    planCards.forEach(card => {
        card.classList.remove('selected');
    });
    
    // Показываем форму оформления
    openModal('subscribe');
    
    // Через 500ms показываем форму оформления
    setTimeout(() => {
        showCheckoutForm(plan);
    }, 500);
}

function showCheckoutForm(plan) {
    const modalContent = document.querySelector('.modal-content');
    
    const plans = {
        'start': {
            name: 'СТАРТ',
            price: pricingPeriod === 'monthly' ? '89,000 ₸/мес' : '854,400 ₸/год',
            features: ['15 задач в месяц', '1 активный проект', 'Дизайн соцсетей', 'До 3 правок']
        },
        'business': {
            name: 'БИЗНЕС',
            price: pricingPeriod === 'monthly' ? '159,000 ₸/мес' : '1,526,400 ₸/год',
            features: ['40 задач в месяц', '3 активных проекта', 'Веб-дизайн и UI/UX', 'Безлимитные правки']
        },
        'premium': {
            name: 'ПРЕМИУМ',
            price: pricingPeriod === 'monthly' ? '299,000 ₸/мес' : '2,870,400 ₸/год',
            features: ['Безлимитные задачи', '10 активных проектов', 'Приоритетный доступ', 'Комплексный брендинг']
        }
    };
    
    const selected = plans[plan];
    
    modalContent.innerHTML = `
        <div class="modal-checkout">
            <button class="close-modal" onclick="closeModal()">&times;</button>
            
            <h2><i class="fas fa-shopping-cart"></i> Оформление подписки</h2>
            
            <div class="selected-plan">
                <h3>${selected.name}</h3>
                <div class="selected-price">${selected.price}</div>
                <ul>
                    ${selected.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                </ul>
            </div>
            
            <form id="checkoutForm" onsubmit="processCheckout(event)">
                <div class="form-group">
                    <input type="text" placeholder="Имя и фамилия" required>
                    <i class="fas fa-user"></i>
                </div>
                
                <div class="form-group">
                    <input type="email" placeholder="Email" required>
                    <i class="fas fa-envelope"></i>
                </div>
                
                <div class="form-group">
                    <input type="tel" placeholder="Телефон" required>
                    <i class="fas fa-phone"></i>
                </div>
                
                <div class="form-group">
                    <input type="text" placeholder="Название компании" required>
                    <i class="fas fa-building"></i>
                </div>
                
                <div class="form-group">
                    <select required>
                        <option value="">Способ оплаты</option>
                        <option value="card">Банковская карта</option>
                        <option value="invoice">Счет на оплату</option>
                        <option value="transfer">Банковский перевод</option>
                    </select>
                    <i class="fas fa-credit-card"></i>
                </div>
                
                <input type="hidden" name="plan" value="${plan}">
                <input type="hidden" name="period" value="${pricingPeriod}">
                
                <button type="submit" class="btn-modal">
                    <i class="fas fa-lock"></i> Оформить подписку
                </button>
            </form>
            
            <div class="security-note">
                <i class="fas fa-shield-alt"></i>
                <p>Ваши данные защищены и не будут переданы третьим лицам</p>
            </div>
        </div>
    `;
}

function processCheckout(e) {
    e.preventDefault();
    
    // Симуляция обработки платежа
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Обработка...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // В реальном приложении здесь была бы интеграция с платежной системой
        
        // Показываем успешное сообщение
        showSuccessModal();
        
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 3000);
}

function showSuccessModal() {
    const modalContent = document.querySelector('.modal-content');
    
    modalContent.innerHTML = `
        <div class="modal-success">
            <button class="close-modal" onclick="closeModal()">&times;</button>
            
            <div class="success-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            
            <h2>Подписка оформлена!</h2>
            
            <p class="success-message">
                Спасибо за выбор DesignElite! Ваша подписка успешно активирована.
                <br><br>
                <strong>Что дальше?</strong>
            </p>
            
            <div class="next-steps">
                <div class="step">
                    <i class="fas fa-envelope"></i>
                    <h4>Письмо с подтверждением</h4>
                    <p>Мы отправили детали подписки на вашу почту</p>
                </div>
                
                <div class="step">
                    <i class="fas fa-user-tie"></i>
                    <h4>Ваш персональный менеджер</h4>
                    <p>Свяжется с вами в течение 2 часов</p>
                </div>
                
                <div class="step">
                    <i class="fas fa-rocket"></i>
                    <h4>Начало работы</h4>
                    <p>Можете отправлять первую задачу прямо сейчас</p>
                </div>
            </div>
            
            <button class="btn-modal" onclick="closeModal()">
                <i class="fas fa-check"></i> Отлично!
            </button>
        </div>
    `;
}

// ========== УВЕДОМЛЕНИЯ ==========
function showNotification(message, type = 'info') {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Добавляем стили
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 20px 25px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        min-width: 300px;
        max-width: 400px;
        transform: translateX(150%);
        transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    `;
    
    document.body.appendChild(notification);
    
    // Анимация появления
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Автоматическое скрытие
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 400);
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'info': 'info-circle',
        'warning': 'exclamation-triangle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        'success': 'var(--neon)',
        'error': 'var(--pink)',
        'info': 'var(--blue)',
        'warning': 'var(--orange)'
    };
    return colors[type] || 'var(--blue)';
}

// ========== ПЛАВНАЯ ПРОКРУТКА ==========
function initSmoothScroll() {
    // Обработка всех ссылок с якорями
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        window.scrollTo({
            top: section.offsetTop - 100,
            behavior: 'smooth'
        });
    }
}

// ========== АНИМАЦИИ ПРИ СКРОЛЛЕ ==========
function initAnimations() {
    // Наблюдатель за элементами
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1 });
    
    // Наблюдаем за всеми элементами с анимацией
    document.querySelectorAll('.service-card, .pricing-card, .portfolio-item, .about-card').forEach(el => {
        observer.observe(el);
    });
}

// ========== ЧАСТИЦЫ НА ФОНЕ ==========
function initParticles() {
    const canvas = document.createElement('canvas');
    canvas.className = 'particles-canvas';
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: -1;
        pointer-events: none;
    `;
    
    document.querySelector('.particles').appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 100;
    
    // Создаем частицы
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speedX: Math.random() * 1 - 0.5,
            speedY: Math.random() * 1 - 0.5,
            color: Math.random() > 0.5 ? 'rgba(0, 255, 157, 0.5)' : 'rgba(157, 78, 221, 0.5)'
        });
    }
    
    // Анимация частиц
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Возвращаем частицу на экран
            if (particle.x < 0) particle.x = canvas.width;
            if (particle.x > canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = canvas.height;
            if (particle.y > canvas.height) particle.y = 0;
            
            // Рисуем частицу
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();
            
            // Соединяем близкие частицы
            particles.forEach(otherParticle => {
                const dx = particle.x - otherParticle.x;
                const dy = particle.y - otherParticle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0, 255, 157, ${0.1 * (1 - distance / 100)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(otherParticle.x, otherParticle.y);
                    ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
    
    // Изменение размера канваса при изменении окна
    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ========== ПРОВЕРКА ПОДДЕРЖКИ БРАУЗЕРОМ ==========
function checkBrowserSupport() {
    // Проверяем поддержку Intersection Observer
    if (!('IntersectionObserver' in window)) {
        console.warn('Intersection Observer не поддерживается в вашем браузере');
    }
    
    // Проверяем поддержку CSS Custom Properties
    const supportsCustomProperties = CSS.supports('color', 'var(--test)');
    if (!supportsCustomProperties) {
        console.warn('CSS Custom Properties не поддерживаются в вашем браузере');
    }
}

// ========== КЕШИРОВАНИЕ ДАННЫХ ==========
const cache = new Map();

async function fetchWithCache(url) {
    if (cache.has(url)) {
        return cache.get(url);
    }
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        cache.set(url, data);
        return data;
    } catch (error) {
        console.error('Ошибка при загрузке данных:', error);
        return null;
    }
}

// ========== ТЕМНАЯ/СВЕТЛАЯ ТЕМА ==========
function toggleTheme() {
    const body = document.body;
    const isDark = body.classList.contains('dark-theme');
    
    if (isDark) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
    }
}

// Проверяем сохраненную тему
function checkTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.classList.add(savedTheme + '-theme');
}

// ========== ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ ==========
window.addEventListener('load', function() {
    // Проверяем тему
    checkTheme();
    
    // Запускаем все инициализации
    setTimeout(() => {
        // Показываем анимацию загрузки контента
        document.body.style.opacity = '1';
    }, 500);
    
    // Добавляем эффект параллакса
    initParallax();
});

// ========== ПАРАЛЛАКС ЭФФЕКТ ==========
function initParallax() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        parallaxElements.forEach(el => {
            const speed = el.getAttribute('data-parallax-speed') || 0.5;
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// ========== ФУНКЦИЯ ДЛЯ МОБИЛЬНОЙ НАВИГАЦИИ ==========
function toggleMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Блокируем скролл страницы при открытом меню
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

// ========== ЭКСПОРТ ФУНКЦИЙ ДЛЯ ГЛОБАЛЬНОГО ИСПОЛЬЗОВАНИЯ ==========
window.openModal = openModal;
window.closeModal = closeModal;
window.scrollToSection = scrollToSection;
window.selectService = selectService;
window.selectPlan = selectPlan;
window.filterPortfolio = filterPortfolio;
window.viewProject = viewProject;
window.nextTestimonial = nextTestimonial;
window.prevTestimonial = prevTestimonial;
window.goToTestimonial = goToTestimonial;
window.switchPricing = switchPricing;
window.submitForm = submitForm;
window.toggleMobileMenu = toggleMobileMenu;
window.toggleTheme = toggleTheme;