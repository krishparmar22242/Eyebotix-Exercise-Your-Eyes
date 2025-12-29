// ========================================
// EyeBotix React Application
// ========================================

const { createElement: h, useState, useEffect, useRef, useCallback } = React;

// ========================================
// Simple Hash Router
// ========================================

function useHashRouter() {
    const [route, setRoute] = useState(window.location.hash.slice(1) || '/');
    
    useEffect(() => {
        const handleHashChange = () => {
            setRoute(window.location.hash.slice(1) || '/');
        };
        
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);
    
    const navigate = useCallback((path) => {
        window.location.hash = path;
    }, []);
    
    return { route, navigate };
}

// ========================================
// Navigation Link Component
// ========================================

function NavLink({ to, children, className = '', activeClassName = 'active' }) {
    const { route, navigate } = useHashRouter();
    const isActive = route === to || (to !== '/' && route.startsWith(to));
    
    return h('a', {
        href: `#${to}`,
        className: `${className} ${isActive ? activeClassName : ''}`.trim(),
        onClick: (e) => {
            e.preventDefault();
            navigate(to);
        }
    }, children);
}

// ========================================
// Header Component
// ========================================

function Header() {
    const [darkMode, setDarkMode] = useState(true);
    
    const toggleTheme = () => {
        setDarkMode(!darkMode);
        document.documentElement.setAttribute('data-theme', darkMode ? 'light' : 'dark');
    };
    
    return h('header', { className: 'header' },
        h('div', { className: 'header-content' },
            h(NavLink, { to: '/', className: 'logo' },
                h('span', { className: 'logo-icon' }, '👁️'),
                h('span', null, 'EyeBotix')
            ),
            h('nav', { className: 'nav' },
                h(NavLink, { to: '/', className: 'nav-link' }, 'Home'),
                h(NavLink, { to: '/exercises', className: 'nav-link' }, 'Exercises'),
                h(NavLink, { to: '/progress', className: 'nav-link' }, 'Progress'),
                h(NavLink, { to: '/settings', className: 'nav-link' }, 'Settings')
            ),
            h('button', { className: 'theme-toggle', onClick: toggleTheme },
                darkMode ? '🌙' : '☀️'
            )
        )
    );
}

// ========================================
// Footer Component
// ========================================

function Footer() {
    return h('footer', { className: 'footer' },
        h('div', { className: 'footer-content' },
            h('p', null, '© 2024 EyeBotix. Take care of your eyes.')
        )
    );
}

// ========================================
// 3D Eye Component (React Wrapper)
// ========================================

function Eye3DComponent({ onReady }) {
    const containerRef = useRef(null);
    const eyeRef = useRef(null);
    
    useEffect(() => {
        if (!containerRef.current || eyeRef.current) return;
        
        // Create Eye3D instance
        eyeRef.current = new window.Eye3D(containerRef.current);
        
        // Load and apply settings
        const saved = localStorage.getItem('eyebotix-settings');
        if (saved) {
            const settings = JSON.parse(saved);
            if (eyeRef.current.updateEyeColor) {
                eyeRef.current.updateEyeColor(settings.eyeColor || '#ffffff');
            }
            if (eyeRef.current.updateIrisColor) {
                eyeRef.current.updateIrisColor(settings.irisColor || '#0891b2');
            }
            if (eyeRef.current.updateGlowIntensity) {
                eyeRef.current.updateGlowIntensity(settings.irisGlowIntensity || 0.3);
            }
        }
        
        if (onReady) {
            onReady(eyeRef.current);
        }
        
        // Listen for settings changes
        const handleStorageChange = () => {
            const updatedSettings = localStorage.getItem('eyebotix-settings');
            if (updatedSettings && eyeRef.current) {
                const settings = JSON.parse(updatedSettings);
                if (eyeRef.current.updateEyeColor) {
                    eyeRef.current.updateEyeColor(settings.eyeColor || '#ffffff');
                }
                if (eyeRef.current.updateIrisColor) {
                    eyeRef.current.updateIrisColor(settings.irisColor || '#0891b2');
                }
                if (eyeRef.current.updateGlowIntensity) {
                    eyeRef.current.updateGlowIntensity(settings.irisGlowIntensity || 0.3);
                }
            }
        };
        
        window.addEventListener('storage', handleStorageChange);
        
        return () => {
            window.removeEventListener('storage', handleStorageChange);
            if (eyeRef.current) {
                eyeRef.current.destroy();
                eyeRef.current = null;
            }
        };
    }, []);
    
    return h('div', {
        ref: containerRef,
        style: { width: '100%', height: '100%' }
    });
}

// ========================================
// Home Page
// ========================================

function HomePage() {
    const { navigate } = useHashRouter();
    const [stats, setStats] = useState({ exercises: 0, routines: 0, minutes: 0 });
    
    useEffect(() => {
        // Load stats from localStorage
        const savedStats = localStorage.getItem('eyebotix-stats');
        if (savedStats) {
            setStats(JSON.parse(savedStats));
        }
    }, []);
    
    const features = [
        {
            icon: '👁️',
            title: 'Guided Exercises',
            description: 'Follow our animated robot eye through carefully designed exercises to reduce strain and improve focus.'
        },
        {
            icon: '📊',
            title: 'Track Progress',
            description: 'Monitor your daily, weekly, and monthly exercise habits with detailed statistics and insights.'
        },
        {
            icon: '🎯',
            title: 'Custom Routines',
            description: 'Create personalized exercise routines that fit your schedule and specific eye care needs.'
        },
        {
            icon: '🔔',
            title: 'Smart Reminders',
            description: 'Set customizable break reminders to maintain healthy screen time habits throughout the day.'
        }
    ];
    
    return h('div', { className: 'fade-in' },
        // Hero Section
        h('section', { className: 'hero' },
            h('div', { className: 'hero-content' },
                h('div', { className: 'hero-text' },
                    h('span', { className: 'hero-badge' }, '✨ Your Eyes Deserve Care'),
                    h('h1', { className: 'hero-title' },
                        'Exercise Your Eyes with ',
                        h('span', null, 'EyeBotix')
                    ),
                    h('p', { className: 'hero-description' },
                        'Follow our animated robot eye instructor through guided exercises. Reduce digital eye strain, improve focus, and track your progress.'
                    ),
                    h('div', { className: 'hero-buttons' },
                        h('button', { 
                            className: 'btn btn-primary',
                            onClick: () => navigate('/exercises')
                        }, '▶ Start Exercising'),
                        h('button', { 
                            className: 'btn btn-secondary',
                            onClick: () => navigate('/exercises')
                        }, 'View Routines →')
                    ),
                    h('div', { className: 'hero-stats' },
                        h('div', { className: 'stat' },
                            h('div', { className: 'stat-value' }, stats.exercises),
                            h('div', { className: 'stat-label' }, 'Exercises')
                        ),
                        h('div', { className: 'stat' },
                            h('div', { className: 'stat-value' }, stats.routines),
                            h('div', { className: 'stat-label' }, 'Routines')
                        ),
                        h('div', { className: 'stat' },
                            h('div', { className: 'stat-value' }, stats.minutes),
                            h('div', { className: 'stat-label' }, 'Min Trained')
                        )
                    )
                ),
                h('div', { className: 'hero-eye' },
                    h('div', { className: 'eye-container' },
                        h(Eye3DComponent, null)
                    ),
                    h('p', { className: 'eye-hint' }, 'Click to see demo ✨')
                )
            )
        ),
        
        // Features Section
        h('section', { className: 'features' },
            h('div', { className: 'section-header' },
                h('h2', { className: 'section-title' }, 'Why EyeBotix?'),
                h('p', { className: 'section-description' },
                    'Everything you need to maintain healthy eyes in the digital age.'
                )
            ),
            h('div', { className: 'features-grid' },
                features.map((feature, i) =>
                    h('div', { className: 'feature-card', key: i },
                        h('div', { className: 'feature-icon' }, feature.icon),
                        h('h3', { className: 'feature-title' }, feature.title),
                        h('p', { className: 'feature-description' }, feature.description)
                    )
                )
            )
        )
    );
}

// ========================================
// Exercises Page
// ========================================

function ExercisesPage() {
    const { navigate } = useHashRouter();
    const exercises = window.exercisesData || [];
    
    return h('div', { className: 'fade-in' },
        h('div', { className: 'page-header' },
            h('h1', { className: 'page-title' }, 'Eye Exercises'),
            h('p', { className: 'page-description' },
                'Choose an exercise to start training your eyes.'
            )
        ),
        h('div', { className: 'exercises-container' },
            h('div', { className: 'exercises-grid' },
                exercises.map((exercise) =>
                    h('div', {
                        className: 'exercise-card',
                        key: exercise.id,
                        onClick: () => navigate(`/exercise/${exercise.id}`)
                    },
                        h('div', { className: 'exercise-header' },
                            h('span', { className: 'exercise-icon' }, exercise.icon),
                            h('span', { 
                                className: `exercise-badge ${exercise.difficulty}`
                            }, exercise.difficulty)
                        ),
                        h('h3', { className: 'exercise-name' }, exercise.name),
                        h('p', { className: 'exercise-description' }, exercise.description),
                        h('div', { className: 'exercise-meta' },
                            h('span', null, `⏱️ ${exercise.duration}`),
                            h('span', null, `📊 ${exercise.steps.length} steps`)
                        )
                    )
                )
            )
        )
    );
}

// ========================================
// Exercise Player Page
// ========================================

function ExercisePlayerPage({ exerciseId }) {
    const { navigate } = useHashRouter();
    const eyeInstanceRef = useRef(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [timer, setTimer] = useState(0);
    const [exercise, setExercise] = useState(null);
    
    useEffect(() => {
        const exercises = window.exercisesData || [];
        const found = exercises.find(e => e.id === exerciseId);
        if (found) {
            setExercise(found);
            setTimer(found.steps[0]?.duration || 5);
        }
    }, [exerciseId]);
    
    useEffect(() => {
        if (!isPlaying || !exercise) return;
        
        const step = exercise.steps[currentStep];
        if (!step) return;
        
        // Animate eye based on step direction
        if (eyeInstanceRef.current && step.direction) {
            const directions = {
                left: [-1.5, 0],
                right: [1.5, 0],
                up: [0, 1.5],
                down: [0, -1.5],
                'top-left': [-1.2, 1.2],
                'top-right': [1.2, 1.2],
                'bottom-left': [-1.2, -1.2],
                'bottom-right': [1.2, -1.2],
                center: [0, 0],
                circle: null
            };
            
            const dir = directions[step.direction];
            if (dir) {
                eyeInstanceRef.current.setLookDirection(dir[0], dir[1]);
            } else if (step.direction === 'circle') {
                // Circle animation
                const startTime = Date.now();
                const circleAnim = () => {
                    if (!isPlaying) return;
                    const elapsed = Date.now() - startTime;
                    const duration = step.duration * 1000;
                    const progress = (elapsed % duration) / duration;
                    const angle = progress * Math.PI * 2;
                    if (eyeInstanceRef.current) {
                        eyeInstanceRef.current.setLookDirection(
                            Math.cos(angle) * 1.2,
                            Math.sin(angle) * 1.2
                        );
                    }
                    if (elapsed < duration) {
                        requestAnimationFrame(circleAnim);
                    }
                };
                circleAnim();
            }
        }
        
        // Timer for step duration
        setTimer(step.duration);
        const interval = setInterval(() => {
            setTimer(t => {
                if (t <= 1) {
                    // Move to next step
                    if (currentStep < exercise.steps.length - 1) {
                        setCurrentStep(s => s + 1);
                    } else {
                        setIsPlaying(false);
                        // Save progress
                        const stats = JSON.parse(localStorage.getItem('eyebotix-stats') || '{"exercises":0,"routines":0,"minutes":0}');
                        stats.exercises = (stats.exercises || 0) + 1;
                        const totalSeconds = exercise.steps.reduce((sum, s) => sum + s.duration, 0);
                        stats.minutes = (stats.minutes || 0) + Math.ceil(totalSeconds / 60);
                        localStorage.setItem('eyebotix-stats', JSON.stringify(stats));
                    }
                    return step.duration;
                }
                return t - 1;
            });
        }, 1000);
        
        return () => clearInterval(interval);
    }, [isPlaying, currentStep, exercise]);
    
    if (!exercise) {
        return h('div', { className: 'player-container' },
            h('p', null, 'Loading...')
        );
    }
    
    const step = exercise.steps[currentStep];
    const progress = ((currentStep + 1) / exercise.steps.length) * 100;
    
    return h('div', { className: 'player-container fade-in' },
        h('div', { className: 'player-header' },
            h('h1', { className: 'player-title' }, exercise.name),
            h('p', { className: 'player-step' }, 
                `Step ${currentStep + 1} of ${exercise.steps.length}`
            )
        ),
        
        h('div', { className: 'player-eye-container' },
            h(Eye3DComponent, { 
                onReady: (instance) => { eyeInstanceRef.current = instance; }
            })
        ),
        
        h('div', { className: 'player-instruction' },
            h('h3', null, step.instruction),
            h('p', null, step.description || '')
        ),
        
        h('div', { className: 'player-timer' }, timer),
        
        h('div', { className: 'player-controls' },
            h('button', { 
                className: 'btn btn-secondary',
                onClick: () => navigate('/exercises')
            }, '← Back'),
            h('button', { 
                className: 'btn btn-primary',
                onClick: () => setIsPlaying(!isPlaying)
            }, isPlaying ? '⏸ Pause' : '▶ Start')
        ),
        
        h('div', { className: 'player-progress' },
            h('div', { 
                className: 'player-progress-bar',
                style: { width: `${progress}%` }
            })
        )
    );
}

// ========================================
// Progress Page
// ========================================

function ProgressPage() {
    const [stats, setStats] = useState({ exercises: 0, routines: 0, minutes: 0 });
    
    useEffect(() => {
        const saved = localStorage.getItem('eyebotix-stats');
        if (saved) {
            setStats(JSON.parse(saved));
        }
    }, []);
    
    return h('div', { className: 'fade-in' },
        h('div', { className: 'page-header' },
            h('h1', { className: 'page-title' }, 'Your Progress'),
            h('p', { className: 'page-description' },
                'Track your eye exercise journey.'
            )
        ),
        h('div', { className: 'progress-container' },
            h('div', { className: 'progress-stats' },
                h('div', { className: 'progress-stat-card' },
                    h('div', { className: 'progress-stat-value' }, stats.exercises),
                    h('div', { className: 'progress-stat-label' }, 'Exercises Completed')
                ),
                h('div', { className: 'progress-stat-card' },
                    h('div', { className: 'progress-stat-value' }, stats.minutes),
                    h('div', { className: 'progress-stat-label' }, 'Minutes Trained')
                ),
                h('div', { className: 'progress-stat-card' },
                    h('div', { className: 'progress-stat-value' }, 
                        Math.floor(stats.exercises / 7)
                    ),
                    h('div', { className: 'progress-stat-label' }, 'Day Streak')
                ),
                h('div', { className: 'progress-stat-card' },
                    h('div', { className: 'progress-stat-value' }, stats.routines),
                    h('div', { className: 'progress-stat-label' }, 'Routines Created')
                )
            )
        )
    );
}

// ========================================
// Settings Page
// ========================================

function SettingsPage() {
    const [settings, setSettings] = useState({
        soundEnabled: true,
        soundVolume: 70,
        soundType: 'bell',
        voiceGuidance: true,
        voiceVolume: 80,
        breakReminders: true,
        reminderInterval: 20,
        exerciseDuration: 30,
        eyeColor: '#ffffff',
        irisColor: '#0891b2',
        irisGlowIntensity: 0.3,
        animations: true,
        animationSpeed: 'normal'
    });
    
    useEffect(() => {
        const saved = localStorage.getItem('eyebotix-settings');
        if (saved) {
            setSettings(JSON.parse(saved));
        }
    }, []);
    
    const updateSetting = (key, value) => {
        const newSettings = { ...settings, [key]: value };
        setSettings(newSettings);
        localStorage.setItem('eyebotix-settings', JSON.stringify(newSettings));
    };
    
    const playPreviewSound = (type) => {
        // Create audio context for sound preview
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const now = audioContext.currentTime;
        
        if (type === 'bell') {
            // Bell sound
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();
            osc.connect(gain);
            gain.connect(audioContext.destination);
            osc.frequency.setValueAtTime(800, now);
            osc.frequency.exponentialRampToValueAtTime(600, now + 0.3);
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
            osc.start(now);
            osc.stop(now + 0.3);
        } else if (type === 'chime') {
            // Chime sound
            for (let i = 0; i < 3; i++) {
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                osc.connect(gain);
                gain.connect(audioContext.destination);
                osc.frequency.setValueAtTime(700 + i * 200, now + i * 0.05);
                gain.gain.setValueAtTime(0.2, now + i * 0.05);
                gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.05 + 0.2);
                osc.start(now + i * 0.05);
                osc.stop(now + i * 0.05 + 0.2);
            }
        } else if (type === 'ping') {
            // Ping sound
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();
            osc.connect(gain);
            gain.connect(audioContext.destination);
            osc.frequency.setValueAtTime(1200, now);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
            osc.start(now);
            osc.stop(now + 0.15);
        }
    };
    
    return h('div', { className: 'fade-in' },
        h('div', { className: 'page-header' },
            h('h1', { className: 'page-title' }, 'Settings'),
            h('p', { className: 'page-description' },
                'Customize your experience and appearance.'
            )
        ),
        h('div', { className: 'settings-container' },
            // ===== EYE APPEARANCE SECTION =====
            h('div', { className: 'settings-section' },
                h('h3', { className: 'settings-section-title' }, '👁️ Eye Appearance'),
                h('div', { className: 'setting-row' },
                    h('div', { className: 'setting-info' },
                        h('h4', null, 'Eye Ball Color'),
                        h('p', null, 'Customize the white of your eye')
                    ),
                    h('div', { className: 'color-picker-container' },
                        h('input', {
                            type: 'color',
                            className: 'color-picker',
                            value: settings.eyeColor,
                            onChange: (e) => updateSetting('eyeColor', e.target.value)
                        }),
                        h('span', { className: 'color-value' }, settings.eyeColor)
                    )
                ),
                h('div', { className: 'setting-row' },
                    h('div', { className: 'setting-info' },
                        h('h4', null, 'Iris Color'),
                        h('p', null, 'Change the color of your iris')
                    ),
                    h('div', { className: 'color-picker-container' },
                        h('input', {
                            type: 'color',
                            className: 'color-picker',
                            value: settings.irisColor,
                            onChange: (e) => updateSetting('irisColor', e.target.value)
                        }),
                        h('span', { className: 'color-value' }, settings.irisColor)
                    )
                ),
                h('div', { className: 'setting-row' },
                    h('div', { className: 'setting-info' },
                        h('h4', null, 'Iris Glow Intensity'),
                        h('p', null, 'Adjust the glow effect around iris')
                    ),
                    h('div', { className: 'slider-container' },
                        h('input', {
                            type: 'range',
                            className: 'slider',
                            min: 0,
                            max: 1,
                            step: 0.1,
                            value: settings.irisGlowIntensity,
                            onChange: (e) => updateSetting('irisGlowIntensity', parseFloat(e.target.value))
                        }),
                        h('span', { className: 'slider-value' }, (settings.irisGlowIntensity * 100).toFixed(0) + '%')
                    )
                ),
                h('div', { className: 'setting-row' },
                    h('div', { className: 'setting-info' },
                        h('h4', null, 'Enable Animations'),
                        h('p', null, 'Eye animation and idle effects')
                    ),
                    h('div', { 
                        className: `toggle ${settings.animations ? 'active' : ''}`,
                        onClick: () => updateSetting('animations', !settings.animations)
                    })
                ),
                h('div', { className: 'setting-row' },
                    h('div', { className: 'setting-info' },
                        h('h4', null, 'Animation Speed'),
                        h('p', null, 'Control eye movement speed')
                    ),
                    h('div', { className: 'select-container' },
                        h('select', {
                            className: 'select',
                            value: settings.animationSpeed,
                            onChange: (e) => updateSetting('animationSpeed', e.target.value)
                        },
                            h('option', { value: 'slow' }, 'Slow'),
                            h('option', { value: 'normal' }, 'Normal'),
                            h('option', { value: 'fast' }, 'Fast')
                        )
                    )
                )
            ),
            
            // ===== AUDIO SECTION =====
            h('div', { className: 'settings-section' },
                h('h3', { className: 'settings-section-title' }, '🔊 Audio Settings'),
                h('div', { className: 'setting-row' },
                    h('div', { className: 'setting-info' },
                        h('h4', null, 'Sound Effects'),
                        h('p', null, 'Play sounds during exercises')
                    ),
                    h('div', { 
                        className: `toggle ${settings.soundEnabled ? 'active' : ''}`,
                        onClick: () => updateSetting('soundEnabled', !settings.soundEnabled)
                    })
                ),
                settings.soundEnabled && h('div', { className: 'setting-row' },
                    h('div', { className: 'setting-info' },
                        h('h4', null, 'Sound Volume'),
                        h('p', null, 'Adjust sound effects volume')
                    ),
                    h('div', { className: 'slider-container' },
                        h('input', {
                            type: 'range',
                            className: 'slider',
                            min: 0,
                            max: 100,
                            value: settings.soundVolume,
                            onChange: (e) => updateSetting('soundVolume', parseInt(e.target.value))
                        }),
                        h('span', { className: 'slider-value' }, `${settings.soundVolume}%`)
                    )
                ),
                settings.soundEnabled && h('div', { className: 'setting-row' },
                    h('div', { className: 'setting-info' },
                        h('h4', null, 'Sound Type'),
                        h('p', null, 'Choose notification sound')
                    ),
                    h('div', { className: 'sound-type-container' },
                        h('select', {
                            className: 'select',
                            value: settings.soundType,
                            onChange: (e) => updateSetting('soundType', e.target.value)
                        },
                            h('option', { value: 'bell' }, 'Bell'),
                            h('option', { value: 'chime' }, 'Chime'),
                            h('option', { value: 'ping' }, 'Ping')
                        ),
                        h('button', {
                            className: 'btn btn-secondary btn-sm',
                            onClick: () => playPreviewSound(settings.soundType)
                        }, '🔉 Preview')
                    )
                ),
                h('div', { className: 'setting-row' },
                    h('div', { className: 'setting-info' },
                        h('h4', null, 'Voice Guidance'),
                        h('p', null, 'Spoken instructions during exercises')
                    ),
                    h('div', { 
                        className: `toggle ${settings.voiceGuidance ? 'active' : ''}`,
                        onClick: () => updateSetting('voiceGuidance', !settings.voiceGuidance)
                    })
                ),
                settings.voiceGuidance && h('div', { className: 'setting-row' },
                    h('div', { className: 'setting-info' },
                        h('h4', null, 'Voice Volume'),
                        h('p', null, 'Adjust voice guidance volume')
                    ),
                    h('div', { className: 'slider-container' },
                        h('input', {
                            type: 'range',
                            className: 'slider',
                            min: 0,
                            max: 100,
                            value: settings.voiceVolume,
                            onChange: (e) => updateSetting('voiceVolume', parseInt(e.target.value))
                        }),
                        h('span', { className: 'slider-value' }, `${settings.voiceVolume}%`)
                    )
                )
            ),
            
            // ===== REMINDERS SECTION =====
            h('div', { className: 'settings-section' },
                h('h3', { className: 'settings-section-title' }, '⏰ Reminders & Breaks'),
                h('div', { className: 'setting-row' },
                    h('div', { className: 'setting-info' },
                        h('h4', null, 'Break Reminders'),
                        h('p', null, 'Remind me to take eye breaks')
                    ),
                    h('div', { 
                        className: `toggle ${settings.breakReminders ? 'active' : ''}`,
                        onClick: () => updateSetting('breakReminders', !settings.breakReminders)
                    })
                ),
                settings.breakReminders && h('div', { className: 'setting-row' },
                    h('div', { className: 'setting-info' },
                        h('h4', null, 'Reminder Interval'),
                        h('p', null, 'Minutes between break reminders')
                    ),
                    h('div', { className: 'slider-container' },
                        h('input', {
                            type: 'range',
                            className: 'slider',
                            min: 10,
                            max: 60,
                            value: settings.reminderInterval,
                            onChange: (e) => updateSetting('reminderInterval', parseInt(e.target.value))
                        }),
                        h('span', { className: 'slider-value' }, `${settings.reminderInterval}m`)
                    )
                )
            ),
            
            // ===== EXERCISE SECTION =====
            h('div', { className: 'settings-section' },
                h('h3', { className: 'settings-section-title' }, '💪 Exercise Settings'),
                h('div', { className: 'setting-row' },
                    h('div', { className: 'setting-info' },
                        h('h4', null, 'Default Exercise Duration'),
                        h('p', null, 'Default length for new exercises')
                    ),
                    h('div', { className: 'slider-container' },
                        h('input', {
                            type: 'range',
                            className: 'slider',
                            min: 5,
                            max: 60,
                            value: settings.exerciseDuration,
                            onChange: (e) => updateSetting('exerciseDuration', parseInt(e.target.value))
                        }),
                        h('span', { className: 'slider-value' }, `${settings.exerciseDuration}s`)
                    )
                )
            )
        )
    );
}

// ========================================
// Main App Component
// ========================================

function App() {
    const { route } = useHashRouter();
    
    // Parse route
    const getPage = () => {
        if (route === '/' || route === '') {
            return h(HomePage);
        }
        if (route === '/exercises') {
            return h(ExercisesPage);
        }
        if (route.startsWith('/exercise/')) {
            const exerciseId = route.split('/')[2];
            return h(ExercisePlayerPage, { exerciseId });
        }
        if (route === '/progress') {
            return h(ProgressPage);
        }
        if (route === '/settings') {
            return h(SettingsPage);
        }
        return h(HomePage);
    };
    
    return h('div', { className: 'app-container' },
        h(Header),
        h('main', { className: 'main-content' }, getPage()),
        h(Footer)
    );
}

// ========================================
// Mount React App
// ========================================

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(h(App));
