
let meals = {
    breakfast: [
        { id: 1, name: "Oatmeal with Fruits", calories: 280 },
        { id: 2, name: "Scrambled Eggs", calories: 180 }
    ],
    lunch: [
        { id: 1, name: "Chicken Salad", calories: 350 },
        { id: 2, name: "Quinoa Bowl", calories: 320 }
    ],
    dinner: [
        { id: 1, name: "Grilled Salmon", calories: 420 },
        { id: 2, name: "Vegetable Stir Fry", calories: 280 }
    ]
};


const breakfastItems = document.getElementById('breakfast-items');
const lunchItems = document.getElementById('lunch-items');
const dinnerItems = document.getElementById('dinner-items');
const totalCaloriesEl = document.getElementById('total-calories');
const calorieProgressFill = document.getElementById('calorie-progress-fill');
const calorieProgressText = document.getElementById('calorie-progress-text');
const addMealButtons = document.querySelectorAll('.add-meal-btn');
const addMealModal = document.getElementById('add-meal-modal');
const mealForm = document.getElementById('meal-form');
const mealTypeInput = document.getElementById('meal-type');
const closeModalButtons = document.querySelectorAll('.close-modal');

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


function renderMeals() {
    renderMealSection('breakfast', breakfastItems);
    renderMealSection('lunch', lunchItems);
    renderMealSection('dinner', dinnerItems);
}


function renderMealSection(mealType, container) {
    container.innerHTML = '';
    
    if (meals[mealType].length === 0) {
        container.innerHTML = `
            <div class="no-meals">
                <p>No items added yet</p>
            </div>
        `;
        return;
    }
    
    meals[mealType].forEach(meal => {
        const mealElement = document.createElement('div');
        mealElement.className = 'meal-item fade-in';
        mealElement.innerHTML = `
            <div class="meal-item-info">
                <h4>${meal.name}</h4>
                <p>${meal.calories} calories</p>
            </div>
            <div class="meal-item-actions">
                <span class="meal-item-calories">${meal.calories} kcal</span>
                <button class="delete-meal" data-meal="${mealType}" data-id="${meal.id}">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        container.appendChild(mealElement);
    });
    
    
    container.querySelectorAll('.delete-meal').forEach(button => {
        button.addEventListener('click', function() {
            const mealType = this.getAttribute('data-meal');
            const id = parseInt(this.getAttribute('data-id'));
            deleteMealItem(mealType, id);
        });
    });
}


function deleteMealItem(mealType, id) {
    meals[mealType] = meals[mealType].filter(meal => meal.id !== id);
    renderMealSection(mealType, document.getElementById(`${mealType}-items`));
    updateCalorieSummary();
}


function updateCalorieSummary() {
    const breakfastCalories = meals.breakfast.reduce((sum, meal) => sum + meal.calories, 0);
    const lunchCalories = meals.lunch.reduce((sum, meal) => sum + meal.calories, 0);
    const dinnerCalories = meals.dinner.reduce((sum, meal) => sum + meal.calories, 0);
    
    const totalCalories = breakfastCalories + lunchCalories + dinnerCalories;
    const goalCalories = 2000;
    const percentage = Math.min(Math.round((totalCalories / goalCalories) * 100), 100);
    
    totalCaloriesEl.textContent = totalCalories;
    calorieProgressFill.style.width = `${percentage}%`;
    calorieProgressText.textContent = `${percentage}% of daily goal`;
    
   
    if (percentage > 90) {
        calorieProgressFill.style.background = 'linear-gradient(90deg, var(--danger), var(--warning))';
    } else if (percentage > 70) {
        calorieProgressFill.style.background = 'linear-gradient(90deg, var(--warning), var(--success))';
    } else {
        calorieProgressFill.style.background = 'linear-gradient(90deg, var(--success), var(--primary))';
    }
}


function setupEventListeners() {
    
    addMealButtons.forEach(button => {
        button.addEventListener('click', function() {
            const mealType = this.getAttribute('data-meal');
            mealTypeInput.value = mealType;
            addMealModal.classList.add('active');
        });
    });
    

    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            addMealModal.classList.remove('active');
            mealForm.reset();
        });
    });
    
  
    mealForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
     
        document.querySelectorAll('.error-message').forEach(error => {
            error.classList.remove('show');
        });
        
       
        const mealType = mealTypeInput.value;
        const name = document.getElementById('meal-name').value.trim();
        const calories = parseInt(document.getElementById('meal-calories').value);
        
      
        let isValid = true;
        
        if (!name) {
            document.getElementById('meal-name-error').classList.add('show');
            isValid = false;
        }
        
        if (!calories || calories <= 0) {
            document.getElementById('meal-calories-error').classList.add('show');
            isValid = false;
        }
        
        if (!isValid) return;
        

        const newMeal = {
            id: meals[mealType].length > 0 
                ? Math.max(...meals[mealType].map(m => m.id)) + 1 
                : 1,
            name,
            calories
        };
        
        meals[mealType].push(newMeal);
        
   
        addMealModal.classList.remove('active');
        mealForm.reset();
        
        renderMealSection(mealType, document.getElementById(`${mealType}-items`));
        updateCalorieSummary();
    });
    
 
    window.addEventListener('click', function(e) {
        if (e.target === addMealModal) {
            addMealModal.classList.remove('active');
        }
    });
}


function initializePage() {
    renderMeals();
    updateCalorieSummary();
    setupEventListeners();
}


document.addEventListener('DOMContentLoaded', function() {
    
    updateClock();
    setInterval(updateClock, 1000);
    
    animateCards();
    
    initializePage();
});