// ========================================
// GSAP & Locomotive Scroll Animations
// ========================================

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Initialize Locomotive Scroll
let locoScroll;

function initLocomotive() {
    const scrollContainer = document.querySelector('[data-scroll-container]');
    if (!scrollContainer) return;
    
    locoScroll = new LocomotiveScroll({
        el: scrollContainer,
        smooth: true,
        multiplier: 1,
        lerp: 0.1,
        smartphone: {
            smooth: true
        },
        tablet: {
            smooth: true
        }
    });

    // Update ScrollTrigger on locomotive scroll
    locoScroll.on('scroll', ScrollTrigger.update);

    // Tell ScrollTrigger to use these proxy methods
    ScrollTrigger.scrollerProxy('[data-scroll-container]', {
        scrollTop(value) {
            return arguments.length 
                ? locoScroll.scrollTo(value, 0, 0) 
                : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return {
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight
            };
        },
        pinType: scrollContainer.style.transform 
            ? 'transform' 
            : 'fixed'
    });

    // Refresh both on resize
    ScrollTrigger.addEventListener('refresh', () => locoScroll.update());
    ScrollTrigger.refresh();
}

// ========================================
// Hero Section Animations
// ========================================

function initHeroAnimations() {
    const heroTimeline = gsap.timeline({
        defaults: { 
            ease: 'power3.out',
            duration: 1
        }
    });

    heroTimeline
        .to('.hero-text .badge', {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.3
        })
        .to('.hero-title', {
            opacity: 1,
            y: 0,
            duration: 1
        }, '-=0.5')
        .to('.hero-description', {
            opacity: 1,
            y: 0,
            duration: 0.8
        }, '-=0.6')
        .to('.hero-buttons', {
            opacity: 1,
            y: 0,
            duration: 0.8
        }, '-=0.5')
        .to('.stats', {
            opacity: 1,
            y: 0,
            duration: 0.8
        }, '-=0.4')
        .to('.hero-visual', {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 1.2,
            ease: 'elastic.out(1, 0.8)'
        }, '-=1')
        .to('.eye-3d-wrapper', {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'back.out(1.7)'
        }, '-=0.8');

    // Animate stat numbers
    document.querySelectorAll('.stat-number').forEach(stat => {
        const endValue = parseInt(stat.textContent) || 0;
        if (endValue > 0) {
            gsap.from(stat, {
                textContent: 0,
                duration: 2,
                ease: 'power2.out',
                delay: 1.5,
                snap: { textContent: 1 },
                scrollTrigger: {
                    trigger: stat,
                    scroller: '[data-scroll-container]',
                    start: 'top 80%'
                }
            });
        }
    });
}

// ========================================
// Features Section Animations
// ========================================

function initFeatureAnimations() {
    // Section header animation
    gsap.to('.section-header', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.features',
            scroller: '[data-scroll-container]',
            start: 'top 70%'
        }
    });

    // Staggered feature cards
    gsap.to('.feature-card', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.features-grid',
            scroller: '[data-scroll-container]',
            start: 'top 70%'
        }
    });

    // Add 3D tilt effect to feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            gsap.to(card, {
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.5,
                ease: 'power2.out',
                transformPerspective: 1000
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.5,
                ease: 'power2.out'
            });
        });
    });
}

// ========================================
// CTA Section Animations
// ========================================

function initCTAAnimations() {
    gsap.to('.cta-content', {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.cta',
            scroller: '[data-scroll-container]',
            start: 'top 70%'
        }
    });
}

// ========================================
// Parallax Effects
// ========================================

function initParallaxEffects() {
    // Blob parallax on scroll
    gsap.to('.blob-1', {
        y: -100,
        scrollTrigger: {
            trigger: '.hero',
            scroller: '[data-scroll-container]',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });

    gsap.to('.blob-2', {
        y: -150,
        scrollTrigger: {
            trigger: '.hero',
            scroller: '[data-scroll-container]',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });

    // Robot eye parallax
    gsap.to('.hero-visual', {
        y: -50,
        scrollTrigger: {
            trigger: '.hero',
            scroller: '[data-scroll-container]',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });
}

// ========================================
// Magnetic Button Effect
// ========================================

function initMagneticButtons() {
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.3,
                ease: 'elastic.out(1, 0.5)'
            });
        });
    });
}

// ========================================
// Scroll Progress Indicator
// ========================================

function initScrollProgress() {
    // Create progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    if (locoScroll) {
        locoScroll.on('scroll', (args) => {
            const progress = (args.scroll.y / args.limit.y) * 100;
            progressBar.style.width = `${progress}%`;
        });
    }
}

// ========================================
// Page Transitions
// ========================================

function initPageTransitions() {
    // Create transition overlay
    const transitionOverlay = document.createElement('div');
    transitionOverlay.className = 'page-transition';
    document.body.appendChild(transitionOverlay);

    // Animate on page load
    gsap.fromTo(transitionOverlay, 
        { scaleY: 1, transformOrigin: 'top' },
        { 
            scaleY: 0, 
            duration: 0.8, 
            ease: 'power3.inOut',
            delay: 0.2
        }
    );

    // Handle link clicks for page transitions
    document.querySelectorAll('a[href]').forEach(link => {
        if (link.hostname === window.location.hostname && !link.hash) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.href;

                gsap.to(transitionOverlay, {
                    scaleY: 1,
                    transformOrigin: 'bottom',
                    duration: 0.5,
                    ease: 'power3.inOut',
                    onComplete: () => {
                        window.location.href = href;
                    }
                });
            });
        }
    });
}

// ========================================
// Smooth Anchor Scrolling
// ========================================

function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target && locoScroll) {
                locoScroll.scrollTo(target);
            }
        });
    });
}

// ========================================
// Initialize Everything
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Set initial states
    gsap.set('.hero-text .badge', { opacity: 0, y: 30 });
    gsap.set('.hero-title', { opacity: 0, y: 50 });
    gsap.set('.hero-description', { opacity: 0, y: 30 });
    gsap.set('.hero-buttons', { opacity: 0, y: 30 });
    gsap.set('.stats', { opacity: 0, y: 30 });
    gsap.set('.hero-visual', { opacity: 0, x: 50, scale: 0.95 });
    gsap.set('.eye-3d-wrapper', { opacity: 0, scale: 0.9 });
    gsap.set('.section-header', { opacity: 0, y: 50 });
    gsap.set('.feature-card', { opacity: 0, y: 50 });
    gsap.set('.cta-content', { opacity: 0, y: 50, scale: 0.95 });

    // Initialize all animations
    initLocomotive();
    initHeroAnimations();
    initFeatureAnimations();
    initCTAAnimations();
    initParallaxEffects();
    initMagneticButtons();
    initScrollProgress();
    initPageTransitions();
    initSmoothAnchors();

    // Refresh locomotive on window resize
    window.addEventListener('resize', () => {
        if (locoScroll) {
            locoScroll.update();
        }
    });

    // Update locomotive after 3D eye loads
    setTimeout(() => {
        if (locoScroll) {
            locoScroll.update();
        }
    }, 1000);
});

// Export for use in other scripts
window.locoScroll = locoScroll;
window.gsapAnimations = {
    initHeroAnimations,
    initFeatureAnimations,
    initCTAAnimations
};
