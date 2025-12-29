// Robot Eye Controller
class RobotEye {
    constructor(element) {
        this.element = element;
        this.isAnimating = false;
        this.currentPosition = 'center';
        this.blinkInterval = null;
        this.idleInterval = null;
        this.startIdleBehavior();
    }

    moveTo(position) {
        if (this.isAnimating) return;
        
        // Add moving class for pupil animation
        this.element.classList.add('moving');
        setTimeout(() => this.element.classList.remove('moving'), 300);
        
        // Remove all position classes
        const positions = ['looking-left', 'looking-right', 'looking-up', 'looking-down',
                          'looking-up-left', 'looking-up-right', 'looking-down-left', 'looking-down-right'];
        positions.forEach(pos => this.element.classList.remove(pos));
        
        // Add new position class
        if (position !== 'center') {
            const className = `looking-${position.replace('_', '-')}`;
            this.element.classList.add(className);
        }
        
        this.currentPosition = position;
    }

    blink() {
        if (this.isAnimating && this.element.classList.contains('blinking')) return;
        
        this.element.classList.add('blinking');
        
        setTimeout(() => {
            this.element.classList.remove('blinking');
        }, 350);
    }

    async runDemo() {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        this.stopIdleBehavior();
        this.element.classList.add('active');
        
        const sequence = [
            { action: 'blink', delay: 200 },
            { action: 'move', position: 'left', delay: 600 },
            { action: 'move', position: 'right', delay: 600 },
            { action: 'move', position: 'center', delay: 400 },
            { action: 'blink', delay: 200 },
            { action: 'move', position: 'up', delay: 600 },
            { action: 'move', position: 'down', delay: 600 },
            { action: 'move', position: 'center', delay: 400 },
            { action: 'dilate', delay: 1000 },
            { action: 'move', position: 'up-left', delay: 500 },
            { action: 'move', position: 'up-right', delay: 500 },
            { action: 'move', position: 'down-right', delay: 500 },
            { action: 'move', position: 'down-left', delay: 500 },
            { action: 'move', position: 'center', delay: 400 },
            { action: 'blink', delay: 200 },
            { action: 'blink', delay: 200 },
        ];

        for (const step of sequence) {
            if (step.action === 'move') {
                this.moveTo(step.position);
            } else if (step.action === 'blink') {
                this.blink();
            } else if (step.action === 'dilate') {
                this.dilate();
            }
            await this.sleep(step.delay);
        }

        this.element.classList.remove('active');
        this.isAnimating = false;
        this.startIdleBehavior();
    }

    dilate() {
        this.element.classList.add('dilating');
        setTimeout(() => {
            this.element.classList.remove('dilating');
        }, 1000);
    }

    startIdleBehavior() {
        // Natural idle movement
        this.element.classList.add('idle');
        
        // Random blinking every 3-6 seconds
        const scheduleNextBlink = () => {
            const delay = 3000 + Math.random() * 3000;
            this.blinkInterval = setTimeout(() => {
                if (!this.isAnimating) {
                    this.blink();
                    // Sometimes double blink
                    if (Math.random() > 0.7) {
                        setTimeout(() => this.blink(), 200);
                    }
                }
                scheduleNextBlink();
            }, delay);
        };
        
        scheduleNextBlink();
    }

    stopIdleBehavior() {
        this.element.classList.remove('idle');
        if (this.blinkInterval) {
            clearTimeout(this.blinkInterval);
            this.blinkInterval = null;
        }
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Follow mouse movement with smooth tracking
    followMouse(event, container) {
        if (this.isAnimating) return;

        const rect = container.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = event.clientX - centerX;
        const deltaY = event.clientY - centerY;
        
        // Calculate angle and distance
        const angle = Math.atan2(deltaY, deltaX);
        const distance = Math.min(30, Math.sqrt(deltaX * deltaX + deltaY * deltaY) / 8);
        
        const iris = this.element.querySelector('.eye-iris');
        const translateX = Math.cos(angle) * distance;
        const translateY = Math.sin(angle) * distance;
        
        iris.style.transform = `translate(${translateX}px, ${translateY}px)`;
        
        // Slight pupil movement
        const pupil = this.element.querySelector('.eye-pupil');
        const pupilX = Math.cos(angle) * (distance * 0.2);
        const pupilY = Math.sin(angle) * (distance * 0.2);
        pupil.style.transform = `translate(${pupilX}px, ${pupilY}px)`;
    }

    resetPosition() {
        if (this.isAnimating) return;
        const iris = this.element.querySelector('.eye-iris');
        const pupil = this.element.querySelector('.eye-pupil');
        iris.style.transform = 'translate(0, 0)';
        pupil.style.transform = 'translate(0, 0)';
    }

    destroy() {
        this.stopIdleBehavior();
    }
}

// Initialize robot eye
const robotEyeElement = document.getElementById('robotEye');
let robotEye = null;

if (robotEyeElement) {
    robotEye = new RobotEye(robotEyeElement);
}

// Demo click handler
const demoContainer = document.getElementById('robotEyeDemo');
if (demoContainer && robotEye) {
    demoContainer.addEventListener('click', () => {
        robotEye.runDemo();
    });
    
    // Enable mouse following on hover
    let isMouseTracking = false;
    
    demoContainer.addEventListener('mouseenter', () => {
        isMouseTracking = true;
    });
    
    demoContainer.addEventListener('mouseleave', () => {
        isMouseTracking = false;
        robotEye.resetPosition();
    });
    
    demoContainer.addEventListener('mousemove', (e) => {
        if (isMouseTracking && !robotEye.isAnimating) {
            robotEye.followMouse(e, demoContainer);
        }
    });
}

// Export for use in other scripts
window.RobotEye = RobotEye;
