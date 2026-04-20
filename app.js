// Nexus Connect Logic

document.addEventListener('DOMContentLoaded', () => {
    initCountdown();
    initRevealAnimations();
    highlightCurrentSession();
});

/**
 * Event Countdown Timer
 */
function initCountdown() {
    const countdownEl = document.getElementById('countdown');
    // Set event date to 30 days from now for demonstration
    const eventDate = new Date();
    eventDate.setDate(eventDate.getDate() + 30);

    const updateTimer = () => {
        const now = new Date().getTime();
        const distance = eventDate.getTime() - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownEl.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;

        if (distance < 0) {
            clearInterval(timerInterval);
            countdownEl.innerHTML = "EVENT LIVE!";
        }
    };

    const timerInterval = setInterval(updateTimer, 1000);
    updateTimer();
}

/**
 * Scroll Reveal Animations
 */
function initRevealAnimations() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(card);
    });
}

/**
 * Agenda Highlighting
 * In a real app, this would check the current clock vs session times.
 */
function highlightCurrentSession() {
    // For demo: Let's assume the first session is "Active"
    const firstSession = document.querySelector('.card');
    if (firstSession) {
        firstSession.style.borderColor = 'var(--accent-cyan)';
        firstSession.style.boxShadow = '0 0 20px rgba(0, 243, 255, 0.2)';
        
        const badge = document.createElement('span');
        badge.innerText = 'LIVE NOW';
        badge.style.cssText = `
            display: inline-block;
            background: var(--accent-cyan);
            color: var(--bg-dark);
            padding: 4px 12px;
            border-radius: 12px;
            font-size: 0.7rem;
            font-weight: 800;
            margin-left: 10px;
            vertical-align: middle;
        `;
        firstSession.querySelector('h3').appendChild(badge);
    }
}

// Add subtle hover sound or haptic feedback concepts here if needed (conceptual)
document.getElementById('attendee-name').addEventListener('click', function() {
    const newName = prompt("Enter your Name for the Badge:", "Digital Explorer");
    if (newName) {
        this.innerText = newName.toUpperCase();
    }
});

/**
 * Heatmap Simulation
 */
function initHeatmap() {
    const overlay = document.getElementById('heatmap-overlay');
    setInterval(() => {
        const x1 = Math.random() * 100;
        const y1 = Math.random() * 100;
        const x2 = Math.random() * 100;
        const y2 = Math.random() * 100;
        overlay.style.background = `
            radial-gradient(circle at ${x1}% ${y1}%, rgba(102, 221, 139, 0.4), transparent 30%),
            radial-gradient(circle at ${x2}% ${y2}%, rgba(233, 195, 73, 0.2), transparent 40%)
        `;
    }, 3000);
}

/**
 * Q&A and Poll Logic
 */
function initQnA() {
    // Poll Selection
    const pollButtons = document.querySelectorAll('#qna .btn:not(.btn-primary)');
    pollButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            pollButtons.forEach(b => {
                b.style.borderColor = 'var(--glass-border)';
                b.style.background = 'transparent';
            });
            btn.style.borderColor = 'var(--accent-cyan)';
            btn.style.background = 'rgba(0,243,255,0.05)';
            alert("Vote registered! Thank you for participating.");
        });
    });

    // Q&A Submission
    const submitBtn = document.querySelector('#qna .btn-primary');
    submitBtn.addEventListener('click', () => {
        const textarea = document.querySelector('#qna textarea');
        if (textarea.value.trim()) {
            alert("Question submitted to the moderator!");
            textarea.value = '';
        } else {
            alert("Please type a question first.");
        }
    });
}

// Initialize all features
document.addEventListener('DOMContentLoaded', () => {
    initHeatmap();
    initQnA();
    console.log("Advanced Features Online.");
});

console.log("Nexus Connect System Initialized.");
