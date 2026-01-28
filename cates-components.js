/*!
 * Cates Auction & Realty - Complete Component Library
 * Version: 2.0.0 (Merged with existing components)
 * Dependencies: jQuery, Bootstrap 4.0, AOS, Swiper, GLightbox, Vanilla Tilt, CountUp
 * Compatible with: BoldTrail Platform
 */

(function($) {
    'use strict';

    // ============================================
    // NAMESPACE & CONFIGURATION
    // ============================================
    
    window.CatesComponents = {
        version: '2.0.0',
        debug: true, // Set to false in production
        
        config: {
            // Brand Colors
            colors: {
                primary: '#173C4D',    // Navy
                secondary: '#EDC767',  // Gold
                tertiary: '#93A8AC',   // Pewter Blue
                light: '#F8F9FA',
                dark: '#212529'
            },
            
            // Animation Timings
            animations: {
                fast: 300,
                normal: 500,
                slow: 800,
                verySlow: 1200
            },
            
            // Breakpoints (Bootstrap 4.0)
            breakpoints: {
                xs: 0,
                sm: 576,
                md: 768,
                lg: 992,
                xl: 1200
            }
        },

        // ============================================
        // UTILITY FUNCTIONS
        // ============================================
        
        utils: {
            // Console logging with debug flag
            log: function(message, type = 'info') {
                if (!window.CatesComponents.debug) return;
                
                const styles = {
                    info: 'background: #173C4D; color: #EDC767; padding: 4px 8px; border-radius: 3px;',
                    success: 'background: #28a745; color: white; padding: 4px 8px; border-radius: 3px;',
                    warning: 'background: #ffc107; color: #212529; padding: 4px 8px; border-radius: 3px;',
                    error: 'background: #dc3545; color: white; padding: 4px 8px; border-radius: 3px;'
                };
                
                console.log(`%c Cates: ${message}`, styles[type]);
            },
            
            // Check if element is in viewport
            isInViewport: function(element, offset = 0) {
                if (!element) return false;
                const rect = element.getBoundingClientRect();
                return (
                    rect.top >= 0 - offset &&
                    rect.left >= 0 &&
                    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + offset &&
                    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
                );
            },
            
            // Get current breakpoint
            getBreakpoint: function() {
                const width = window.innerWidth;
                const bp = window.CatesComponents.config.breakpoints;
                
                if (width >= bp.xl) return 'xl';
                if (width >= bp.lg) return 'lg';
                if (width >= bp.md) return 'md';
                if (width >= bp.sm) return 'sm';
                return 'xs';
            },
            
            // Debounce function
            debounce: function(func, wait = 250) {
                let timeout;
                return function executedFunction(...args) {
                    const later = () => {
                        clearTimeout(timeout);
                        func(...args);
                    };
                    clearTimeout(timeout);
                    timeout = setTimeout(later, wait);
                };
            },
            
            // Throttle function
            throttle: function(func, limit = 100) {
                let inThrottle;
                return function() {
                    const args = arguments;
                    const context = this;
                    if (!inThrottle) {
                        func.apply(context, args);
                        inThrottle = true;
                        setTimeout(() => inThrottle = false, limit);
                    }
                };
            },
            
            // Lazy load images
            lazyLoadImages: function() {
                const images = document.querySelectorAll('img[data-src], img[data-lazy]');
                
                if ('IntersectionObserver' in window) {
                    const imageObserver = new IntersectionObserver((entries, observer) => {
                        entries.forEach(entry => {
                            if (entry.isIntersecting) {
                                const img = entry.target;
                                const src = img.getAttribute('data-src') || img.getAttribute('data-lazy');
                                
                                if (src) {
                                    img.src = src;
                                    img.classList.add('cates-loaded');
                                    img.removeAttribute('data-src');
                                    img.removeAttribute('data-lazy');
                                    observer.unobserve(img);
                                }
                            }
                        });
                    }, {
                        rootMargin: '50px 0px',
                        threshold: 0.01
                    });
                    
                    images.forEach(img => imageObserver.observe(img));
                    if (images.length > 0) {
                        window.CatesComponents.utils.log(`Lazy loading ${images.length} images`, 'info');
                    }
                } else {
                    // Fallback for older browsers
                    images.forEach(img => {
                        const src = img.getAttribute('data-src') || img.getAttribute('data-lazy');
                        if (src) img.src = src;
                    });
                }
            },
            
            // Format number with commas
            formatNumber: function(num) {
                return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            },
            
            // Smooth scroll to element
            smoothScrollTo: function(target, offset = 80) {
                const element = typeof target === 'string' ? document.querySelector(target) : target;
                if (!element) return;
                
                const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        },

        // ============================================
        // EXISTING COMPONENTS (YOUR ORIGINAL CODE)
        // ============================================
        
        existing: {
            // Interactive Process Section
            initProcessSteps: function() {
                if ($('.cates-process-step').length > 0) {
                    $('.cates-process-step').on('click', function() {
                        var stepNum = $(this).data('step');
                        $('.cates-process-step').removeClass('active');
                        $(this).addClass('active');
                        $('.cates-process-image').removeClass('active');
                        $('.cates-process-image[data-step="' + stepNum + '"]').addClass('active');
                    });
                    window.CatesComponents.utils.log('Process steps initialized', 'success');
                }
            },
            
            // Testimonial Carousel (Original)
            initTestimonialCarousel: function() {
                if ($('.cates-testimonial-carousel').length > 0) {
                    var currentSlide = 0;
                    var totalSlides = $('.cates-testimonial').length;
                    
                    function goToSlide(index) {
                        if (index < 0) index = totalSlides - 1;
                        if (index >= totalSlides) index = 0;
                        currentSlide = index;
                        var offset = -100 * currentSlide;
                        $('.cates-testimonial-track').css('transform', 'translateX(' + offset + '%)');
                        $('.cates-testimonial-dot').removeClass('active');
                        $('.cates-testimonial-dot').eq(currentSlide).addClass('active');
                    }
                    
                    $('.cates-testimonial-next').on('click', function() {
                        goToSlide(currentSlide + 1);
                    });
                    
                    $('.cates-testimonial-prev').on('click', function() {
                        goToSlide(currentSlide - 1);
                    });
                    
                    $('.cates-testimonial-dot').on('click', function() {
                        var index = $(this).index();
                        goToSlide(index);
                    });
                    
                    // Auto-advance every 6 seconds
                    setInterval(function() {
                        goToSlide(currentSlide + 1);
                    }, 6000);
                    
                    window.CatesComponents.utils.log('Testimonial carousel initialized', 'success');
                }
            },
            
            // Accordion/FAQ
            initAccordion: function() {
                if ($('.cates-accordion-header').length > 0) {
                    $('.cates-accordion-header').on('click', function() {
                        var $item = $(this).parent('.cates-accordion-item');
                        var isActive = $item.hasClass('active');
                        $('.cates-accordion-item').removeClass('active');
                        if (!isActive) {
                            $item.addClass('active');
                        }
                    });
                    window.CatesComponents.utils.log('Accordion initialized', 'success');
                }
            },
            
            // Horizontal Process Stepper
            initHorizontalStepper: function() {
                if ($('.cates-horizontal-step').length > 0) {
                    $('.cates-horizontal-step').on('click', function() {
                        var stepNum = $(this).data('step');
                        
                        // Update active step
                        $('.cates-horizontal-step').removeClass('active');
                        $(this).addClass('active');
                        
                        // Update active content
                        $('.cates-horizontal-content').removeClass('active');
                        $('.cates-horizontal-content[data-step="' + stepNum + '"]').addClass('active');
                        
                        // Update active image
                        $('.cates-horizontal-image').removeClass('active');
                        $('.cates-horizontal-image[data-step="' + stepNum + '"]').addClass('active');
                    });
                    window.CatesComponents.utils.log('Horizontal stepper initialized', 'success');
                }
            },
            
            // Animated Stats Counter
            initStatsCounter: function() {
                if ($('.counter').length > 0) {
                    var hasAnimated = false;
                    
                    function animateCounter($element) {
                        var target = parseInt($element.data('target'));
                        var current = 0;
                        var increment = target / 50;
                        var duration = 2000;
                        var stepTime = duration / 50;
                        
                        var timer = setInterval(function() {
                            current += increment;
                            if (current >= target) {
                                current = target;
                                clearInterval(timer);
                            }
                            $element.text(Math.floor(current));
                        }, stepTime);
                    }
                    
                    function checkScroll() {
                        if (hasAnimated) return;
                        
                        if ($('.cates-stats-section').length > 0) {
                            var sectionTop = $('.cates-stats-section').offset().top;
                            var scrollTop = $(window).scrollTop();
                            var windowHeight = $(window).height();
                            
                            if (scrollTop + windowHeight > sectionTop + 100) {
                                hasAnimated = true;
                                $('.counter').each(function() {
                                    animateCounter($(this));
                                });
                            }
                        }
                    }
                    
                    $(window).on('scroll', checkScroll);
                    checkScroll();
                    window.CatesComponents.utils.log('Stats counter initialized', 'success');
                }
            },
            
            // Mobile Menu Toggle
            initMobileMenu: function() {
                if ($('.cates-mobile-menu-toggle').length > 0) {
                    $('.cates-mobile-menu-toggle').on('click', function() {
                        $('.cates-mobile-menu').toggleClass('active');
                    });
                    window.CatesComponents.utils.log('Mobile menu initialized', 'success');
                }
            }
        },

        // ============================================
        // ANIMATION CONTROLLERS (NEW)
        // ============================================
        
        animations: {
            // Initialize AOS (Animate On Scroll)
            initAOS: function() {
                if (typeof AOS !== 'undefined') {
                    AOS.init({
                        duration: 800,
                        easing: 'ease-out-cubic',
                        once: true,
                        offset: 100,
                        delay: 0
                    });
                    window.CatesComponents.utils.log('AOS initialized', 'success');
                }
            },
            
            // Reveal on scroll
            revealOnScroll: function() {
                const reveals = document.querySelectorAll('.cates-reveal');
                if (reveals.length === 0) return;
                
                const revealObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('cates-revealed');
                            revealObserver.unobserve(entry.target);
                        }
                    });
                }, {
                    threshold: 0.15,
                    rootMargin: '0px 0px -100px 0px'
                });
                
                reveals.forEach(reveal => revealObserver.observe(reveal));
                window.CatesComponents.utils.log(`${reveals.length} reveal elements initialized`, 'success');
            },
            
            // Parallax effect
            parallax: function() {
                const parallaxElements = document.querySelectorAll('.cates-parallax');
                if (parallaxElements.length === 0) return;
                
                const handleParallax = () => {
                    const scrolled = window.pageYOffset;
                    
                    parallaxElements.forEach(element => {
                        const speed = element.getAttribute('data-speed') || 0.5;
                        const yPos = -(scrolled * speed);
                        element.style.transform = `translate3d(0, ${yPos}px, 0)`;
                    });
                };
                
                window.addEventListener('scroll', window.CatesComponents.utils.throttle(handleParallax, 10));
                window.CatesComponents.utils.log(`${parallaxElements.length} parallax elements initialized`, 'success');
            }
        },

        // ============================================
        // NEW COMPONENT INITIALIZERS
        // ============================================
        
        components: {
            // Initialize Swiper Carousels (NEW - different from original testimonial carousel)
            initSwipers: function() {
                // Testimonial Swiper (new Swiper-based version)
                const testimonialSwipers = document.querySelectorAll('.cates-testimonial-swiper');
                testimonialSwipers.forEach((carousel, index) => {
                    if (typeof Swiper !== 'undefined') {
                        new Swiper(carousel, {
                            slidesPerView: 1,
                            spaceBetween: 30,
                            loop: true,
                            autoplay: {
                                delay: 5000,
                                disableOnInteraction: false
                            },
                            pagination: {
                                el: carousel.querySelector('.swiper-pagination'),
                                clickable: true
                            },
                            navigation: {
                                nextEl: carousel.querySelector('.swiper-button-next'),
                                prevEl: carousel.querySelector('.swiper-button-prev')
                            },
                            breakpoints: {
                                768: { slidesPerView: 2 },
                                1024: { slidesPerView: 3 }
                            }
                        });
                        window.CatesComponents.utils.log(`Testimonial swiper ${index + 1} initialized`, 'success');
                    }
                });
                
                // Property Showcase Carousel
                const propertyCarousels = document.querySelectorAll('.cates-property-swiper');
                propertyCarousels.forEach((carousel, index) => {
                    if (typeof Swiper !== 'undefined') {
                        new Swiper(carousel, {
                            slidesPerView: 1,
                            spaceBetween: 20,
                            loop: true,
                            autoplay: {
                                delay: 4000,
                                disableOnInteraction: false
                            },
                            pagination: {
                                el: carousel.querySelector('.swiper-pagination'),
                                clickable: true,
                                dynamicBullets: true
                            },
                            navigation: {
                                nextEl: carousel.querySelector('.swiper-button-next'),
                                prevEl: carousel.querySelector('.swiper-button-prev')
                            },
                            breakpoints: {
                                576: { slidesPerView: 2 },
                                992: { slidesPerView: 3 },
                                1200: { slidesPerView: 4 }
                            }
                        });
                        window.CatesComponents.utils.log(`Property carousel ${index + 1} initialized`, 'success');
                    }
                });
                
                // Logo/Trust Badge Slider
                const logoCarousels = document.querySelectorAll('.cates-logo-swiper');
                logoCarousels.forEach((carousel, index) => {
                    if (typeof Swiper !== 'undefined') {
                        new Swiper(carousel, {
                            slidesPerView: 2,
                            spaceBetween: 30,
                            loop: true,
                            autoplay: {
                                delay: 3000,
                                disableOnInteraction: false
                            },
                            breakpoints: {
                                576: { slidesPerView: 3 },
                                768: { slidesPerView: 4 },
                                992: { slidesPerView: 5 },
                                1200: { slidesPerView: 6 }
                            }
                        });
                        window.CatesComponents.utils.log(`Logo carousel ${index + 1} initialized`, 'success');
                    }
                });
            },
            
            // Initialize GLightbox
            initLightbox: function() {
                if (typeof GLightbox !== 'undefined') {
                    GLightbox({
                        selector: '.cates-lightbox',
                        touchNavigation: true,
                        loop: true,
                        autoplayVideos: true,
                        openEffect: 'fade',
                        closeEffect: 'fade'
                    });
                    
                    GLightbox({
                        selector: '.cates-gallery-item',
                        touchNavigation: true,
                        loop: true
                    });
                    
                    window.CatesComponents.utils.log('Lightbox initialized', 'success');
                }
            },
            
            // Initialize Vanilla Tilt
            initTilt: function() {
                const tiltElements = document.querySelectorAll('.cates-tilt');
                if (tiltElements.length === 0) return;
                
                if (typeof VanillaTilt !== 'undefined') {
                    VanillaTilt.init(tiltElements, {
                        max: 15,
                        speed: 400,
                        glare: true,
                        'max-glare': 0.3
                    });
                    window.CatesComponents.utils.log(`${tiltElements.length} tilt elements initialized`, 'success');
                }
            },
            
            // Animated Counter (NEW - CountUp.js version)
            initCounters: function() {
                const counters = document.querySelectorAll('.cates-counter');
                if (counters.length === 0) return;
                
                const counterObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                            const counter = entry.target;
                            const endValue = parseInt(counter.getAttribute('data-count'));
                            const duration = parseFloat(counter.getAttribute('data-duration')) || 2;
                            const prefix = counter.getAttribute('data-prefix') || '';
                            const suffix = counter.getAttribute('data-suffix') || '';
                            
                            if (typeof CountUp !== 'undefined') {
                                const countUp = new CountUp(counter, endValue, {
                                    duration: duration,
                                    useEasing: true,
                                    useGrouping: true,
                                    prefix: prefix,
                                    suffix: suffix
                                });
                                
                                if (!countUp.error) {
                                    countUp.start();
                                } else {
                                    console.error(countUp.error);
                                }
                            } else {
                                // Fallback animation
                                let currentValue = 0;
                                const increment = endValue / (duration * 60);
                                const timer = setInterval(() => {
                                    currentValue += increment;
                                    if (currentValue >= endValue) {
                                        counter.textContent = prefix + window.CatesComponents.utils.formatNumber(endValue) + suffix;
                                        clearInterval(timer);
                                    } else {
                                        counter.textContent = prefix + window.CatesComponents.utils.formatNumber(Math.floor(currentValue)) + suffix;
                                    }
                                }, 1000 / 60);
                            }
                            
                            counter.classList.add('counted');
                            counterObserver.unobserve(counter);
                        }
                    });
                }, {
                    threshold: 0.5
                });
                
                counters.forEach(counter => counterObserver.observe(counter));
                window.CatesComponents.utils.log(`${counters.length} counters initialized`, 'success');
            },
            
            // Tab System
            initTabs: function() {
                const tabContainers = document.querySelectorAll('.cates-tabs');
                
                tabContainers.forEach(container => {
                    const tabs = container.querySelectorAll('.cates-tab');
                    const panels = container.querySelectorAll('.cates-tab-panel');
                    
                    tabs.forEach(tab => {
                        tab.addEventListener('click', () => {
                            const targetId = tab.getAttribute('data-tab');
                            
                            tabs.forEach(t => t.classList.remove('active'));
                            panels.forEach(p => p.classList.remove('active'));
                            
                            tab.classList.add('active');
                            const targetPanel = container.querySelector(`#${targetId}`);
                            if (targetPanel) {
                                targetPanel.classList.add('active');
                            }
                        });
                    });
                });
                
                if (tabContainers.length > 0) {
                    window.CatesComponents.utils.log(`${tabContainers.length} tab systems initialized`, 'success');
                }
            },
            
            // Process Stepper (NEW - different from existing)
            initSteppers: function() {
                const steppers = document.querySelectorAll('.cates-stepper');
                
                steppers.forEach(stepper => {
                    const steps = stepper.querySelectorAll('.cates-step');
                    const panels = stepper.querySelectorAll('.cates-step-panel');
                    const processImage = document.getElementById('processImage');
                    
                    steps.forEach((step, index) => {
                        step.addEventListener('click', () => {
                            steps.forEach(s => s.classList.remove('active'));
                            panels.forEach(p => p.classList.remove('active'));
                            
                            step.classList.add('active');
                            if (panels[index]) {
                                panels[index].classList.add('active');
                            }
                            
                            if (processImage) {
                                const newImage = step.getAttribute('data-image');
                                if (newImage) {
                                    processImage.style.opacity = '0';
                                    setTimeout(() => {
                                        processImage.src = newImage;
                                        processImage.style.opacity = '1';
                                    }, 300);
                                }
                            }
                        });
                    });
                });
                
                if (steppers.length > 0) {
                    window.CatesComponents.utils.log(`${steppers.length} steppers initialized`, 'success');
                }
            },
            
            // Video Background
            initVideoBackground: function() {
                const videoHeros = document.querySelectorAll('.cates-video-hero');
                
                videoHeros.forEach(hero => {
                    const video = hero.querySelector('video');
                    if (video) {
                        video.setAttribute('playsinline', '');
                        video.setAttribute('muted', '');
                        
                        const videoObserver = new IntersectionObserver((entries) => {
                            entries.forEach(entry => {
                                if (entry.isIntersecting) {
                                    video.play().catch(e => {
                                        window.CatesComponents.utils.log('Video autoplay prevented: ' + e, 'warning');
                                    });
                                } else {
                                    video.pause();
                                }
                            });
                        });
                        
                        videoObserver.observe(hero);
                    }
                });
                
                if (videoHeros.length > 0) {
                    window.CatesComponents.utils.log(`${videoHeros.length} video backgrounds initialized`, 'success');
                }
            },
            
            // Modal System
            initModals: function() {
                const modalTriggers = document.querySelectorAll('[data-modal-target]');
                const modalClosers = document.querySelectorAll('.cates-modal-close, .cates-modal-backdrop');
                
                modalTriggers.forEach(trigger => {
                    trigger.addEventListener('click', (e) => {
                        e.preventDefault();
                        const targetId = trigger.getAttribute('data-modal-target');
                        const modal = document.getElementById(targetId);
                        
                        if (modal) {
                            modal.classList.add('active');
                            document.body.style.overflow = 'hidden';
                        }
                    });
                });
                
                modalClosers.forEach(closer => {
                    closer.addEventListener('click', () => {
                        const modal = closer.closest('.cates-modal');
                        if (modal) {
                            modal.classList.remove('active');
                            document.body.style.overflow = '';
                        }
                    });
                });
                
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') {
                        const activeModal = document.querySelector('.cates-modal.active');
                        if (activeModal) {
                            activeModal.classList.remove('active');
                            document.body.style.overflow = '';
                        }
                    }
                });
                
                if (modalTriggers.length > 0) {
                    window.CatesComponents.utils.log(`${modalTriggers.length} modal triggers initialized`, 'success');
                }
            }
        },

        // ============================================
        // UI ENHANCEMENTS
        // ============================================
        
        ui: {
            // Smooth scroll for anchor links
            smoothScrollLinks: function() {
                const links = document.querySelectorAll('a[href^="#"]:not([href="#"])');
                
                links.forEach(link => {
                    link.addEventListener('click', function(e) {
                        const targetId = this.getAttribute('href');
                        const target = document.querySelector(targetId);
                        
                        if (target) {
                            e.preventDefault();
                            window.CatesComponents.utils.smoothScrollTo(target);
                        }
                    });
                });
                
                if (links.length > 0) {
                    window.CatesComponents.utils.log(`${links.length} smooth scroll links initialized`, 'success');
                }
            },
            
            // Sticky header
            stickyHeader: function() {
                const header = document.querySelector('.cates-header, header');
                if (!header) return;
                
                let lastScroll = 0;
                
                const handleScroll = () => {
                    const currentScroll = window.pageYOffset;
                    
                    if (currentScroll <= 0) {
                        header.classList.remove('scroll-up', 'scroll-down');
                        return;
                    }
                    
                    if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
                        header.classList.remove('scroll-up');
                        header.classList.add('scroll-down');
                    } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
                        header.classList.remove('scroll-down');
                        header.classList.add('scroll-up');
                    }
                    
                    lastScroll = currentScroll;
                };
                
                window.addEventListener('scroll', window.CatesComponents.utils.throttle(handleScroll, 100));
                window.CatesComponents.utils.log('Sticky header initialized', 'success');
            }
        },

        // ============================================
        // INITIALIZATION
        // ============================================
        
        init: function() {
            console.log('%c 🏠 Cates Components v' + this.version + ' Initializing...', 
                'background: #173C4D; color: #EDC767; padding: 10px 20px; font-size: 14px; font-weight: bold;');
            
            // Core utilities
            this.utils.lazyLoadImages();
            
            // EXISTING COMPONENTS (Your original working code)
            this.existing.initProcessSteps();
            this.existing.initTestimonialCarousel();
            this.existing.initAccordion();
            this.existing.initHorizontalStepper();
            this.existing.initStatsCounter();
            this.existing.initMobileMenu();
            
            // NEW ANIMATIONS
            this.animations.initAOS();
            this.animations.revealOnScroll();
            this.animations.parallax();
            
            // NEW COMPONENTS
            this.components.initSwipers();
            this.components.initLightbox();
            this.components.initTilt();
            this.components.initCounters();
            this.components.initTabs();
            this.components.initSteppers();
            this.components.initVideoBackground();
            this.components.initModals();
            
            // UI ENHANCEMENTS
            this.ui.smoothScrollLinks();
            this.ui.stickyHeader();
            
            console.log('%c ✅ Cates Components fully initialized!', 
                'background: #28a745; color: white; padding: 8px 16px; font-size: 12px; font-weight: bold;');
        }
    };

    // ============================================
    // AUTO-INITIALIZE ON DOM READY
    // ============================================
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            window.CatesComponents.init();
        });
    } else {
        window.CatesComponents.init();
    }

})(jQuery);
