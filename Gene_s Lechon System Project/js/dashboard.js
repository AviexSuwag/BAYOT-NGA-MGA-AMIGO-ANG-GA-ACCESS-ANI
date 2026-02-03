// // Mobile Menu Toggle
// document.getElementById('mobileMenuBtn')?.addEventListener('click', function() {
//     document.getElementById('sidebar').classList.toggle('active');
// });

// // Set current date
// function setCurrentDate() {
//     const now = new Date();
//     const options = { day: 'numeric', month: 'numeric', year: 'numeric' };
//     const dateString = now.toLocaleDateString('en-GB', options);
//     const currentDateEl = document.getElementById('currentDate');
//     if (currentDateEl) {
//         currentDateEl.textContent = dateString;
//     }
// }

// // Initialize Sales Trend Chart
// function initSalesChart() {
//     const salesTrendCtx = document.getElementById('salesTrendChart');
//     if (!salesTrendCtx) return;
    
//     return new Chart(salesTrendCtx.getContext('2d'), {
//         type: 'line',
//         data: {
//             labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
//             datasets: [{
//                 label: 'Sales (₱)',
//                 data: [28000, 32000, 35000, 40500],
//                 borderColor: '#c62828',
//                 backgroundColor: 'rgba(198, 40, 40, 0.1)',
//                 borderWidth: 3,
//                 fill: true,
//                 tension: 0.4
//             }]
//         },
//         options: {
//             responsive: true,
//             maintainAspectRatio: false,
//             plugins: {
//                 legend: {
//                     display: false
//                 },
//                 tooltip: {
//                     callbacks: {
//                         label: function(context) {
//                             return `₱${context.parsed.y.toLocaleString()}`;
//                         }
//                     }
//                 }
//             },
//             scales: {
//                 y: {
//                     beginAtZero: true,
//                     ticks: {
//                         callback: function(value) {
//                             return '₱' + value.toLocaleString();
//                         }
//                     },
//                     grid: {
//                         color: 'rgba(0, 0, 0, 0.05)'
//                     }
//                 },
//                 x: {
//                     grid: {
//                         display: false
//                     }
//                 }
//             }
//         }
//     });
// }

// // Initialize Category Performance Chart
// function initCategoryChart() {
//     const categoryCtx = document.getElementById('categoryChart');
//     if (!categoryCtx) return;
    
//     return new Chart(categoryCtx.getContext('2d'), {
//         type: 'doughnut',
//         data: {
//             labels: ['Whole Lechon', 'Lechon Belly', 'Other Products'],
//             datasets: [{
//                 data: [89500, 32000, 14000],
//                 backgroundColor: [
//                     '#c62828',
//                     '#ff9800',
//                     '#4caf50'
//                 ],
//                 borderWidth: 2,
//                 borderColor: '#fff'
//             }]
//         },
//         options: {
//             responsive: true,
//             maintainAspectRatio: false,
//             plugins: {
//                 legend: {
//                     position: 'bottom',
//                     labels: {
//                         padding: 20,
//                         usePointStyle: true,
//                         font: {
//                             size: 12
//                         }
//                     }
//                 },
//                 tooltip: {
//                     callbacks: {
//                         label: function(context) {
//                             const value = context.parsed;
//                             const total = context.dataset.data.reduce((a, b) => a + b, 0);
//                             const percentage = Math.round((value / total) * 100);
//                             return `${context.label}: ₱${value.toLocaleString()} (${percentage}%)`;
//                         }
//                     }
//                 }
//             }
//         }
//     });
// }

// // Time Period Filter
// function setupFilters(salesChart) {
//     const timePeriodSelect = document.getElementById('timePeriod');
//     if (timePeriodSelect && salesChart) {
//         timePeriodSelect.addEventListener('change', function() {
//             const period = this.value;
//             let newLabels = [];
//             let newData = [];
            
//             switch(period) {
//                 case 'Daily':
//                     newLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
//                     newData = [5200, 6800, 7500, 8200, 7800, 9500, 6500];
//                     break;
//                 case 'Weekly':
//                     newLabels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
//                     newData = [28000, 32000, 35000, 40500];
//                     break;
//                 case 'Monthly':
//                     newLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
//                     newData = [125000, 118000, 132000, 145000, 128000, 135500];
//                     break;
//                 case 'Yearly':
//                     newLabels = ['2021', '2022', '2023', '2024', '2025'];
//                     newData = [980000, 1120000, 1250000, 1380000, 1420000];
//                     break;
//             }
            
//             salesChart.data.labels = newLabels;
//             salesChart.data.datasets[0].data = newData;
//             salesChart.update();
            
//             updateMetrics(period);
//         });
//     }
    
//     // Category Filter
//     const categoryFilter = document.getElementById('categoryFilter');
//     if (categoryFilter) {
//         categoryFilter.addEventListener('change', function() {
//             const category = this.value;
//             alert(`Filtering by ${category}. In a real application, this would update the charts with filtered data.`);
//         });
//     }
// }

// // Update metrics based on time period
// function updateMetrics(period) {
//     const metricValues = document.querySelectorAll('.metric-content .value');
    
//     if (metricValues.length === 0) return;
    
//     switch(period) {
//         case 'Daily':
//             metricValues[0].textContent = '₱69,000.00';
//             metricValues[1].textContent = '₱69,000.00';
//             metricValues[2].textContent = '₱8,000.00';
//             metricValues[3].textContent = '30';
//             break;
//         case 'Weekly':
//             metricValues[0].textContent = '₱135,500.00';
//             metricValues[1].textContent = '₱33,875.00';
//             metricValues[2].textContent = '₱8,500.00';
//             metricValues[3].textContent = '30';
//             break;
//         case 'Monthly':
//             metricValues[0].textContent = '₱135,500.00';
//             metricValues[1].textContent = '₱4,516.67';
//             metricValues[2].textContent = '₱8,500.00';
//             metricValues[3].textContent = '30';
//             break;
//         case 'Yearly':
//             metricValues[0].textContent = '₱1,420,000.00';
//             metricValues[1].textContent = '₱3,890.41';
//             metricValues[2].textContent = '₱12,000.00';
//             metricValues[3].textContent = '365';
//             break;
//     }
// }

// // Initialize dashboard
// document.addEventListener('DOMContentLoaded', function() {
//     setCurrentDate();
    
//     const salesChart = initSalesChart();
//     initCategoryChart();
    
//     if (salesChart) {
//         setupFilters(salesChart);
//     }
    
//     // Add hover effects to hour blocks
//     document.querySelectorAll('.hour-block').forEach(block => {
//         block.addEventListener('mouseenter', function() {
//             if (!this.classList.contains('peak') && !this.classList.contains('busy')) {
//                 this.style.backgroundColor = '#e0e0e0';
//                 this.style.transform = 'translateY(-3px)';
//             }
//         });
        
//         block.addEventListener('mouseleave', function() {
//             if (!this.classList.contains('peak') && !this.classList.contains('busy')) {
//                 this.style.backgroundColor = '';
//                 this.style.transform = '';
//             }
//         });
//     });
// });







// document.addEventListener('DOMContentLoaded', function() {
//     // Initialize Date
//     const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
//     document.getElementById('currentDate').textContent = new Date().toLocaleDateString('en-US', dateOptions);

//     // Initialize Charts
//     initDashboard();
// });

// let salesChart;
// let categoryChart;
// let peakHoursChart;

// // --- DATA STORE (Mock Data for different periods) ---
// const dashboardData = {
//     daily: {
//         salesLabels: ['8am', '10am', '12pm', '2pm', '4pm', '6pm', '8pm'],
//         salesData: [1200, 2500, 4800, 6500, 8500, 7200, 3800],
//         total: '₱34,500',
//         transactions: '124'
//     },
//     weekly: {
//         salesLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
//         salesData: [15000, 18000, 16500, 22000, 35000, 42000, 38000],
//         total: '₱186,500',
//         transactions: '450'
//     },
//     monthly: {
//         salesLabels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
//         salesData: [125000, 142000, 138000, 165000],
//         total: '₱570,000',
//         transactions: '1,820'
//     },
//     yearly: {
//         salesLabels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
//         salesData: [450000, 520000, 480000, 600000, 750000, 800000, 720000, 680000, 710000, 850000, 920000, 1200000],
//         total: '₱8.5M',
//         transactions: '24k'
//     }
// };

// function initDashboard() {
//     // 1. SALES TREND CHART (Area/Line)
//     const ctxTrend = document.getElementById('salesTrendChart').getContext('2d');
    
//     // Gradient
//     const gradientTrend = ctxTrend.createLinearGradient(0, 0, 0, 400);
//     gradientTrend.addColorStop(0, 'rgba(255, 78, 0, 0.4)'); 
//     gradientTrend.addColorStop(1, 'rgba(255, 78, 0, 0.0)');

//     salesChart = new Chart(ctxTrend, {
//         type: 'line',
//         data: {
//             labels: dashboardData.weekly.salesLabels,
//             datasets: [{
//                 label: 'Revenue',
//                 data: dashboardData.weekly.salesData,
//                 borderColor: '#ff4e00',
//                 backgroundColor: gradientTrend,
//                 borderWidth: 3,
//                 pointBackgroundColor: '#fff',
//                 pointBorderColor: '#ff4e00',
//                 pointRadius: 4,
//                 pointHoverRadius: 6,
//                 fill: true,
//                 tension: 0.4
//             }]
//         },
//         options: {
//             responsive: true,
//             maintainAspectRatio: false,
//             plugins: { legend: { display: false }, tooltip: { backgroundColor: '#1a2b4c', padding: 12, cornerRadius: 8 } },
//             scales: {
//                 x: { grid: { display: false }, ticks: { font: { family: 'Poppins' } } },
//                 y: { grid: { borderDash: [5, 5], color: '#f0f0f0' }, beginAtZero: true, ticks: { font: { family: 'Poppins' } } }
//             },
//             animation: { duration: 2000, easing: 'easeOutQuart' }
//         }
//     });

//     // 2. CATEGORY CHART (Horizontal Bar)
//     const ctxCat = document.getElementById('categoryChart').getContext('2d');
//     const gradientCat = ctxCat.createLinearGradient(0, 0, 400, 0);
//     gradientCat.addColorStop(0, '#ffc400');
//     gradientCat.addColorStop(1, '#ff4e00');

//     categoryChart = new Chart(ctxCat, {
//         type: 'bar',
//         data: {
//             labels: ['Whole Lechon', 'Lechon Belly', 'Other'],
//             datasets: [{
//                 label: 'Sales',
//                 data: [89500, 32000, 14000],
//                 backgroundColor: [gradientCat, '#ffc400', '#4caf50'],
//                 borderRadius: 20,
//                 barThickness: 25
//             }]
//         },
//         options: {
//             indexAxis: 'y',
//             responsive: true,
//             maintainAspectRatio: false,
//             plugins: { legend: { display: false } },
//             scales: {
//                 x: { display: false },
//                 y: { grid: { display: false }, ticks: { font: { weight: '600', family: 'Poppins' } } }
//             },
//             animation: { duration: 1500, easing: 'easeOutBounce', delay: (ctx) => ctx.dataIndex * 200 }
//         }
//     });

//     // 3. PEAK HOURS CHART (Vertical Bar)
//     const ctxPeak = document.getElementById('peakHoursChart').getContext('2d');
    
//     // Full day data
//     const peakLabels = ['8am', '9am', '10am', '11am', '12pm', '1pm', '2pm', '3pm', '4pm', '5pm', '6pm', '7pm', '8pm', '9pm', '10pm'];
//     const peakData = [1200, 1500, 2500, 3200, 4800, 4500, 6500, 5500, 8500, 6200, 7200, 5800, 3800, 2200, 1000];
    
//     // Highlight colors
//     const peakColors = peakData.map(val => val >= 6000 ? '#ff4e00' : '#ffe0b2');

//     peakHoursChart = new Chart(ctxPeak, {
//         type: 'bar',
//         data: {
//             labels: peakLabels,
//             datasets: [{
//                 data: peakData,
//                 backgroundColor: peakColors,
//                 borderRadius: 6,
//                 borderSkipped: false
//             }]
//         },
//         options: {
//             responsive: true,
//             maintainAspectRatio: false,
//             plugins: { legend: { display: false }, tooltip: { backgroundColor: '#1a2b4c', callbacks: { label: (c) => '₱' + c.raw } } },
//             scales: {
//                 x: { grid: { display: false }, ticks: { font: { size: 10 } } },
//                 y: { display: false }
//             },
//             animation: { duration: 1500, delay: (ctx) => ctx.dataIndex * 50 }
//         }
//     });
// }

// // Function called by the HTML <select onchange="updateSalesChart(this.value)">
// window.updateSalesChart = function(period) {
//     const data = dashboardData[period];
    
//     if (salesChart && data) {
//         // Update Chart Data
//         salesChart.data.labels = data.salesLabels;
//         salesChart.data.datasets[0].data = data.salesData;
//         salesChart.update();

//         // Optional: Update Stat Cards text if you had IDs on them
//         // document.getElementById('totalSalesValue').innerText = data.total;
//     }
// };































// js/dashboard.js

// 1. IMPORT 'db' FROM YOUR NEW FILE
// import { db } from './firebase.js';

// // 2. IMPORT FIRESTORE FUNCTIONS
// import { 
//     collection, 
//     query, 
//     onSnapshot, 
//     orderBy 
// } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// // Global Chart Instances
// let salesChart;
// let categoryChart;
// let peakHoursChart;

// document.addEventListener('DOMContentLoaded', function() {
//     // Set Date
//     const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
//     const dateEl = document.getElementById('currentDate');
//     if(dateEl) dateEl.textContent = new Date().toLocaleDateString('en-US', dateOptions);

//     // Initialize UI (Charts start empty)
//     initCharts();

//     // Start Listening to Firebase Data
//     listenToRealtimeData();
// });

// function initCharts() {
//     // A. SALES TREND CHART
//     const trendEl = document.getElementById('salesTrendChart');
//     if (trendEl) {
//         const ctxTrend = trendEl.getContext('2d');
//         const gradientTrend = ctxTrend.createLinearGradient(0, 0, 0, 400);
//         gradientTrend.addColorStop(0, 'rgba(255, 78, 0, 0.4)'); 
//         gradientTrend.addColorStop(1, 'rgba(255, 78, 0, 0.0)');

//         salesChart = new Chart(ctxTrend, {
//             type: 'line',
//             data: {
//                 labels: [], 
//                 datasets: [{
//                     label: 'Revenue',
//                     data: [],
//                     borderColor: '#ff4e00',
//                     backgroundColor: gradientTrend,
//                     borderWidth: 3,
//                     pointBackgroundColor: '#fff',
//                     pointBorderColor: '#ff4e00',
//                     pointRadius: 4,
//                     fill: true,
//                     tension: 0.4
//                 }]
//             },
//             options: {
//                 responsive: true,
//                 maintainAspectRatio: false,
//                 plugins: { legend: { display: false }, tooltip: { backgroundColor: '#1a2b4c', padding: 12, cornerRadius: 8 } },
//                 scales: {
//                     x: { grid: { display: false }, ticks: { font: { family: 'Poppins' } } },
//                     y: { grid: { borderDash: [5, 5], color: '#f0f0f0' }, beginAtZero: true, ticks: { callback: (v) => '₱' + v } }
//                 },
//                 animation: { duration: 1000 }
//             }
//         });
//     }

//     // B. CATEGORY CHART
//     const catEl = document.getElementById('categoryChart');
//     if (catEl) {
//         const ctxCat = catEl.getContext('2d');
//         const gradientCat = ctxCat.createLinearGradient(0, 0, 400, 0);
//         gradientCat.addColorStop(0, '#ffc400');
//         gradientCat.addColorStop(1, '#ff4e00');

//         categoryChart = new Chart(ctxCat, {
//             type: 'bar',
//             data: {
//                 labels: [], 
//                 datasets: [{
//                     label: 'Sales',
//                     data: [],
//                     backgroundColor: [gradientCat, '#ffc400', '#4caf50'],
//                     borderRadius: 20,
//                     barThickness: 25
//                 }]
//             },
//             options: {
//                 indexAxis: 'y',
//                 responsive: true,
//                 maintainAspectRatio: false,
//                 plugins: { legend: { display: false } },
//                 scales: {
//                     x: { display: false },
//                     y: { grid: { display: false }, ticks: { font: { weight: '600', family: 'Poppins' } } }
//                 }
//             }
//         });
//     }

//     // C. PEAK HOURS CHART
//     const peakEl = document.getElementById('peakHoursChart');
//     if (peakEl) {
//         const ctxPeak = peakEl.getContext('2d');
        
//         peakHoursChart = new Chart(ctxPeak, {
//             type: 'bar',
//             data: {
//                 labels: ['8am', '9am', '10am', '11am', '12pm', '1pm', '2pm', '3pm', '4pm', '5pm', '6pm', '7pm', '8pm', '9pm', '10pm'],
//                 datasets: [{
//                     data: Array(15).fill(0), // Init with zeros
//                     backgroundColor: '#ff4e00',
//                     borderRadius: 6,
//                     borderSkipped: false
//                 }]
//             },
//             options: {
//                 responsive: true,
//                 maintainAspectRatio: false,
//                 plugins: { legend: { display: false } },
//                 scales: {
//                     x: { grid: { display: false }, ticks: { font: { size: 10 } } },
//                     y: { display: false }
//                 }
//             }
//         });
//     }
// }

// // --- FIREBASE DATA HANDLER ---

// function listenToRealtimeData() {
//     // Connects to 'transactions' collection. 
//     // Ensure your Firestore collection is actually named "transactions"
//     const q = query(collection(db, "transactions"), orderBy("date", "desc"));

//     onSnapshot(q, (snapshot) => {
//         let totalSales = 0;
//         let transactionCount = 0;
//         let highestSale = 0;
//         let highestSaleDate = "";

//         const salesByDate = {}; 
//         const categoryCounts = {};
        
//         snapshot.forEach((doc) => {
//             const data = doc.data();
//             // Handle number conversion safely
//             const amount = parseFloat(data.totalAmount || data.amount || 0); 
            
//             // Handle Timestamp to Date conversion safely
//             let dateObj = new Date();
//             if (data.date && typeof data.date.toDate === 'function') {
//                 dateObj = data.date.toDate();
//             } else if (data.date) {
//                 dateObj = new Date(data.date);
//             }
            
//             const dateStr = dateObj.toLocaleDateString();

//             // 1. Stats Calculation
//             totalSales += amount;
//             transactionCount++;
            
//             if (amount > highestSale) {
//                 highestSale = amount;
//                 highestSaleDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
//             }

//             // 2. Prep Sales Trend Data
//             if (!salesByDate[dateStr]) salesByDate[dateStr] = 0;
//             salesByDate[dateStr] += amount;

//             // 3. Prep Category Data
//             const cat = data.category || "General";
//             if (!categoryCounts[cat]) categoryCounts[cat] = 0;
//             categoryCounts[cat] += amount;
//         });

//         // UPDATE UI CARDS
//         updateStatCard("stat-transactions", transactionCount);
//         updateStatCard("stat-total-sales", "₱" + totalSales.toLocaleString());
//         updateStatCard("stat-high-sale", "₱" + highestSale.toLocaleString());
        
//         const highSaleDateEl = document.getElementById("stat-high-sale-date");
//         if(highSaleDateEl) highSaleDateEl.innerText = highestSaleDate || "--";
        
//         // Calculate Avg Daily Sales
//         const uniqueDays = Object.keys(salesByDate).length || 1;
//         const avgSales = totalSales / uniqueDays;
//         updateStatCard("stat-avg-sales", "₱" + avgSales.toLocaleString(undefined, {maximumFractionDigits: 0}));

//         // UPDATE CHARTS
//         updateSalesChartUI(salesByDate);
//         updateCategoryChartUI(categoryCounts);
        
//         console.log("Dashboard updated from Firebase!");
//     });
// }

// function updateStatCard(id, value) {
//     const el = document.getElementById(id);
//     if(el) el.innerText = value;
// }

// // Helper to update Sales Chart
// function updateSalesChartUI(salesDataObj) {
//     if(!salesChart) return;
    
//     // Sort dates
//     const sortedDates = Object.keys(salesDataObj).sort((a,b) => new Date(a) - new Date(b));
//     // Limit to last 7 entries for cleaner view
//     const recentDates = sortedDates.slice(-7); 
//     const recentValues = recentDates.map(d => salesDataObj[d]);

//     salesChart.data.labels = recentDates;
//     salesChart.data.datasets[0].data = recentValues;
//     salesChart.update();
// }

// // Helper to update Category Chart
// function updateCategoryChartUI(catDataObj) {
//     if(!categoryChart) return;

//     const labels = Object.keys(catDataObj);
//     const data = Object.values(catDataObj);

//     categoryChart.data.labels = labels;
//     categoryChart.data.datasets[0].data = data;
//     categoryChart.update();
// }

// // Window function for HTML OnChange events
// window.updateSalesChart = function(period) {
//     console.log("Filter changed to: " + period);
//     // TODO: Add specific filtering logic here if needed
// };

































// import { 
//     db, collection, query, orderBy, onSnapshot, getDocs 
// } from './firebase.js';

// let salesChart = null;
// let categoryChart = null;
// let peakHoursChart = null;
// let productCategoryMap = {}; 

// document.addEventListener('DOMContentLoaded', async () => {
//     const dateEl = document.getElementById('currentDate');
//     if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

//     // Dark Mode Init
//     initDarkMode();

//     setupProfileDropdown();
//     initCharts();
//     await loadProductCategories();

//     const q = query(collection(db, "transactions"), orderBy("date", "asc"));
//     onSnapshot(q, (snapshot) => {
//         const transactions = [];
//         snapshot.forEach((doc) => {
//             const data = doc.data();
//             if (data.date && data.date.toDate) data.date = data.date.toDate();
//             else if (data.date) data.date = new Date(data.date);
//             transactions.push(data);
//         });
//         updateDashboard(transactions);
//     });
// });

// // --- DARK MODE LOGIC ---
// function initDarkMode() {
//     const toggle = document.getElementById('darkModeSwitch');
//     const savedTheme = localStorage.getItem('theme');

//     if (savedTheme === 'dark') {
//         document.body.classList.add('dark-mode');
//         if (toggle) toggle.checked = true;
//     }

//     if (toggle) {
//         toggle.addEventListener('change', (e) => {
//             if (e.target.checked) {
//                 document.body.classList.add('dark-mode');
//                 localStorage.setItem('theme', 'dark');
//             } else {
//                 document.body.classList.remove('dark-mode');
//                 localStorage.setItem('theme', 'light');
//             }
//         });
//     }
// }

// // --- MODAL FUNCTIONS ---

// window.openProfileModal = function() {
//     document.getElementById('profileModal').style.display = 'flex';
// };

// window.openSettingsModal = function() {
//     document.getElementById('settingsModal').style.display = 'flex';
// };

// window.confirmLogout = function() {
//     document.getElementById('logoutModal').style.display = 'flex';
// };

// window.closeModals = function() {
//     document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
// };

// window.saveSettings = function() {
//     showToast("Settings saved successfully!");
//     window.closeModals();
// };

// window.performLogout = function() {
//     window.location.href = 'index.html';
// };

// window.onclick = function(event) {
//     if (event.target.classList.contains('modal')) {
//         window.closeModals();
//     }
// };

// // --- DATA LOGIC ---

// async function loadProductCategories() {
//     try {
//         const catSnapshot = await getDocs(collection(db, "categories"));
//         const catNameMap = {};
//         catSnapshot.forEach(doc => {
//             const d = doc.data();
//             catNameMap[d.id] = d.name;
//         });

//         const prodSnapshot = await getDocs(collection(db, "products"));
//         prodSnapshot.forEach(doc => {
//             const d = doc.data();
//             const catName = catNameMap[d.category] || d.category || "General";
//             productCategoryMap[doc.id] = catName;
//             productCategoryMap[d.name] = catName; 
//         });
//     } catch (e) {
//         console.error("Error mapping categories:", e);
//     }
// }

// function updateDashboard(data) {
//     let totalSales = 0;
//     let totalOrders = 0;
    
//     const salesByDate = {};
//     const categoryCounts = {};
//     const hoursCounts = new Array(24).fill(0);

//     data.forEach(t => {
//         if(t.status && (t.status.toLowerCase() === 'cancelled' || t.status.toLowerCase() === 'void')) return;

//         const amount = parseFloat(t.totalAmount || 0);
//         totalSales += amount;
//         totalOrders++;

//         const dateKey = t.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
//         salesByDate[dateKey] = (salesByDate[dateKey] || 0) + amount;

//         if(t.items && Array.isArray(t.items)) {
//             t.items.forEach(item => {
//                 let catName = productCategoryMap[item.id] || productCategoryMap[item.name] || "Others";
//                 categoryCounts[catName] = (categoryCounts[catName] || 0) + (item.qty || 1);
//             });
//         }

//         const hour = t.date.getHours();
//         hoursCounts[hour]++;
//     });

//     document.getElementById('stat-total-sales').innerText = '₱' + totalSales.toLocaleString(undefined, {minimumFractionDigits: 2});
//     document.getElementById('stat-total-orders').innerText = totalOrders;
//     const avg = totalOrders > 0 ? totalSales / totalOrders : 0;
//     document.getElementById('stat-avg-sales').innerText = '₱' + avg.toLocaleString(undefined, {minimumFractionDigits: 2});

//     updateSalesChart(salesByDate);
//     updateCategoryChart(categoryCounts);
//     updatePeakHoursChart(hoursCounts);
// }

// // --- CHARTS ---

// function initCharts() {
//     // Sales Trend (Bar)
//     const ctxSales = document.getElementById('salesTrendChart').getContext('2d');
//     const gradientSales = ctxSales.createLinearGradient(0, 0, 0, 300);
//     gradientSales.addColorStop(0, '#ff4e00');        
//     gradientSales.addColorStop(1, 'rgba(255, 78, 0, 0.3)'); 

//     salesChart = new Chart(ctxSales, {
//         type: 'bar',
//         data: { labels: [], datasets: [{ 
//             label: 'Revenue', 
//             data: [], 
//             backgroundColor: gradientSales,
//             borderRadius: 6,
//             barThickness: 30,
//             hoverBackgroundColor: '#e64a19'
//         }]},
//         options: {
//             responsive: true, maintainAspectRatio: false,
//             plugins: { legend: { display: false } },
//             scales: {
//                 y: { beginAtZero: true, grid: { borderDash: [5,5], color: '#e0e0e0' } },
//                 x: { grid: { display: false } }
//             }
//         }
//     });

//     // Categories (Doughnut)
//     const ctxCat = document.getElementById('categoryChart').getContext('2d');
//     categoryChart = new Chart(ctxCat, {
//         type: 'doughnut',
//         data: {
//             labels: [],
//             datasets: [{
//                 data: [],
//                 backgroundColor: ['#ff4e00', '#ffc400', '#2e7d32', '#2196f3', '#9c27b0', '#607d8b'],
//                 borderWidth: 0,
//                 hoverOffset: 8
//             }]
//         },
//         options: {
//             responsive: true, maintainAspectRatio: false,
//             plugins: { legend: { position: 'right', labels: { usePointStyle: true, boxWidth: 8, font: {family: 'Poppins'} } } },
//             cutout: '70%'
//         }
//     });

//     // Peak Hours (Bar)
//     const ctxHours = document.getElementById('peakHoursChart').getContext('2d');
//     const gradientHours = ctxHours.createLinearGradient(0, 0, 0, 300);
//     gradientHours.addColorStop(0, '#1a2b4c'); 
//     gradientHours.addColorStop(1, '#3949ab');

//     peakHoursChart = new Chart(ctxHours, {
//         type: 'bar',
//         data: { labels: [], datasets: [{ 
//             label: 'Transactions', 
//             data: [], 
//             backgroundColor: gradientHours, 
//             borderRadius: 4,
//             barThickness: 15
//         }]},
//         options: {
//             responsive: true, maintainAspectRatio: false,
//             plugins: { legend: { display: false } },
//             scales: {
//                 y: { beginAtZero: true, grid: { display: false } },
//                 x: { grid: { display: false } }
//             }
//         }
//     });
// }

// function updateSalesChart(salesMap) {
//     const dates = Object.keys(salesMap); 
//     const recentDates = dates.slice(-7);
//     const values = recentDates.map(d => salesMap[d]);

//     salesChart.data.labels = recentDates;
//     salesChart.data.datasets[0].data = values;
//     salesChart.update();
// }

// function updateCategoryChart(catMap) {
//     const sorted = Object.entries(catMap).sort((a,b) => b[1] - a[1]);
//     let labels = [], values = [];
//     if (sorted.length <= 5) {
//         labels = sorted.map(s => s[0]);
//         values = sorted.map(s => s[1]);
//     } else {
//         const top5 = sorted.slice(0, 5);
//         labels = top5.map(s => s[0]);
//         values = top5.map(s => s[1]);
//         const others = sorted.slice(5).reduce((acc, curr) => acc + curr[1], 0);
//         labels.push('Others');
//         values.push(others);
//     }
//     categoryChart.data.labels = labels;
//     categoryChart.data.datasets[0].data = values;
//     categoryChart.update();
// }

// function updatePeakHoursChart(hoursArr) {
//     const labels = [];
//     const data = [];
//     for(let i=8; i<=22; i++) {
//         const h = i > 12 ? (i-12)+'PM' : (i === 12 ? '12PM' : i+'AM');
//         labels.push(h);
//         data.push(hoursArr[i]);
//     }
//     peakHoursChart.data.labels = labels;
//     peakHoursChart.data.datasets[0].data = data;
//     peakHoursChart.update();
// }

// function setupProfileDropdown() {
//     const profile = document.querySelector('.user-profile');
//     if(!profile) return;
//     profile.addEventListener('click', (e) => {
//         e.stopPropagation();
//         profile.classList.toggle('active');
//     });
//     document.addEventListener('click', () => {
//         profile.classList.remove('active');
//     });
// }

// function showToast(message, type = 'success') {
//     const container = document.getElementById('toast-container');
//     const toast = document.createElement('div');
//     toast.className = `toast ${type}`;
//     const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
//     toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
//     container.appendChild(toast);
//     setTimeout(() => {
//         toast.style.opacity = '0';
//         toast.style.transform = 'translateX(100%)';
//         setTimeout(() => toast.remove(), 300);
//     }, 3000);
// }







// js/dashboard.js

// We do NOT use imports here anymore. 
// We use the global 'firebase' object from auth.js







// let salesChart = null;
// let categoryChart = null;
// let peakHoursChart = null;
// let productCategoryMap = {}; 

// document.addEventListener('DOMContentLoaded', async () => {
//     // 1. Set Date
//     const dateEl = document.getElementById('currentDate');
//     if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

//     // 2. Init UI
//     initDarkMode();
//     setupProfileDropdown();
    
//     // 3. Init Data
//     initCharts();
//     await loadProductCategories();

//     // 4. Listen for Realtime Transactions (Using Global Firebase)
//     const db = firebase.firestore();
    
//     // Equivalent to: query(collection(db, "transactions"), orderBy("date", "asc"))
//     db.collection("transactions").orderBy("date", "asc")
//         .onSnapshot((snapshot) => {
//             const transactions = [];
//             snapshot.forEach((doc) => {
//                 const data = doc.data();
//                 // Fix Date Object
//                 if (data.date && data.date.toDate) data.date = data.date.toDate();
//                 else if (data.date) data.date = new Date(data.date);
//                 transactions.push(data);
//             });
//             updateDashboard(transactions);
//         }, (error) => {
//             console.error("Error getting transactions:", error);
//         });
        
//     // 5. Update Profile Name
//     const username = localStorage.getItem('username');
//     const role = localStorage.getItem('role');
//     if(username) document.getElementById('display-name').innerText = username;
//     if(role) document.getElementById('display-role').innerText = role.toUpperCase();
// });

// // --- UI FUNCTIONS ---

// window.openProfileModal = function() {
//     document.getElementById('profileModal').style.display = 'flex';
// };

// window.openSettingsModal = function() {
//     document.getElementById('settingsModal').style.display = 'flex';
// };

// window.confirmLogout = function() {
//     document.getElementById('logoutModal').style.display = 'flex';
// };

// window.closeModals = function() {
//     document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
// };

// window.saveSettings = function() {
//     const toggle = document.getElementById('darkModeSwitch');
//     if (toggle) {
//         if (toggle.checked) {
//             document.body.classList.add('dark-mode');
//             localStorage.setItem('theme', 'dark');
//         } else {
//             document.body.classList.remove('dark-mode');
//             localStorage.setItem('theme', 'light');
//         }
//     }
//     showToast("Settings saved successfully!");
//     window.closeModals();
// };

// window.onclick = function(event) {
//     if (event.target.classList.contains('modal')) {
//         window.closeModals();
//     }
// };

// // --- DATA FUNCTIONS ---

// async function loadProductCategories() {
//     try {
//         const db = firebase.firestore();
//         const catSnapshot = await db.collection("categories").get();
//         const catNameMap = {};
//         catSnapshot.forEach(doc => {
//             const d = doc.data();
//             catNameMap[d.id] = d.name;
//         });

//         const prodSnapshot = await db.collection("products").get();
//         prodSnapshot.forEach(doc => {
//             const d = doc.data();
//             const catName = catNameMap[d.category] || d.category || "General";
//             productCategoryMap[doc.id] = catName;
//             productCategoryMap[d.name] = catName; 
//         });
//     } catch (e) {
//         console.error("Error mapping categories:", e);
//     }
// }

// function updateDashboard(data) {
//     let totalSales = 0;
//     let totalOrders = 0;
    
//     const salesByDate = {};
//     const categoryCounts = {};
//     const hoursCounts = new Array(24).fill(0);

//     data.forEach(t => {
//         if(t.status && (t.status.toLowerCase() === 'cancelled' || t.status.toLowerCase() === 'void')) return;

//         const amount = parseFloat(t.totalAmount || 0);
//         totalSales += amount;
//         totalOrders++;

//         const dateKey = t.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
//         salesByDate[dateKey] = (salesByDate[dateKey] || 0) + amount;

//         if(t.items && Array.isArray(t.items)) {
//             t.items.forEach(item => {
//                 let catName = productCategoryMap[item.id] || productCategoryMap[item.name] || "Others";
//                 categoryCounts[catName] = (categoryCounts[catName] || 0) + (item.qty || 1);
//             });
//         }

//         const hour = t.date.getHours();
//         hoursCounts[hour]++;
//     });

//     document.getElementById('stat-total-sales').innerText = '₱' + totalSales.toLocaleString(undefined, {minimumFractionDigits: 2});
//     document.getElementById('stat-total-orders').innerText = totalOrders;
//     const avg = totalOrders > 0 ? totalSales / totalOrders : 0;
//     document.getElementById('stat-avg-sales').innerText = '₱' + avg.toLocaleString(undefined, {minimumFractionDigits: 2});

//     updateSalesChart(salesByDate);
//     updateCategoryChart(categoryCounts);
//     updatePeakHoursChart(hoursCounts);
// }

// function initDarkMode() {
//     const toggle = document.getElementById('darkModeSwitch');
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//         document.body.classList.add('dark-mode');
//         if(toggle) toggle.checked = true;
//     }
    
//     // Add event listener to toggle if it exists
//     if(toggle) {
//         toggle.addEventListener('change', (e) => {
//             if(e.target.checked) {
//                 document.body.classList.add('dark-mode');
//                 localStorage.setItem('theme', 'dark');
//             } else {
//                 document.body.classList.remove('dark-mode');
//                 localStorage.setItem('theme', 'light');
//             }
//         });
//     }
// }

// function setupProfileDropdown() {
//     const profile = document.querySelector('.user-profile');
//     if(!profile) return;
//     profile.addEventListener('click', (e) => {
//         e.stopPropagation();
//         profile.classList.toggle('active');
//     });
//     document.addEventListener('click', () => {
//         profile.classList.remove('active');
//     });
// }

// function showToast(message) {
//     const container = document.getElementById('toast-container');
//     const toast = document.createElement('div');
//     toast.className = `toast success`;
//     toast.innerHTML = `<i class="fas fa-check-circle"></i><span>${message}</span>`;
//     container.appendChild(toast);
//     setTimeout(() => {
//         toast.remove();
//     }, 3000);
// }

// // --- CHARTS ---

// function initCharts() {
//     // Sales Trend
//     const ctxSales = document.getElementById('salesTrendChart').getContext('2d');
//     const gradientSales = ctxSales.createLinearGradient(0, 0, 0, 300);
//     gradientSales.addColorStop(0, '#ff4e00');        
//     gradientSales.addColorStop(1, 'rgba(255, 78, 0, 0.3)'); 

//     salesChart = new Chart(ctxSales, {
//         type: 'bar',
//         data: { labels: [], datasets: [{ label: 'Revenue', data: [], backgroundColor: gradientSales, borderRadius: 6, barThickness: 30 }]},
//         options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { borderDash: [5,5] }}, x: { grid: { display: false } } }}
//     });

//     // Categories
//     const ctxCat = document.getElementById('categoryChart').getContext('2d');
//     categoryChart = new Chart(ctxCat, {
//         type: 'doughnut',
//         data: { labels: [], datasets: [{ data: [], backgroundColor: ['#ff4e00', '#ffc400', '#2e7d32', '#2196f3', '#9c27b0', '#607d8b'], borderWidth: 0 }]},
//         options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right' } }, cutout: '70%' }
//     });

//     // Peak Hours
//     const ctxHours = document.getElementById('peakHoursChart').getContext('2d');
//     peakHoursChart = new Chart(ctxHours, {
//         type: 'bar',
//         data: { labels: [], datasets: [{ label: 'Transactions', data: [], backgroundColor: '#1a2b4c', borderRadius: 4 }]},
//         options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { display: false } }}
//     });
// }

// function updateSalesChart(salesMap) {
//     const dates = Object.keys(salesMap).slice(-7);
//     const values = dates.map(d => salesMap[d]);
//     salesChart.data.labels = dates;
//     salesChart.data.datasets[0].data = values;
//     salesChart.update();
// }

// function updateCategoryChart(catMap) {
//     const sorted = Object.entries(catMap).sort((a,b) => b[1] - a[1]).slice(0, 6);
//     categoryChart.data.labels = sorted.map(s => s[0]);
//     categoryChart.data.datasets[0].data = sorted.map(s => s[1]);
//     categoryChart.update();
// }

// function updatePeakHoursChart(hoursArr) {
//     const labels = [], data = [];
//     for(let i=8; i<=22; i++) {
//         labels.push(i > 12 ? (i-12)+'PM' : i+'AM');
//         data.push(hoursArr[i]);
//     }
//     peakHoursChart.data.labels = labels;
//     peakHoursChart.data.datasets[0].data = data;
//     peakHoursChart.update();
// }








// js/dashboard.js
import { 
    db, collection, query, orderBy, onSnapshot, getDocs, auth 
} from './firebase.js';
import { signOut } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

let salesChart = null;
let categoryChart = null;
let peakHoursChart = null;
let productCategoryMap = {}; 

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Set Date
    const dateEl = document.getElementById('currentDate');
    if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    // 2. Init UI
    initDarkMode();
    setupProfileDropdown();
    
    // 3. Init Data
    initCharts();
    await loadProductCategories();

    // 4. Listen for Realtime Transactions (Modern Syntax)
    const q = query(collection(db, "transactions"), orderBy("date", "asc"));
    
    onSnapshot(q, (snapshot) => {
        const transactions = [];
        snapshot.forEach((doc) => {
            const data = doc.data();
            // Fix Date Object
            if (data.date && data.date.toDate) data.date = data.date.toDate();
            else if (data.date) data.date = new Date(data.date);
            transactions.push(data);
        });
        updateDashboard(transactions);
    }, (error) => {
        console.error("Error getting transactions:", error);
    });
        
    // 5. Update Profile Name
    const username = localStorage.getItem('userName') || 'Administrator';
    const role = localStorage.getItem('userRole') || 'Admin';
    if(username) document.getElementById('display-name').innerText = username;
    if(role) document.getElementById('display-role').innerText = role.toUpperCase();
});

// --- UI FUNCTIONS ---

window.openProfileModal = function() {
    // Implement profile modal if needed, or remove
    console.log("Open profile");
};

window.openSettingsModal = function() {
    document.getElementById('settingsModal').style.display = 'flex';
};

window.confirmLogout = function() {
    document.getElementById('logoutModal').style.display = 'flex';
};

// --- THIS WAS MISSING ---
window.performLogout = function() {
    signOut(auth).then(() => {
        localStorage.clear();
        window.location.href = 'index.html';
    }).catch((error) => {
        console.error("Logout Error:", error);
    });
};

window.closeModals = function() {
    document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
};

window.saveSettings = function() {
    const toggle = document.getElementById('darkModeSwitch');
    if (toggle) {
        if (toggle.checked) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    }
    showToast("Settings saved successfully!");
    window.closeModals();
};

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        window.closeModals();
    }
};

// --- DATA FUNCTIONS ---

async function loadProductCategories() {
    try {
        const catSnapshot = await getDocs(collection(db, "categories"));
        const catNameMap = {};
        catSnapshot.forEach(doc => {
            const d = doc.data();
            catNameMap[d.id] = d.name;
        });

        const prodSnapshot = await getDocs(collection(db, "products"));
        prodSnapshot.forEach(doc => {
            const d = doc.data();
            const catName = catNameMap[d.category] || d.category || "General";
            productCategoryMap[doc.id] = catName;
            productCategoryMap[d.name] = catName; 
        });
    } catch (e) {
        console.error("Error mapping categories:", e);
    }
}

function updateDashboard(data) {
    let totalSales = 0;
    let totalOrders = 0;
    
    const salesByDate = {};
    const categoryCounts = {};
    const hoursCounts = new Array(24).fill(0);

    data.forEach(t => {
        if(t.status && (t.status.toLowerCase() === 'cancelled' || t.status.toLowerCase() === 'void')) return;

        const amount = parseFloat(t.totalAmount || 0);
        totalSales += amount;
        totalOrders++;

        const dateKey = t.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        salesByDate[dateKey] = (salesByDate[dateKey] || 0) + amount;

        if(t.items && Array.isArray(t.items)) {
            t.items.forEach(item => {
                let catName = productCategoryMap[item.id] || productCategoryMap[item.name] || "Others";
                categoryCounts[catName] = (categoryCounts[catName] || 0) + (item.qty || 1);
            });
        }

        const hour = t.date.getHours();
        hoursCounts[hour]++;
    });

    document.getElementById('stat-total-sales').innerText = '₱' + totalSales.toLocaleString(undefined, {minimumFractionDigits: 2});
    document.getElementById('stat-total-orders').innerText = totalOrders;
    const avg = totalOrders > 0 ? totalSales / totalOrders : 0;
    document.getElementById('stat-avg-sales').innerText = '₱' + avg.toLocaleString(undefined, {minimumFractionDigits: 2});

    updateSalesChart(salesByDate);
    updateCategoryChart(categoryCounts);
    updatePeakHoursChart(hoursCounts);
}

function initDarkMode() {
    const toggle = document.getElementById('darkModeSwitch');
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if(toggle) toggle.checked = true;
    }
    
    if(toggle) {
        toggle.addEventListener('change', (e) => {
            if(e.target.checked) {
                document.body.classList.add('dark-mode');
                localStorage.setItem('theme', 'dark');
            } else {
                document.body.classList.remove('dark-mode');
                localStorage.setItem('theme', 'light');
            }
        });
    }
}

function setupProfileDropdown() {
    const profile = document.querySelector('.user-profile');
    if(!profile) return;
    profile.addEventListener('click', (e) => {
        e.stopPropagation();
        profile.classList.toggle('active');
    });
    document.addEventListener('click', () => {
        profile.classList.remove('active');
    });
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast success`;
    toast.innerHTML = `<i class="fas fa-check-circle"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// --- CHARTS ---

function initCharts() {
    // Sales Trend
    const ctxSales = document.getElementById('salesTrendChart').getContext('2d');
    const gradientSales = ctxSales.createLinearGradient(0, 0, 0, 300);
    gradientSales.addColorStop(0, '#ff4e00');        
    gradientSales.addColorStop(1, 'rgba(255, 78, 0, 0.3)'); 

    salesChart = new Chart(ctxSales, {
        type: 'bar',
        data: { labels: [], datasets: [{ label: 'Revenue', data: [], backgroundColor: gradientSales, borderRadius: 6, barThickness: 30 }]},
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { borderDash: [5,5] }}, x: { grid: { display: false } } }}
    });

    // Categories
    const ctxCat = document.getElementById('categoryChart').getContext('2d');
    categoryChart = new Chart(ctxCat, {
        type: 'doughnut',
        data: { labels: [], datasets: [{ data: [], backgroundColor: ['#ff4e00', '#ffc400', '#2e7d32', '#2196f3', '#9c27b0', '#607d8b'], borderWidth: 0 }]},
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right' } }, cutout: '70%' }
    });

    // Peak Hours
    const ctxHours = document.getElementById('peakHoursChart').getContext('2d');
    peakHoursChart = new Chart(ctxHours, {
        type: 'bar',
        data: { labels: [], datasets: [{ label: 'Transactions', data: [], backgroundColor: '#1a2b4c', borderRadius: 4 }]},
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { display: false } }}
    });
}

function updateSalesChart(salesMap) {
    const dates = Object.keys(salesMap).slice(-7);
    const values = dates.map(d => salesMap[d]);
    salesChart.data.labels = dates;
    salesChart.data.datasets[0].data = values;
    salesChart.update();
}

function updateCategoryChart(catMap) {
    const sorted = Object.entries(catMap).sort((a,b) => b[1] - a[1]).slice(0, 6);
    categoryChart.data.labels = sorted.map(s => s[0]);
    categoryChart.data.datasets[0].data = sorted.map(s => s[1]);
    categoryChart.update();
}

function updatePeakHoursChart(hoursArr) {
    const labels = [], data = [];
    for(let i=8; i<=22; i++) {
        labels.push(i > 12 ? (i-12)+'PM' : i+'AM');
        data.push(hoursArr[i]);
    }
    peakHoursChart.data.labels = labels;
    peakHoursChart.data.datasets[0].data = data;
    peakHoursChart.update();
}