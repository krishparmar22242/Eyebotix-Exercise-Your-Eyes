// Exercises Page Logic

function renderExercises() {
    const grid = document.getElementById('exercisesGrid');
    if (!grid || !window.exercisesData) return;

    grid.innerHTML = window.exercisesData.map(exercise => `
        <div class="exercise-card" onclick="startExercise('${exercise.id}')">
            <div class="exercise-header">
                <h3 class="exercise-title">${exercise.name}</h3>
                <div class="exercise-duration">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    <span>${exercise.duration} min</span>
                </div>
            </div>
            <div class="exercise-body">
                <p class="exercise-description">${exercise.description}</p>
                <div class="exercise-benefits">
                    <h4>Benefits:</h4>
                    <div class="benefits-list">
                        ${exercise.benefits.map(benefit => `
                            <span class="benefit-tag">${benefit}</span>
                        `).join('')}
                    </div>
                </div>
                <div class="exercise-footer">
                    <button class="btn btn-primary" onclick="event.stopPropagation(); startExercise('${exercise.id}')">
                        <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="5 3 19 12 5 21 5 3"/>
                        </svg>
                        Start
                    </button>
                    <button class="btn btn-outline" onclick="event.stopPropagation(); viewDetails('${exercise.id}')">
                        Details
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function startExercise(exerciseId) {
    // Store exercise ID and redirect to exercise player
    localStorage.setItem('currentExercise', exerciseId);
    window.location.href = 'exercise-player.html';
}

function viewDetails(exerciseId) {
    const exercise = window.exercisesData.find(ex => ex.id === exerciseId);
    if (!exercise) return;

    // Create modal or alert with details
    alert(`${exercise.name}\n\nDuration: ${exercise.duration} minutes\nDifficulty: ${exercise.difficulty}\n\n${exercise.description}\n\nSteps:\n${exercise.steps.map((step, i) => `${i + 1}. ${step.instruction} (${step.duration}s)`).join('\n')}`);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    renderExercises();
    
    // Add fade-in animation to cards
    setTimeout(() => {
        document.querySelectorAll('.exercise-card').forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }, 100);
});
