
let activities = [
    { id: 1, name: "Morning Run", duration: 30, calories: 320, time: "morning" },
    { id: 2, name: "Yoga Session", duration: 45, calories: 180, time: "morning" },
    { id: 3, name: "Lunch Walk", duration: 20, calories: 120, time: "afternoon" },
    { id: 4, name: "Cycling", duration: 60, calories: 450, time: "evening" },
    { id: 5, name: "Weight Training", duration: 40, calories: 280, time: "evening" }
];


const activitiesList = document.getElementById('activities-list');
const filterButtons = document.querySelectorAll('.filter-btn');
const addActivityBtn = document.getElementById('add-activity-btn');
const addActivityModal = document.getElementById('add-activity-modal');
const successModal = document.getElementById('success-modal');
const activityForm = document.getElementById('activity-form');
const closeModalButtons = document.querySelectorAll('.close-modal, #close-success-modal');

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

function animateCards() {
    const cards = document.querySelectorAll('.animate-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}


function updateActivityStats(filteredActivities = activities) {
    const totalTime = filteredActivities.reduce((sum, activity) => sum + activity.duration, 0);
    const totalCalories = filteredActivities.reduce((sum, activity) => sum + activity.calories, 0);
    const totalActivities = filteredActivities.length;
    
    
    const hours = Math.floor(totalTime / 60);
    const minutes = totalTime % 60;
    const timeDisplay = hours > 0 ? `${hours}.${Math.round(minutes/60*10)}` : (totalTime / 60).toFixed(1);
    
    
    const timeElement = document.querySelector('.activity-stats .stat-card:nth-child(1) .stat-value');
    const caloriesElement = document.querySelector('.activity-stats .stat-card:nth-child(2) .stat-value');
    const activitiesElement = document.querySelector('.activity-stats .stat-card:nth-child(3) .stat-value');
    
    if (timeElement) {
        timeElement.innerHTML = `${timeDisplay} <span>${hours > 0 ? 'hours' : 'hour'}</span>`;
    }
    
    if (caloriesElement) {
        caloriesElement.innerHTML = `${totalCalories.toLocaleString()} <span>cal</span>`;
    }
    
    if (activitiesElement) {
        activitiesElement.innerHTML = `${totalActivities} <span>${totalActivities === 1 ? 'activity' : 'activities'}</span>`;
    }
    
    console.log(`Stats updated: ${totalActivities} activities, ${totalTime} minutes, ${totalCalories} calories`);
}


function renderActivities(filter = 'all') {
    activitiesList.innerHTML = '';
    
    const filteredActivities = filter === 'all' 
        ? activities 
        : activities.filter(activity => activity.time === filter);
    
    
    updateActivityStats(filteredActivities);
    
    if (filteredActivities.length === 0) {
        activitiesList.innerHTML = `
            <div class="no-activities animate-card">
                <i class="fas fa-running"></i>
                <h3>No activities found</h3>
                <p>Try changing your filter or add a new activity</p>
            </div>
        `;
        return;
    }
    
    filteredActivities.forEach((activity, index) => {
        const activityElement = document.createElement('div');
        activityElement.className = 'activity-item animate-card';
        activityElement.style.animationDelay = `${index * 0.1}s`;
        activityElement.innerHTML = `
            <div class="activity-info">
                <h3>${activity.name}</h3>
                <div class="activity-details">
                    <span>${activity.duration} min</span>
                    <span class="activity-time time-${activity.time}">${activity.time}</span>
                    <span class="activity-calories">${activity.calories} cal</span>
                </div>
            </div>
            <button class="delete-activity" data-id="${activity.id}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        activitiesList.appendChild(activityElement);
    });
    
    
    document.querySelectorAll('.delete-activity').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            deleteActivity(id);
        });
    });
}


function deleteActivity(id) {
    activities = activities.filter(activity => activity.id !== id);
    const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
    renderActivities(activeFilter);
}


function setupEventListeners() {
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const filter = this.dataset.filter;
            renderActivities(filter);
        });
    });
    
    
    addActivityBtn.addEventListener('click', function() {
        addActivityModal.classList.add('active');
    });
    
    
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            addActivityModal.classList.remove('active');
            successModal.classList.remove('active');
            activityForm.reset();
        });
    });
    
    
    activityForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        
        document.querySelectorAll('.error-message').forEach(error => {
            error.classList.remove('show');
        });
        
        
        const name = document.getElementById('activity-name').value.trim();
        const duration = parseInt(document.getElementById('activity-duration').value);
        const calories = parseInt(document.getElementById('activity-calories').value);
        const time = document.getElementById('activity-time').value;
        
        
        let isValid = true;
        
        if (!name) {
            document.getElementById('name-error').classList.add('show');
            isValid = false;
        }
        
        if (!duration || duration <= 0) {
            document.getElementById('duration-error').classList.add('show');
            isValid = false;
        }
        
        if (!calories || calories <= 0) {
            document.getElementById('calories-error').classList.add('show');
            isValid = false;
        }
        
        if (!isValid) return;
        
        
        const newActivity = {
            id: activities.length > 0 ? Math.max(...activities.map(a => a.id)) + 1 : 1,
            name,
            duration,
            calories,
            time
        };
        
        activities.push(newActivity);
        
        
        addActivityModal.classList.remove('active');
        successModal.classList.add('active');
        
        
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        renderActivities(activeFilter);
    });
    
    
    window.addEventListener('click', function(e) {
        if (e.target === addActivityModal) {
            addActivityModal.classList.remove('active');
        }
        if (e.target === successModal) {
            successModal.classList.remove('active');
        }
    });
}


function initializePage() {
    renderActivities();
    setupEventListeners();
}


document.addEventListener('DOMContentLoaded', function() {

    updateClock();
    setInterval(updateClock, 1000);
    
    
    animateCards();
    
  
    initializePage();
});