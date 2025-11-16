
const weeklyData = {
    activities: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        values: [45, 60, 30, 75, 90, 50, 40] // minutes
    },
    calories: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        values: [1800, 2200, 1900, 2400, 2100, 2300, 2000] // calories
    }
};


let activityChart, calorieChart, downloadSummaryBtn, resetDashboardBtn, resetModal, downloadModal;

function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        timeElement.textContent = timeString;
    }
}

function animateCards() {
    const cards = document.querySelectorAll('.animate-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}


function createSampleChart(containerId, data, type) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Container ${containerId} not found`);
        return;
    }

   
    container.innerHTML = '';
    
    const maxValue = Math.max(...data.values);
    console.log(`Max value for ${type}:`, maxValue);
    console.log(`Data values for ${type}:`, data.values);
    
    data.values.forEach((value, index) => {
        
        const percentage = (value / maxValue) * 80;
        
        console.log(`Bar ${index}: value=${value}, percentage=${percentage}%`);
        
     
        let barColor;
        if (type === 'activity') {
            if (value >= 60) barColor = '#4cc9f0';
            else if (value >= 30) barColor = '#f8961e';
            else barColor = '#f72585';
        } else {
            if (value <= 2000) barColor = '#4cc9f0';
            else if (value <= 2300) barColor = '#f8961e';
            else barColor = '#f72585';
        }
        
        const barItem = document.createElement('div');
        barItem.className = 'bar-item';
        barItem.style.display = 'flex';
        barItem.style.flexDirection = 'column';
        barItem.style.alignItems = 'center';
        barItem.style.width = '12%';
        barItem.style.height = '100%';
        barItem.style.justifyContent = 'flex-end';
        
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.width = '70%';
        bar.style.height = `${percentage}%`;
        bar.style.background = barColor;
        bar.style.borderRadius = '6px 6px 0 0';
        bar.style.transition = 'all 0.3s ease';
        bar.style.position = 'relative';
        bar.style.cursor = 'pointer';
        bar.style.minHeight = '10px'; 
        bar.style.maxHeight = '80%';
        
        const barValue = document.createElement('span');
        barValue.className = 'bar-value';
        barValue.textContent = type === 'activity' ? `${value}m` : value;
        barValue.style.position = 'absolute';
        barValue.style.top = '-25px';
        barValue.style.left = '50%';
        barValue.style.transform = 'translateX(-50%)';
        barValue.style.fontSize = '12px';
        barValue.style.fontWeight = '700';
        barValue.style.opacity = '0';
        barValue.style.transition = 'opacity 0.3s ease';
        barValue.style.background = 'rgba(0, 0, 0, 0.8)';
        barValue.style.color = 'white';
        barValue.style.padding = '4px 8px';
        barValue.style.borderRadius = '4px';
        barValue.style.pointerEvents = 'none';
        barValue.style.whiteSpace = 'nowrap';
        
        const barLabel = document.createElement('div');
        barLabel.className = 'bar-label';
        barLabel.textContent = data.labels[index];
        barLabel.style.marginTop = '8px';
        barLabel.style.fontSize = '13px';
        barLabel.style.fontWeight = '600';
        barLabel.style.textAlign = 'center';
        barLabel.style.color = '#333';
        
        bar.appendChild(barValue);
        barItem.appendChild(bar);
        barItem.appendChild(barLabel);
        container.appendChild(barItem);
        
       
        bar.addEventListener('mouseenter', function() {
            this.style.transform = 'scaleY(1.1)';
            this.style.filter = 'brightness(1.2)';
            barValue.style.opacity = '1';
            barValue.style.transform = 'translateX(-50%) translateY(-5px)';
        });
        
        bar.addEventListener('mouseleave', function() {
            this.style.transform = 'scaleY(1)';
            this.style.filter = 'brightness(1)';
            barValue.style.opacity = '0';
            barValue.style.transform = 'translateX(-50%)';
        });
        
    
        setTimeout(() => {
            bar.style.transform = 'scaleY(0)';
            bar.style.opacity = '0';
            setTimeout(() => {
                bar.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
                bar.style.transform = 'scaleY(1)';
                bar.style.opacity = '1';
            }, 50);
        }, index * 100);
    });
}


function addKeyframes() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes growBar {
            from {
                transform: scaleY(0);
                opacity: 0;
            }
            to {
                transform: scaleY(1);
                opacity: 1;
            }
        }
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        @keyframes slideInDown {
            from {
                opacity: 0;
                transform: translateY(-40px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}


function renderCharts() {
    console.log('Rendering charts...');
    createSampleChart('activity-chart', weeklyData.activities, 'activity');
    createSampleChart('calorie-chart', weeklyData.calories, 'calorie');
    console.log('Charts rendered successfully');
}


function updatePerformanceMetrics() {
    const totalActivity = weeklyData.activities.values.reduce((sum, val) => sum + val, 0);
    const avgActivity = Math.round(totalActivity / weeklyData.activities.values.length);
    const performancePercentage = Math.min(Math.round((avgActivity / 60) * 100), 100);
    
    const totalCalories = weeklyData.calories.values.reduce((sum, val) => sum + val, 0);
    const avgCalories = Math.round(totalCalories / weeklyData.calories.values.length);
    const goalCompletion = Math.min(Math.round((2000 / avgCalories) * 100), 100);
    
    
    const performanceElements = document.querySelectorAll('.performance-metrics .metric-large');
    if (performanceElements[0]) {
        const valueElement = performanceElements[0].querySelector('.metric-value');
        const progressElement = performanceElements[0].querySelector('.progress-fill');
        if (valueElement) valueElement.textContent = `${performancePercentage}%`;
        if (progressElement) progressElement.style.width = `${performancePercentage}%`;
    }
    
 
    if (performanceElements[1]) {
        const valueElement = performanceElements[1].querySelector('.metric-value');
        const progressElement = performanceElements[1].querySelector('.progress-fill');
        if (valueElement) valueElement.textContent = `${goalCompletion}%`;
        if (progressElement) progressElement.style.width = `${goalCompletion}%`;
    }
}


function setupEventListeners() {
    
    downloadSummaryBtn = document.getElementById('download-summary');
    if (downloadSummaryBtn) {
        downloadSummaryBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Downloading...';
            this.disabled = true;
            
            setTimeout(() => {
                downloadModal = document.getElementById('download-modal');
                if (downloadModal) {
                    downloadModal.classList.add('active');
                }
                this.innerHTML = '<i class="fas fa-download"></i> Download Summary';
                this.disabled = false;
            }, 1500);
        });
    }
    
  
    resetDashboardBtn = document.getElementById('reset-dashboard');
    if (resetDashboardBtn) {
        resetDashboardBtn.addEventListener('click', function() {
            resetModal = document.getElementById('reset-modal');
            if (resetModal) {
                resetModal.classList.add('active');
            }
        });
    }
    
    
    const cancelResetBtn = document.getElementById('cancel-reset');
    if (cancelResetBtn) {
        cancelResetBtn.addEventListener('click', function() {
            if (resetModal) resetModal.classList.remove('active');
        });
    }
    
    const confirmResetBtn = document.getElementById('confirm-reset');
    if (confirmResetBtn) {
        confirmResetBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Resetting...';
            setTimeout(() => {
                if (resetModal) {
                    const modalContent = resetModal.querySelector('.modal-content');
                    modalContent.innerHTML = `
                        <div class="success-icon">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <h3 class="modal-title text-center">Dashboard Reset!</h3>
                        <p class="text-center">All dashboard data has been successfully reset.</p>
                        <div class="text-center">
                            <button class="btn btn-primary" onclick="location.reload()">Continue</button>
                        </div>
                    `;
                }
            }, 1000);
        });
    }
    
    const closeDownloadModalBtn = document.getElementById('close-download-modal');
    if (closeDownloadModalBtn) {
        closeDownloadModalBtn.addEventListener('click', function() {
            if (downloadModal) downloadModal.classList.remove('active');
        });
    }
    
    
    window.addEventListener('click', function(e) {
        if (resetModal && e.target === resetModal) {
            resetModal.classList.remove('active');
        }
        if (downloadModal && e.target === downloadModal) {
            downloadModal.classList.remove('active');
        }
    });
}


function initializePage() {
    console.log('Initializing insights page...');
    
    
    addKeyframes();
    
    
    renderCharts();
    
  
    updatePerformanceMetrics();
    
    
    setupEventListeners();
    
    console.log('Insights page initialized successfully');
}


document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - starting insights page initialization');
    
   
    updateClock();
    setInterval(updateClock, 1000);
    
 
    animateCards();
    

    initializePage();
});


setTimeout(() => {
    const activityChart = document.getElementById('activity-chart');
    const calorieChart = document.getElementById('calorie-chart');
    
    if (activityChart && activityChart.children.length === 0) {
        console.log('Fallback: Re-rendering activity chart');
        createSampleChart('activity-chart', weeklyData.activities, 'activity');
    }
    
    if (calorieChart && calorieChart.children.length === 0) {
        console.log('Fallback: Re-rendering calorie chart');
        createSampleChart('calorie-chart', weeklyData.calories, 'calorie');
    }
}, 1000);