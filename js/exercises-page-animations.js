// ========================================
// Exercises Page Animations
// ========================================

gsap.registerPlugin(ScrollTrigger);

let exercisesLocoScroll;

function initExercisesLocomotiveScroll() {
    exercisesLocoScroll = new LocomotiveScroll({
        el: document.querySelector('[data-scroll-container]'),
        smooth: true,
        multiplier: 1,
        lerp: 0.1
    });

    exercisesLocoScroll.on('scroll', ScrollTrigger.update);

    ScrollTrigger.scrollerProxy('[data-scroll-container]', {
        scrollTop(value) {
            return arguments.length 
                ? exercisesLocoScroll.scrollTo(value, 0, 0) 
                : exercisesLocoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return {
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight
            };
        },
        pinType: document.querySelector('[data-scroll-container]').style.transform 
            ? 'transform' 
            : 'fixed'
    });

    ScrollTrigger.addEventListener('refresh', () => exercisesLocoScroll.update());
    ScrollTrigger.refresh();
}

function initExercisesPageAnimations() {
    // Page header animation
    const pageHeaderTl = gsap.timeline();
    
    pageHeaderTl
        .from('.page-header .badge', {
            opacity: 0,
            y: 30,
            duration: 0.6,
            delay: 0.3
        })
        .from('.page-title', {
            opacity: 0,
            y: 40,
            duration: 0.8
        }, '-=0.3')
        .from('.page-description', {
            opacity: 0,
            y: 30,
            duration: 0.6
        }, '-=0.4');
}

function initExerciseCardAnimations() {
    // Wait for cards to be rendered
    setTimeout(() => {
        const cards = document.querySelectorAll('.exercise-card');
        
        gsap.from(cards, {
            opacity: 0,
            y: 60,
            scale: 0.95,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.exercises-grid',
                scroller: '[data-scroll-container]',
                start: 'top 80%'
            },
            onComplete: () => {
                if (exercisesLocoScroll) {
                    exercisesLocoScroll.update();
                }
            }
        });

        // Add hover animations with GSAP
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    y: -10,
                    scale: 1.02,
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                    duration: 0.3,
                    ease: 'power2.out'
                });
                
                gsap.to(card.querySelector('.exercise-header'), {
                    backgroundPosition: '100% 50%',
                    duration: 0.5
                });
            });

            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    y: 0,
                    scale: 1,
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    duration: 0.3,
                    ease: 'power2.out'
                });
                
                gsap.to(card.querySelector('.exercise-header'), {
                    backgroundPosition: '0% 50%',
                    duration: 0.5
                });
            });

            // Click animation
            card.addEventListener('click', (e) => {
                const ripple = document.createElement('div');
                ripple.style.cssText = `
                    position: absolute;
                    width: 10px;
                    height: 10px;
                    background: rgba(255, 255, 255, 0.5);
                    border-radius: 50%;
                    pointer-events: none;
                    left: ${e.offsetX}px;
                    top: ${e.offsetY}px;
                `;
                card.style.position = 'relative';
                card.style.overflow = 'hidden';
                card.appendChild(ripple);

                gsap.to(ripple, {
                    width: 300,
                    height: 300,
                    x: -150,
                    y: -150,
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.out',
                    onComplete: () => ripple.remove()
                });
            });
        });
    }, 200);
}

// Page transition effect
function initExercisesPageTransition() {
    const overlay = document.createElement('div');
    overlay.className = 'page-transition';
    document.body.appendChild(overlay);

    gsap.fromTo(overlay, 
        { scaleY: 1, transformOrigin: 'top' },
        { 
            scaleY: 0, 
            duration: 0.8, 
            ease: 'power3.inOut',
            delay: 0.1
        }
    );
}

// Scroll progress
function initExercisesScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    if (exercisesLocoScroll) {
        exercisesLocoScroll.on('scroll', (args) => {
            const progress = (args.scroll.y / args.limit.y) * 100;
            progressBar.style.width = `${progress}%`;
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initExercisesLocomotiveScroll();
    initExercisesPageAnimations();
    initExercisesPageTransition();
    initExercisesScrollProgress();
    
    // Initialize card animations after exercises are rendered
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.addedNodes.length > 0) {
                initExerciseCardAnimations();
                if (exercisesLocoScroll) {
                    exercisesLocoScroll.update();
                }
                observer.disconnect();
            }
        });
    });

    const exercisesGrid = document.getElementById('exercisesGrid');
    if (exercisesGrid) {
        observer.observe(exercisesGrid, { childList: true });
    }
});

window.exercisesLocoScroll = exercisesLocoScroll;
