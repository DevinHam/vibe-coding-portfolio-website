// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const languageToggle = document.getElementById('languageToggle');
const contactForm = document.getElementById('contactForm');
const navLinks = document.querySelectorAll('.nav-link');

// Theme Management
// class ThemeManager {
//     constructor() {
//         this.currentTheme = localStorage.getItem('theme') || 'light';
//         this.init();
//     }

//     init() {
//         this.applyTheme(this.currentTheme);
//         this.setupEventListeners();
//     }

//     setupEventListeners() {
//         themeToggle.addEventListener('click', () => this.toggleTheme());
//     }

//     toggleTheme() {
//         this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
//         this.applyTheme(this.currentTheme);
//         localStorage.setItem('theme', this.currentTheme);
//     }

//     applyTheme(theme) {
//         document.documentElement.setAttribute('data-theme', theme);
//         const icon = themeToggle.querySelector('i');
//         icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
//     }
// }

// Language Management
class LanguageManager {
    constructor() {
        this.currentLanguage = localStorage.getItem('language') || 'en';
        this.translations = {
            en: {
                nav: {
                    portfolio: 'Portfolio',
                    blog: 'Blog'
                },
                hero: {
                    greeting: 'Ciao',
                    description: 'Passionate about the theme park industry with experience in video games and streaming. I love creating immersive digital experiences that bring joy to people\'s lives.'
                },
                sections: {
                    skills: 'Essential Skills',
                    portfolio: 'Portfolio Highlights',
                    experience: 'Work Experience',
                    education: 'Education',
                    contact: 'Let\'s Connect'
                },
                skills: {
                    programming: 'Programming Languages',
                    frontend: 'Frontend',
                    backend: 'Backend',
                    database: 'Database',
                    tools: 'Tools',
                    languages: 'Languages'
                },
                portfolio: {
                    showMore: 'Show More'
                },
                contact: {
                    name: 'Name',
                    email: 'Email',
                    message: 'Message',
                    send: 'Send'
                },
                footer: {
                    copyright: '© Florian Giacinti. All rights reserved'
                }
            },
            ko: {
                nav: {
                    portfolio: '포트폴리오',
                    blog: '블로그'
                },
                hero: {
                    greeting: 'I’m a developer driven by a love for pets, culture, and heavy equipment—creating thoughtful, user-centered software that connects logic with empathy.',
                    
                },
                sections: {
                    skills: '핵심 기술',
                    portfolio: '포트폴리오 하이라이트',
                    experience: '경력',
                    education: '학력',
                    contact: '연락하기'
                },
                skills: {
                    programming: '프로그래밍 언어',
                    frontend: '프론트엔드',
                    backend: '백엔드',
                    database: '데이터베이스',
                    tools: '도구',
                    languages: '언어'
                },
                portfolio: {
                    showMore: '더 보기'
                },
                contact: {
                    name: '이름',
                    email: '이메일',
                    message: '메시지',
                    send: '보내기'
                },
                footer: {
                    copyright: '© Florian Giacinti. 모든 권리 보유'
                }
            }
        };
        this.init();
    }

    init() {
        this.applyLanguage(this.currentLanguage);
        this.setupEventListeners();
    }

    setupEventListeners() {
        languageToggle.addEventListener('click', () => this.toggleLanguage());
    }

    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'en' ? 'ko' : 'en';
        this.applyLanguage(this.currentLanguage);
        localStorage.setItem('language', this.currentLanguage);
    }

    applyLanguage(language) {
        const t = this.translations[language];
        
        // Update navigation
        document.querySelector('a[href="#portfolio"]').textContent = t.nav.portfolio;
        document.querySelector('a[href="#blog"]').textContent = t.nav.blog;
        
        // Update hero section
        document.querySelector('.hero-greeting').textContent = t.hero.greeting;
        document.querySelector('.hero-description').textContent = t.hero.description;
        
        // Update section titles
        document.querySelector('#skills .section-title').textContent = t.sections.skills;
        document.querySelector('#portfolio .section-title').textContent = t.sections.portfolio;
        document.querySelector('#experience .section-title').textContent = t.sections.experience;
        document.querySelector('#education .section-title').textContent = t.sections.education;
        document.querySelector('#contact .section-title').textContent = t.sections.contact;
        
        // Update skill categories
        const skillCards = document.querySelectorAll('.skill-card');
        const skillTitles = [
            t.skills.programming,
            t.skills.frontend,
            t.skills.backend,
            t.skills.database,
            t.skills.tools,
            t.skills.languages
        ];
        skillCards.forEach((card, index) => {
            if (skillTitles[index]) {
                card.querySelector('h3').textContent = skillTitles[index];
            }
        });
        
        // Update portfolio
        document.querySelector('.btn-show-more').innerHTML = `${t.portfolio.showMore} <i class="fas fa-arrow-down"></i>`;
        
        // Update contact form
        document.querySelector('input[name="name"]').placeholder = t.contact.name;
        document.querySelector('input[name="email"]').placeholder = t.contact.email;
        document.querySelector('textarea[name="message"]').placeholder = t.contact.message;
        document.querySelector('.btn-send').innerHTML = `<i class="fas fa-paper-plane"></i> ${t.contact.send}`;
        
        // Update footer
        document.querySelector('.footer-copyright').textContent = t.footer.copyright;
    }
}

// Smooth Scrolling
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                if (targetId.startsWith('#')) {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        const headerHeight = document.querySelector('.header').offsetHeight;
                        const targetPosition = targetElement.offsetTop - headerHeight - 20;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }
}

// Form Handler
class FormHandler {
    constructor() {
        this.init();
    }

    init() {
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message')
        };

        // Show loading state
        const submitBtn = contactForm.querySelector('.btn-send');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            this.showSuccessMessage();
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }

    showSuccessMessage() {
        const message = document.createElement('div');
        message.className = 'success-message';
        message.innerHTML = `
            <div style="
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: var(--bg-card);
                color: var(--text-primary);
                padding: 2rem;
                border-radius: var(--border-radius-lg);
                box-shadow: var(--shadow-large);
                border: 1px solid var(--border-color);
                z-index: 10000;
                text-align: center;
                max-width: 400px;
                width: 90%;
            ">
                <i class="fas fa-check-circle" style="color: #10b981; font-size: 2rem; margin-bottom: 1rem;"></i>
                <h3 style="margin-bottom: 0.5rem;">Message Sent!</h3>
                <p style="color: var(--text-secondary);">Thank you for your message. I'll get back to you soon!</p>
                <button onclick="this.parentElement.parentElement.remove()" style="
                    background: var(--primary-color);
                    color: white;
                    border: none;
                    padding: 0.5rem 1rem;
                    border-radius: 8px;
                    cursor: pointer;
                    margin-top: 1rem;
                ">Close</button>
            </div>
        `;
        document.body.appendChild(message);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (message.parentElement) {
                message.remove();
            }
        }, 5000);
    }
}

// Animation Observer
class AnimationObserver {
    constructor() {
        this.init();
    }

    init() {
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

        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.skill-card, .portfolio-card, .experience-card, .education-card');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            observer.observe(el);
        });
    }
}

// Mobile Navigation
class MobileNavigation {
    constructor() {
        this.init();
    }

    init() {
        this.createMobileMenu();
        this.setupEventListeners();
    }

    createMobileMenu() {
        const nav = document.querySelector('.nav');
        const mobileMenuBtn = document.createElement('button');
        mobileMenuBtn.className = 'mobile-menu-btn';
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        mobileMenuBtn.style.cssText = `
            display: none;
            background: none;
            border: 1px solid var(--border-color);
            border-radius: 8px;
            padding: 8px 12px;
            cursor: pointer;
            color: var(--text-primary);
            transition: var(--transition);
        `;

        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        mobileMenu.style.cssText = `
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--bg-card);
            border: 1px solid var(--border-color);
            border-top: none;
            padding: 1rem;
            box-shadow: var(--shadow-medium);
        `;

        mobileMenu.innerHTML = `
            <a href="#portfolio" class="mobile-nav-link">Portfolio</a>
            <a href="#blog" class="mobile-nav-link">Blog</a>
        `;

        nav.appendChild(mobileMenuBtn);
        nav.appendChild(mobileMenu);

        this.mobileMenuBtn = mobileMenuBtn;
        this.mobileMenu = mobileMenu;
    }

    setupEventListeners() {
        this.mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());
        
        // Close mobile menu when clicking on links
        this.mobileMenu.addEventListener('click', (e) => {
            if (e.target.classList.contains('mobile-nav-link')) {
                this.closeMobileMenu();
            }
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.mobileMenuBtn.contains(e.target) && !this.mobileMenu.contains(e.target)) {
                this.closeMobileMenu();
            }
        });

        // Update mobile menu links when language changes
        const languageManager = new LanguageManager();
        const originalApplyLanguage = languageManager.applyLanguage.bind(languageManager);
        languageManager.applyLanguage = (language) => {
            originalApplyLanguage(language);
            this.updateMobileMenuLinks(language);
        };
    }

    toggleMobileMenu() {
        const isOpen = this.mobileMenu.style.display === 'block';
        this.mobileMenu.style.display = isOpen ? 'none' : 'block';
        this.mobileMenuBtn.innerHTML = isOpen ? '<i class="fas fa-bars"></i>' : '<i class="fas fa-times"></i>';
    }

    closeMobileMenu() {
        this.mobileMenu.style.display = 'none';
        this.mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }

    updateMobileMenuLinks(language) {
        const translations = {
            en: { portfolio: 'Portfolio', blog: 'Blog' },
            ko: { portfolio: '포트폴리오', blog: '블로그' }
        };
        
        const t = translations[language];
        const links = this.mobileMenu.querySelectorAll('.mobile-nav-link');
        links[0].textContent = t.portfolio;
        links[1].textContent = t.blog;
    }
}

// Scroll to Top Button
class ScrollToTop {
    constructor() {
        this.init();
    }

    init() {
        this.createButton();
        this.setupEventListeners();
    }

    createButton() {
        const button = document.createElement('button');
        button.className = 'scroll-to-top';
        button.innerHTML = '<i class="fas fa-arrow-up"></i>';
        button.style.cssText = `
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            width: 50px;
            height: 50px;
            background: var(--gradient-card);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: var(--transition);
            z-index: 1000;
            box-shadow: var(--shadow-medium);
        `;

        document.body.appendChild(button);
        this.button = button;
    }

    setupEventListeners() {
        this.button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                this.button.style.opacity = '1';
                this.button.style.visibility = 'visible';
            } else {
                this.button.style.opacity = '0';
                this.button.style.visibility = 'hidden';
            }
        });
    }
}


// Initialize all features when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
    new LanguageManager();
    new SmoothScroll();
    new FormHandler();
    new AnimationObserver();
    new MobileNavigation();
    new ScrollToTop();
});

// Add CSS for mobile menu
const mobileMenuCSS = `
    @media (max-width: 768px) {
        .mobile-menu-btn {
            display: block !important;
        }
        
        .nav-links {
            display: none !important;
        }
        
        .mobile-menu {
            display: none;
        }
        
        .mobile-nav-link {
            display: block;
            padding: 0.75rem 0;
            color: var(--text-primary);
            text-decoration: none;
            border-bottom: 1px solid var(--border-color);
            transition: var(--transition);
        }
        
        .mobile-nav-link:hover {
            color: var(--primary-color);
        }
        
        .mobile-nav-link:last-child {
            border-bottom: none;
        }
    }
`;

// Inject mobile menu CSS
const style = document.createElement('style');
style.textContent = mobileMenuCSS;
document.head.appendChild(style);
