// ========================================
// Eye Exercises Data
// ========================================

window.exercisesData = [
    {
        id: 'horizontal-movement',
        name: 'Horizontal Movement',
        icon: '↔️',
        duration: '2 min',
        description: 'Move your eyes left and right to strengthen horizontal eye muscles.',
        difficulty: 'beginner',
        steps: [
            { instruction: 'Look straight ahead', description: 'Relax and focus on the center', direction: 'center', duration: 3 },
            { instruction: 'Look to the left', description: 'Move your eyes as far left as comfortable', direction: 'left', duration: 5 },
            { instruction: 'Look to the right', description: 'Move your eyes as far right as comfortable', direction: 'right', duration: 5 },
            { instruction: 'Look to the left', description: 'Repeat the movement', direction: 'left', duration: 5 },
            { instruction: 'Look to the right', direction: 'right', duration: 5 },
            { instruction: 'Look to the left', direction: 'left', duration: 5 },
            { instruction: 'Look to the right', direction: 'right', duration: 5 },
            { instruction: 'Return to center', description: 'Relax and blink', direction: 'center', duration: 3 }
        ]
    },
    {
        id: 'vertical-movement',
        name: 'Vertical Movement',
        icon: '↕️',
        duration: '2 min',
        description: 'Move your eyes up and down to strengthen vertical eye muscles.',
        difficulty: 'beginner',
        steps: [
            { instruction: 'Look straight ahead', description: 'Relax and focus on the center', direction: 'center', duration: 3 },
            { instruction: 'Look up', description: 'Move your eyes upward', direction: 'up', duration: 5 },
            { instruction: 'Look down', description: 'Move your eyes downward', direction: 'down', duration: 5 },
            { instruction: 'Look up', direction: 'up', duration: 5 },
            { instruction: 'Look down', direction: 'down', duration: 5 },
            { instruction: 'Look up', direction: 'up', duration: 5 },
            { instruction: 'Look down', direction: 'down', duration: 5 },
            { instruction: 'Return to center', description: 'Relax and blink', direction: 'center', duration: 3 }
        ]
    },
    {
        id: 'circular-motion',
        name: 'Circular Motion',
        icon: '🔄',
        duration: '2 min',
        description: 'Rotate your eyes in circles to improve overall eye muscle flexibility.',
        difficulty: 'intermediate',
        steps: [
            { instruction: 'Look straight ahead', description: 'Prepare for circular motion', direction: 'center', duration: 3 },
            { instruction: 'Rotate clockwise', description: 'Slowly trace a circle with your eyes', direction: 'circle', duration: 8 },
            { instruction: 'Return to center', description: 'Brief pause', direction: 'center', duration: 2 },
            { instruction: 'Rotate clockwise', description: 'Second rotation', direction: 'circle', duration: 8 },
            { instruction: 'Return to center', description: 'Brief pause', direction: 'center', duration: 2 },
            { instruction: 'Rotate clockwise', description: 'Third rotation', direction: 'circle', duration: 8 },
            { instruction: 'Relax and blink', description: 'Let your eyes rest', direction: 'center', duration: 5 }
        ]
    },
    {
        id: 'diagonal-movement',
        name: 'Diagonal Movement',
        icon: '↗️',
        duration: '3 min',
        description: 'Move your eyes diagonally to work all eye muscle groups.',
        difficulty: 'intermediate',
        steps: [
            { instruction: 'Look straight ahead', direction: 'center', duration: 3 },
            { instruction: 'Look top-left', direction: 'top-left', duration: 4 },
            { instruction: 'Look bottom-right', direction: 'bottom-right', duration: 4 },
            { instruction: 'Look top-left', direction: 'top-left', duration: 4 },
            { instruction: 'Look bottom-right', direction: 'bottom-right', duration: 4 },
            { instruction: 'Return to center', direction: 'center', duration: 2 },
            { instruction: 'Look top-right', direction: 'top-right', duration: 4 },
            { instruction: 'Look bottom-left', direction: 'bottom-left', duration: 4 },
            { instruction: 'Look top-right', direction: 'top-right', duration: 4 },
            { instruction: 'Look bottom-left', direction: 'bottom-left', duration: 4 },
            { instruction: 'Return to center', description: 'Relax', direction: 'center', duration: 3 }
        ]
    },
    {
        id: 'figure-eight',
        name: 'Figure Eight',
        icon: '∞',
        duration: '3 min',
        description: 'Trace a figure-8 pattern to enhance eye coordination and flexibility.',
        difficulty: 'advanced',
        steps: [
            { instruction: 'Look straight ahead', direction: 'center', duration: 3 },
            { instruction: 'Look top-right', direction: 'top-right', duration: 2 },
            { instruction: 'Look right', direction: 'right', duration: 2 },
            { instruction: 'Look bottom-right', direction: 'bottom-right', duration: 2 },
            { instruction: 'Look center', direction: 'center', duration: 1 },
            { instruction: 'Look bottom-left', direction: 'bottom-left', duration: 2 },
            { instruction: 'Look left', direction: 'left', duration: 2 },
            { instruction: 'Look top-left', direction: 'top-left', duration: 2 },
            { instruction: 'Look center', direction: 'center', duration: 1 },
            { instruction: 'Repeat pattern', direction: 'top-right', duration: 2 },
            { instruction: 'Continue figure-8', direction: 'bottom-right', duration: 2 },
            { instruction: 'Cross center', direction: 'bottom-left', duration: 2 },
            { instruction: 'Complete loop', direction: 'top-left', duration: 2 },
            { instruction: 'Return to center', direction: 'center', duration: 3 }
        ]
    },
    {
        id: 'near-far-focus',
        name: 'Near-Far Focus',
        icon: '🎯',
        duration: '2 min',
        description: 'Alternate focus between near and far objects to improve accommodation.',
        difficulty: 'beginner',
        steps: [
            { instruction: 'Focus on something close', description: 'Hold thumb 10 inches away', direction: 'center', duration: 5 },
            { instruction: 'Focus on something far', description: 'Look at a distant object', direction: 'center', duration: 5 },
            { instruction: 'Focus near', direction: 'center', duration: 5 },
            { instruction: 'Focus far', direction: 'center', duration: 5 },
            { instruction: 'Focus near', direction: 'center', duration: 5 },
            { instruction: 'Focus far', direction: 'center', duration: 5 },
            { instruction: 'Relax and blink', direction: 'center', duration: 3 }
        ]
    },
    {
        id: 'blinking-exercise',
        name: 'Blinking Exercise',
        icon: '👁️',
        duration: '1 min',
        description: 'Conscious blinking to keep eyes lubricated and reduce strain.',
        difficulty: 'beginner',
        steps: [
            { instruction: 'Look straight ahead', direction: 'center', duration: 2 },
            { instruction: 'Blink slowly 10 times', description: 'Close eyes gently, then open', direction: 'center', duration: 15 },
            { instruction: 'Keep eyes closed for a moment', direction: 'center', duration: 5 },
            { instruction: 'Blink rapidly 10 times', direction: 'center', duration: 10 },
            { instruction: 'Relax with eyes closed', direction: 'center', duration: 5 },
            { instruction: 'Open eyes slowly', direction: 'center', duration: 3 }
        ]
    },
    {
        id: '20-20-20-rule',
        name: '20-20-20 Rule',
        icon: '⏱️',
        duration: '20 sec',
        description: 'Every 20 minutes, look at something 20 feet away for 20 seconds.',
        difficulty: 'beginner',
        steps: [
            { instruction: 'Look away from screen', description: 'Find something 20 feet away', direction: 'center', duration: 5 },
            { instruction: 'Focus on distant object', description: 'Keep your gaze steady', direction: 'center', duration: 20 },
            { instruction: 'Blink a few times', direction: 'center', duration: 5 },
            { instruction: 'Return to work', description: 'Set timer for 20 minutes', direction: 'center', duration: 3 }
        ]
    },
    {
        id: 'palming',
        name: 'Palming',
        icon: '🙌',
        duration: '2 min',
        description: 'Cover your eyes with palms to give them complete rest in darkness.',
        difficulty: 'beginner',
        steps: [
            { instruction: 'Rub palms together', description: 'Generate warmth', direction: 'center', duration: 5 },
            { instruction: 'Cup palms over closed eyes', description: 'No pressure on eyes', direction: 'center', duration: 5 },
            { instruction: 'Relax in darkness', description: 'Breathe deeply', direction: 'center', duration: 30 },
            { instruction: 'Continue relaxing', description: 'Let tension melt away', direction: 'center', duration: 30 },
            { instruction: 'Slowly remove hands', direction: 'center', duration: 5 },
            { instruction: 'Open eyes gradually', direction: 'center', duration: 5 }
        ]
    },
    {
        id: 'eye-squeeze',
        name: 'Eye Squeeze',
        icon: '😌',
        duration: '1 min',
        description: 'Squeeze eyes shut tightly then relax to stimulate tear production.',
        difficulty: 'beginner',
        steps: [
            { instruction: 'Close eyes normally', direction: 'center', duration: 3 },
            { instruction: 'Squeeze eyes shut tight', description: 'Hold for 3 seconds', direction: 'center', duration: 4 },
            { instruction: 'Relax and open', direction: 'center', duration: 3 },
            { instruction: 'Squeeze again', direction: 'center', duration: 4 },
            { instruction: 'Relax and open', direction: 'center', duration: 3 },
            { instruction: 'Squeeze one more time', direction: 'center', duration: 4 },
            { instruction: 'Relax completely', direction: 'center', duration: 5 }
        ]
    }
];
