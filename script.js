// ============ PRODUCTS DATA ============
const products = [
    {
        id: 1,
        name: "ProCool Elite 30L",
        description: "Ultra-premium 30-liter electric cooler with dual temperature zones. Perfect for long trips and outdoor adventures. Features smart temperature control and USB charging.",
        price: "$349.99"
    },
    {
        id: 2,
        name: "CoolBox Compact 20L",
        description: "Compact and portable 20-liter cooler ideal for daily use. Energy-efficient with whisper-quiet operation. Perfect for cars, boats, and camping.",
        price: "$199.99"
    },
    {
        id: 3,
        name: "FrostMax Professional 40L",
        description: "Heavy-duty 40-liter cooler designed for commercial use. Industrial-grade insulation keeps food fresh for days. Ideal for restaurants and food businesses.",
        price: "$499.99"
    },
    {
        id: 4,
        name: "ChillPro Portable 25L",
        description: "Best-selling portable cooler with smart temperature display. Perfect for family gatherings and weekend trips. Eco-friendly design with minimal power consumption.",
        price: "$279.99"
    },
    {
        id: 5,
        name: "IceKeeper Standard 15L",
        description: "Budget-friendly entry-level cooler. Great for personal use and small gatherings. Reliable cooling with easy-to-use controls and minimal maintenance.",
        price: "$129.99"
    },
    {
        id: 6,
        name: "VortexCool Premium 35L",
        description: "Premium hybrid cooler with heating and cooling capabilities. Perfect for all seasons and all occasions. Advanced temperature regulation system for precision cooling.",
        price: "$429.99"
    }
];

// ============ LOAD PRODUCTS ============
function loadProducts() {
    const container = document.getElementById('productsContainer');
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <i class="fas fa-cube"></i>
            </div>
            <div class="product-content">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">${product.price}</div>
                <a href="https://t.me/farisrayanfa00?text=Hi%20I'm%20interested%20in%20${encodeURIComponent(product.name)}" target="_blank" class="product-btn">
                    <i class="fab fa-telegram"></i> Order Now
                </a>
            </div>
        `;
        container.appendChild(productCard);
    });

    // Add reveal animation to products
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.style.animation = `slideInLeft ${0.5 + index * 0.1}s ease forwards`;
        card.style.opacity = '0';
    });
}

// ============ HAMBURGER MENU ============
function initHamburger() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;
    
    if (!hamburger) return;
    
    // Toggle menu on hamburger click
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Add keyboard support (Escape key closes menu)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ============ SMOOTH SCROLL & ACTIVE LINK ============
function initScrollListener() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// ============ SCROLL ANIMATIONS ============
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .product-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.5s ease';
        observer.observe(el);
    });
}

// ============ RIPPLE EFFECT ON BUTTONS ============
function initRippleEffect() {
    const buttons = document.querySelectorAll('.btn, .product-btn, .feature-telegram');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.className = 'ripple';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// ============ COUNTER ANIMATION ============
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        let count = 0;
        const increment = target / 30;
        
        const updateCount = () => {
            count += increment;
            if (count < target) {
                counter.innerText = Math.ceil(count);
                setTimeout(updateCount, 50);
            } else {
                counter.innerText = target;
            }
        };
        
        updateCount();
    });
}

// ============ TELEGRAM NOTIFICATION ============
function initTelegramNotifications() {
    const telegramLinks = document.querySelectorAll('a[href*="t.me"]');
    
    telegramLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            if (this.classList.contains('product-btn') || this.classList.contains('feature-telegram')) {
                this.style.transform = 'scale(1.05)';
            }
        });
        
        link.addEventListener('mouseleave', function() {
            if (this.classList.contains('product-btn') || this.classList.contains('feature-telegram')) {
                this.style.transform = 'scale(1)';
            }
        });
    });
}

// ============ SCROLL TO TOP BUTTON ============
function initScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #00d4ff 0%, #0099cc 100%);
        border: none;
        border-radius: 50%;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        display: none;
        z-index: 98;
        box-shadow: 0 4px 20px rgba(0, 212, 255, 0.4);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'flex';
            scrollBtn.style.alignItems = 'center';
            scrollBtn.style.justifyContent = 'center';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.transform = 'scale(1.1)';
        scrollBtn.style.boxShadow = '0 8px 30px rgba(0, 212, 255, 0.6)';
    });
    
    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.transform = 'scale(1)';
        scrollBtn.style.boxShadow = '0 4px 20px rgba(0, 212, 255, 0.4)';
    });
}

// ============ ADD MOBILE MENU STYLES ============
function initMobileMenuStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .nav-menu {
                position: absolute;
                top: 70px;
                left: 0;
                right: 0;
                background: rgba(10, 22, 40, 0.98);
                backdrop-filter: blur(10px);
                flex-direction: column;
                gap: 0;
                max-height: 0;
                overflow: hidden;
                transition: max-height 0.3s ease;
            }

            .nav-menu.active {
                max-height: 400px;
            }

            .nav-menu.active li {
                padding: 1rem 0;
                text-align: center;
                border-bottom: 1px solid rgba(0, 212, 255, 0.1);
            }

            .nav-menu li:last-child {
                border-bottom: none;
            }
        }
    `;
    document.head.appendChild(style);
}

// ============ PERFORMANCE OPTIMIZATION ============
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// ============ PARALLAX EFFECT ============
function initParallax() {
    const hero = document.querySelector('.hero');
    
    if (hero) {
        window.addEventListener('scroll', debounce(() => {
            const scrollPosition = window.pageYOffset;
            if (scrollPosition < window.innerHeight) {
                hero.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
            }
        }, 10));
    }
}

// ============ DARK MODE TOGGLE (OPTIONAL) ============
function initDarkMode() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    if (prefersDark.matches) {
        document.body.style.backgroundColor = '#0a1628';
    }
}

// ============ INITIALIZE ALL FUNCTIONS ============
document.addEventListener('DOMContentLoaded', () => {
    console.log('%c#1 Electric Coolers Website Loaded!', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
    
    loadProducts();
    initHamburger();
    initScrollListener();
    initScrollAnimations();
    initRippleEffect();
    initTelegramNotifications();
    initScrollToTop();
    initMobileMenuStyles();
    initParallax();
    initDarkMode();
    
    // Add loading animation
    document.body.style.animation = 'fadeIn 0.5s ease';
});

// ============ FADE IN ANIMATION ============
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        pointer-events: none;
        animation: rippleAnimation 0.6s ease-out;
    }
    
    @keyframes rippleAnimation {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============ SERVICE WORKER FOR OFFLINE SUPPORT ============
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        console.log('Service Worker ready for offline support');
    });
}