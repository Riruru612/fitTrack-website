function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    document.getElementById('current-time').textContent = timeString;
}

function updateDate() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('en-US', options);
    document.getElementById('current-date').textContent = dateString;
}


function updateDayProgress() {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const totalDay = endOfDay - startOfDay;
    const progress = ((now - startOfDay) / totalDay) * 100;
    
    const progressFill = document.getElementById('day-progress-fill');
    const progressText = document.getElementById('day-progress-text');
    
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${Math.round(progress)}% of day completed`;
}

function animateProgressCircles() {
    const circles = document.querySelectorAll('.circle-progress');
    circles.forEach((circle, index) => {
        setTimeout(() => {
            circle.style.transform = 'rotate(180deg)';
        }, index * 300);
    });
}

function animateCards() {
    const cards = document.querySelectorAll('.animate-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}


function initializePage() {
    updateDate();
    updateDayProgress();
    setInterval(updateDayProgress, 60000); 
    
    setTimeout(() => {
        animateProgressCircles();
        animateCards();
    }, 500);
    
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.03) rotateX(5deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotateX(0)';
        });
    });
    
    document.querySelectorAll('.feature-card')[0].addEventListener('click', function() {
        window.location.href = 'activity.html';
    });
    
    document.querySelectorAll('.feature-card')[1].addEventListener('click', function() {
        window.location.href = 'meal.html';
    });
    
    document.querySelectorAll('.feature-card')[2].addEventListener('click', function() {
        window.location.href = 'insights.html';
    });
    
    const notificationBell = document.querySelector('.notification-bell');
    notificationBell.addEventListener('click', function() {
        this.classList.toggle('active');

        alert('You have 3 new notifications!');
    });
}


document.addEventListener('DOMContentLoaded', function() {

    updateClock();
    setInterval(updateClock, 1000);
    
    animateCards();
    
    initializePage();
});