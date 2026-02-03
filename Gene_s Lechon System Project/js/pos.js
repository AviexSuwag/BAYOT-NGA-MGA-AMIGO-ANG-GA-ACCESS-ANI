// // // pos.js - POS System Functionality

// // document.addEventListener('DOMContentLoaded', function() {
// //     // Initialize POS System
// //     initPOS();
    
// //     // Set current date
// //     setCurrentDate();
    
// //     // Load products
// //     loadProducts();
    
// //     // Setup event listeners
// //     setupEventListeners();
// // });

// // // Initialize POS System
// // function initPOS() {
// //     // Load saved order from localStorage
// //     const savedOrder = localStorage.getItem('currentOrder');
// //     if (savedOrder) {
// //         const order = JSON.parse(savedOrder);
// //         updateOrderDisplay(order);
// //     } else {
// //         generateOrderNumber();
// //     }
    
// //     // Set initial order summary
// //     updateOrderSummary();
// // }

// // // Set current date
// // function setCurrentDate() {
// //     const now = new Date();
// //     const options = { day: 'numeric', month: 'numeric', year: 'numeric' };
// //     const dateString = now.toLocaleDateString('en-GB', options);
// //     const currentDateEl = document.getElementById('currentDate');
// //     if (currentDateEl) {
// //         currentDateEl.textContent = dateString;
// //     }
// // }

// // // Generate unique order number
// // function generateOrderNumber() {
// //     const now = new Date();
// //     const year = now.getFullYear().toString().slice(-2);
// //     const month = (now.getMonth() + 1).toString().padStart(2, '0');
// //     const day = now.getDate().toString().padStart(2, '0');
// //     const randomNum = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    
// //     const orderNumber = `${year}${month}${day}${randomNum}`;
// //     document.getElementById('orderNumber').textContent = orderNumber;
// //     localStorage.setItem('currentOrderNumber', orderNumber);
    
// //     return orderNumber;
// // }

// // // Load products from data
// // function loadProducts() {
// //     const products = [
// //         {
// //             id: 1,
// //             name: 'Whole Lechon (18-20kg)',
// //             price: 6000,
// //             category: 'lechon',
// //             image: 'fas fa-piggy-bank',
// //             stock: 5
// //         },
// //         {
// //             id: 2,
// //             name: 'Whole Lechon (21-23kg)',
// //             price: 7000,
// //             category: 'lechon',
// //             image: 'fas fa-piggy-bank',
// //             stock: 3
// //         },
// //         {
// //             id: 3,
// //             name: 'Whole Lechon (24-26kg)',
// //             price: 8000,
// //             category: 'lechon',
// //             image: 'fas fa-piggy-bank',
// //             stock: 2
// //         },
// //         {
// //             id: 4,
// //             name: 'Lechon Belly (3kg)',
// //             price: 1800,
// //             category: 'belly',
// //             image: 'fas fa-bacon',
// //             stock: 8
// //         },
// //         {
// //             id: 5,
// //             name: 'Lechon Belly (5kg)',
// //             price: 2700,
// //             category: 'belly',
// //             image: 'fas fa-bacon',
// //             stock: 6
// //         },
// //         {
// //             id: 6,
// //             name: 'Lechon Belly (6kg)',
// //             price: 3200,
// //             category: 'belly',
// //             image: 'fas fa-bacon',
// //             stock: 4
// //         },
// //         {
// //             id: 7,
// //             name: 'Sisig (1kg)',
// //             price: 350,
// //             category: 'other',
// //             image: 'fas fa-utensils',
// //             stock: 15
// //         },
// //         {
// //             id: 8,
// //             name: 'Lechon Sauce (500ml)',
// //             price: 120,
// //             category: 'other',
// //             image: 'fas fa-wine-bottle',
// //             stock: 20
// //         },
// //         {
// //             id: 9,
// //             name: 'Drinks (1.5L)',
// //             price: 80,
// //             category: 'other',
// //             image: 'fas fa-wine-glass-alt',
// //             stock: 25
// //         }
// //     ];
    
// //     displayProducts(products);
// // }

// // // Display products in grid
// // function displayProducts(products) {
// //     const productsGrid = document.getElementById('productsGrid');
// //     if (!productsGrid) return;
    
// //     productsGrid.innerHTML = '';
    
// //     products.forEach(product => {
// //         const productCard = createProductCard(product);
// //         productsGrid.appendChild(productCard);
// //     });
// // }

// // // Create product card element
// // function createProductCard(product) {
// //     const card = document.createElement('div');
// //     card.className = 'product-card';
// //     card.dataset.id = product.id;
// //     card.dataset.category = product.category;
    
// //     card.innerHTML = `
// //         <div class="product-image">
// //             <i class="${product.image}"></i>
// //         </div>
// //         <div class="product-name">${product.name}</div>
// //         <div class="product-price">₱${product.price.toLocaleString()}</div>
// //         <div class="product-stock">Stock: ${product.stock}</div>
// //         <button class="btn-add-to-cart" data-id="${product.id}">
// //             <i class="fas fa-cart-plus"></i> Add to Order
// //         </button>
// //     `;
    
// //     return card;
// // }

// // // Setup event listeners
// // function setupEventListeners() {
// //     // Category tabs
// //     document.querySelectorAll('.tab-btn').forEach(btn => {
// //         btn.addEventListener('click', function() {
// //             // Remove active class from all tabs
// //             document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
// //             // Add active class to clicked tab
// //             this.classList.add('active');
            
// //             // Filter products
// //             const category = this.dataset.category;
// //             filterProducts(category);
// //         });
// //     });
    
// //     // Add to cart buttons
// //     document.addEventListener('click', function(e) {
// //         if (e.target.closest('.btn-add-to-cart')) {
// //             const btn = e.target.closest('.btn-add-to-cart');
// //             const productId = parseInt(btn.dataset.id);
// //             addToCart(productId);
// //         }
// //     });
    
// //     // Quantity controls
// //     document.addEventListener('click', function(e) {
// //         const orderItems = document.getElementById('orderItems');
        
// //         if (e.target.closest('.btn-qty.minus')) {
// //             const item = e.target.closest('.order-item');
// //             decreaseQuantity(item);
// //         }
        
// //         if (e.target.closest('.btn-qty.plus')) {
// //             const item = e.target.closest('.order-item');
// //             increaseQuantity(item);
// //         }
        
// //         if (e.target.closest('.btn-remove')) {
// //             const item = e.target.closest('.order-item');
// //             removeItem(item);
// //         }
// //     });
    
// //     // Quantity input changes
// //     document.addEventListener('change', function(e) {
// //         if (e.target.classList.contains('qty-input')) {
// //             const item = e.target.closest('.order-item');
// //             updateItemQuantity(item, parseInt(e.target.value));
// //         }
// //     });
    
// //     // Payment method buttons
// //     document.querySelectorAll('.payment-btn').forEach(btn => {
// //         btn.addEventListener('click', function() {
// //             document.querySelectorAll('.payment-btn').forEach(b => b.classList.remove('active'));
// //             this.classList.add('active');
// //         });
// //     });
    
// //     // Action buttons
// //     document.getElementById('applyDiscount')?.addEventListener('click', applyDiscount);
// //     document.getElementById('clearOrder')?.addEventListener('click', clearOrder);
// //     document.getElementById('processOrder')?.addEventListener('click', processOrder);
    
// //     // Modal events
// //     setupModalEvents();
// // }

// // // Filter products by category
// // function filterProducts(category) {
// //     const productCards = document.querySelectorAll('.product-card');
    
// //     productCards.forEach(card => {
// //         if (category === 'all' || card.dataset.category === category) {
// //             card.style.display = 'block';
// //         } else {
// //             card.style.display = 'none';
// //         }
// //     });
// // }

// // // Add product to cart
// // function addToCart(productId) {
// //     const products = [
// //         { id: 1, name: 'Whole Lechon (18-20kg)', price: 6000 },
// //         { id: 2, name: 'Whole Lechon (21-23kg)', price: 7000 },
// //         { id: 3, name: 'Whole Lechon (24-26kg)', price: 8000 },
// //         { id: 4, name: 'Lechon Belly (3kg)', price: 1800 },
// //         { id: 5, name: 'Lechon Belly (5kg)', price: 2700 },
// //         { id: 6, name: 'Lechon Belly (6kg)', price: 3200 },
// //         { id: 7, name: 'Sisig (1kg)', price: 350 },
// //         { id: 8, name: 'Lechon Sauce (500ml)', price: 120 },
// //         { id: 9, name: 'Drinks (1.5L)', price: 80 }
// //     ];
    
// //     const product = products.find(p => p.id === productId);
// //     if (!product) return;
    
// //     // Check if product already in cart
// //     const orderItems = document.getElementById('orderItems');
// //     const existingItem = Array.from(orderItems.querySelectorAll('.order-item')).find(item => {
// //         const name = item.querySelector('.item-name').textContent;
// //         return name === product.name;
// //     });
    
// //     if (existingItem) {
// //         increaseQuantity(existingItem);
// //     } else {
// //         addNewItem(product);
// //     }
    
// //     // Save order to localStorage
// //     saveOrderToStorage();
// // }

// // // Add new item to order
// // function addNewItem(product) {
// //     const orderItems = document.getElementById('orderItems');
    
// //     const item = document.createElement('div');
// //     item.className = 'order-item';
// //     item.dataset.id = product.id;
// //     item.dataset.price = product.price;
    
// //     item.innerHTML = `
// //         <div class="item-info">
// //             <div class="item-name">${product.name}</div>
// //             <div class="item-price">₱${product.price.toLocaleString()}</div>
// //         </div>
// //         <div class="item-controls">
// //             <button class="btn-qty minus"><i class="fas fa-minus"></i></button>
// //             <input type="number" value="1" min="1" class="qty-input">
// //             <button class="btn-qty plus"><i class="fas fa-plus"></i></button>
// //             <button class="btn-remove"><i class="fas fa-trash"></i></button>
// //         </div>
// //         <div class="item-total">₱${product.price.toLocaleString()}</div>
// //     `;
    
// //     orderItems.appendChild(item);
// //     updateOrderSummary();
// // }

// // // Increase item quantity
// // function increaseQuantity(item) {
// //     const qtyInput = item.querySelector('.qty-input');
// //     const currentQty = parseInt(qtyInput.value);
// //     qtyInput.value = currentQty + 1;
// //     updateItemQuantity(item, currentQty + 1);
// // }

// // // Decrease item quantity
// // function decreaseQuantity(item) {
// //     const qtyInput = item.querySelector('.qty-input');
// //     const currentQty = parseInt(qtyInput.value);
    
// //     if (currentQty > 1) {
// //         qtyInput.value = currentQty - 1;
// //         updateItemQuantity(item, currentQty - 1);
// //     }
// // }

// // // Update item quantity
// // function updateItemQuantity(item, newQuantity) {
// //     const price = parseFloat(item.dataset.price);
// //     const total = price * newQuantity;
    
// //     item.querySelector('.item-total').textContent = `₱${total.toLocaleString()}`;
// //     updateOrderSummary();
// // }

// // // Remove item from order
// // function removeItem(item) {
// //     item.remove();
// //     updateOrderSummary();
// //     saveOrderToStorage();
// // }

// // // Update order summary
// // function updateOrderSummary() {
// //     const orderItems = document.querySelectorAll('.order-item');
// //     let subtotal = 0;
    
// //     orderItems.forEach(item => {
// //         const totalText = item.querySelector('.item-total').textContent;
// //         const total = parseFloat(totalText.replace('₱', '').replace(/,/g, ''));
// //         subtotal += total;
// //     });
    
// //     const discount = parseFloat(localStorage.getItem('orderDiscount') || 0);
// //     const total = subtotal - discount;
    
// //     document.getElementById('subtotal').textContent = `₱${subtotal.toLocaleString()}`;
// //     document.getElementById('discount').textContent = `₱${discount.toLocaleString()}`;
// //     document.getElementById('total').textContent = `₱${total.toLocaleString()}`;
    
// //     // Update amount due in modal
// //     document.getElementById('amountDue').textContent = `₱${total.toLocaleString()}`;
// // }

// // // Apply discount
// // function applyDiscount() {
// //     const discount = prompt('Enter discount amount (in pesos):', '0');
// //     if (discount !== null) {
// //         const discountAmount = parseFloat(discount) || 0;
// //         localStorage.setItem('orderDiscount', discountAmount);
// //         updateOrderSummary();
        
// //         // Show notification
// //         showNotification(`Discount of ₱${discountAmount.toLocaleString()} applied!`, 'success');
// //     }
// // }

// // // Clear order
// // function clearOrder() {
// //     if (confirm('Are you sure you want to clear the current order?')) {
// //         document.getElementById('orderItems').innerHTML = '';
// //         localStorage.removeItem('currentOrder');
// //         localStorage.removeItem('orderDiscount');
// //         updateOrderSummary();
// //         generateOrderNumber();
        
// //         showNotification('Order cleared successfully!', 'info');
// //     }
// // }

// // // Process order
// // function processOrder() {
// //     const orderItems = document.querySelectorAll('.order-item');
// //     if (orderItems.length === 0) {
// //         showNotification('Please add items to the order first!', 'warning');
// //         return;
// //     }
    
// //     // Open payment modal
// //     const modal = document.getElementById('paymentModal');
// //     modal.classList.add('active');
    
// //     // Reset cash input
// //     document.getElementById('cashAmount').value = '';
// //     document.getElementById('changeAmount').textContent = '₱0.00';
// // }

// // // Setup modal events
// // function setupModalEvents() {
// //     const modal = document.getElementById('paymentModal');
// //     const cashInput = document.getElementById('cashAmount');
// //     const cancelBtn = modal.querySelector('.cancel');
// //     const confirmBtn = modal.querySelector('.confirm');
// //     const closeBtn = modal.querySelector('.modal-close');
    
// //     // Calculate change on cash input
// //     cashInput.addEventListener('input', function() {
// //         const amountDue = parseFloat(document.getElementById('amountDue').textContent.replace('₱', '').replace(/,/g, ''));
// //         const cashReceived = parseFloat(this.value) || 0;
// //         const change = cashReceived - amountDue;
        
// //         if (change >= 0) {
// //             document.getElementById('changeAmount').textContent = `₱${change.toLocaleString()}`;
// //             document.getElementById('changeAmount').style.color = '#27ae60';
// //         } else {
// //             document.getElementById('changeAmount').textContent = `-₱${Math.abs(change).toLocaleString()}`;
// //             document.getElementById('changeAmount').style.color = '#e74c3c';
// //         }
// //     });
    
// //     // Close modal
// //     function closeModal() {
// //         modal.classList.remove('active');
// //     }
    
// //     cancelBtn.addEventListener('click', closeModal);
// //     closeBtn.addEventListener('click', closeModal);
    
// //     // Confirm payment
// //     confirmBtn.addEventListener('click', function() {
// //         const amountDue = parseFloat(document.getElementById('amountDue').textContent.replace('₱', '').replace(/,/g, ''));
// //         const cashReceived = parseFloat(cashInput.value) || 0;
        
// //         if (cashReceived < amountDue) {
// //             showNotification('Insufficient cash received!', 'error');
// //             return;
// //         }
        
// //         // Process payment
// //         completeOrder(cashReceived);
// //         closeModal();
// //     });
    
// //     // Close modal when clicking outside
// //     modal.addEventListener('click', function(e) {
// //         if (e.target === modal) {
// //             closeModal();
// //         }
// //     });
// // }

// // // Complete order
// // function completeOrder(cashReceived) {
// //     const orderNumber = document.getElementById('orderNumber').textContent;
// //     const orderItems = document.querySelectorAll('.order-item');
// //     const items = [];
    
// //     orderItems.forEach(item => {
// //         const name = item.querySelector('.item-name').textContent;
// //         const price = parseFloat(item.dataset.price);
// //         const quantity = parseInt(item.querySelector('.qty-input').value);
// //         const total = price * quantity;
        
// //         items.push({
// //             name,
// //             price,
// //             quantity,
// //             total
// //         });
// //     });
    
// //     const subtotal = parseFloat(document.getElementById('subtotal').textContent.replace('₱', '').replace(/,/g, ''));
// //     const discount = parseFloat(document.getElementById('discount').textContent.replace('₱', '').replace(/,/g, ''));
// //     const total = parseFloat(document.getElementById('total').textContent.replace('₱', '').replace(/,/g, ''));
// //     const change = cashReceived - total;
    
// //     // Create receipt
// //     const receipt = {
// //         orderNumber,
// //         items,
// //         subtotal,
// //         discount,
// //         total,
// //         cashReceived,
// //         change,
// //         timestamp: new Date().toISOString(),
// //         paymentMethod: document.querySelector('.payment-btn.active').dataset.method
// //     };
    
// //     // Save transaction
// //     saveTransaction(receipt);
    
// //     // Clear order
// //     clearOrder();
    
// //     // Print receipt (simulated)
// //     printReceipt(receipt);
    
// //     showNotification(`Order ${orderNumber} completed successfully!`, 'success');
// // }

// // // Save transaction to localStorage
// // function saveTransaction(receipt) {
// //     const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
// //     transactions.push(receipt);
// //     localStorage.setItem('transactions', JSON.stringify(transactions));
// // }

// // // Print receipt
// // function printReceipt(receipt) {
// //     const printWindow = window.open('', '_blank');
    
// //     const receiptHTML = `
// //         <html>
// //         <head>
// //             <title>Receipt - Order ${receipt.orderNumber}</title>
// //             <style>
// //                 body { font-family: Arial, sans-serif; padding: 20px; max-width: 300px; margin: 0 auto; }
// //                 .header { text-align: center; margin-bottom: 20px; }
// //                 .header h1 { color: #c62828; margin: 0; }
// //                 .info { margin-bottom: 20px; }
// //                 .table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
// //                 .table th, .table td { padding: 8px; text-align: left; border-bottom: 1px solid #ddd; }
// //                 .total { text-align: right; font-weight: bold; margin-top: 20px; }
// //                 .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
// //             </style>
// //         </head>
// //         <body>
// //             <div class="header">
// //                 <h1>Gene's Lechon</h1>
// //                 <p>Order #${receipt.orderNumber}</p>
// //                 <p>${new Date(receipt.timestamp).toLocaleString()}</p>
// //             </div>
            
// //             <div class="info">
// //                 <p><strong>Payment Method:</strong> ${receipt.paymentMethod.toUpperCase()}</p>
// //             </div>
            
// //             <table class="table">
// //                 <thead>
// //                     <tr>
// //                         <th>Item</th>
// //                         <th>Qty</th>
// //                         <th>Amount</th>
// //                     </tr>
// //                 </thead>
// //                 <tbody>
// //                     ${receipt.items.map(item => `
// //                         <tr>
// //                             <td>${item.name}</td>
// //                             <td>${item.quantity}</td>
// //                             <td>₱${item.total.toLocaleString()}</td>
// //                         </tr>
// //                     `).join('')}
// //                 </tbody>
// //             </table>
            
// //             <div class="total">
// //                 <p>Subtotal: ₱${receipt.subtotal.toLocaleString()}</p>
// //                 <p>Discount: ₱${receipt.discount.toLocaleString()}</p>
// //                 <p>Total: ₱${receipt.total.toLocaleString()}</p>
// //                 <p>Cash Received: ₱${receipt.cashReceived.toLocaleString()}</p>
// //                 <p>Change: ₱${receipt.change.toLocaleString()}</p>
// //             </div>
            
// //             <div class="footer">
// //                 <p>Thank you for your order!</p>
// //                 <p>Visit us again!</p>
// //             </div>
// //         </body>
// //         </html>
// //     `;
    
// //     printWindow.document.write(receiptHTML);
// //     printWindow.document.close();
// //     printWindow.print();
// //     printWindow.close();
// // }

// // // Save order to localStorage
// // function saveOrderToStorage() {
// //     const orderItems = document.querySelectorAll('.order-item');
// //     const items = [];
    
// //     orderItems.forEach(item => {
// //         const name = item.querySelector('.item-name').textContent;
// //         const price = parseFloat(item.dataset.price);
// //         const quantity = parseInt(item.querySelector('.qty-input').value);
        
// //         items.push({
// //             name,
// //             price,
// //             quantity
// //         });
// //     });
    
// //     const order = {
// //         orderNumber: document.getElementById('orderNumber').textContent,
// //         items,
// //         timestamp: new Date().toISOString()
// //     };
    
// //     localStorage.setItem('currentOrder', JSON.stringify(order));
// // }

// // // Update order display from storage
// // function updateOrderDisplay(order) {
// //     const orderItems = document.getElementById('orderItems');
// //     orderItems.innerHTML = '';
    
// //     order.items.forEach(item => {
// //         addNewItem(item);
// //     });
    
// //     document.getElementById('orderNumber').textContent = order.orderNumber;
// // }

// // // Show notification
// // function showNotification(message, type) {
// //     // Remove existing notification
// //     const existingNotification = document.querySelector('.notification');
// //     if (existingNotification) {
// //         existingNotification.remove();
// //     }
    
// //     // Create notification element
// //     const notification = document.createElement('div');
// //     notification.className = `notification ${type}`;
// //     notification.innerHTML = `
// //         <div class="notification-content">
// //             <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
// //             <span>${message}</span>
// //         </div>
// //         <button class="notification-close"><i class="fas fa-times"></i></button>
// //     `;
    
// //     // Add styles
// //     notification.style.cssText = `
// //         position: fixed;
// //         top: 20px;
// //         right: 20px;
// //         background-color: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
// //         color: white;
// //         padding: 15px 20px;
// //         border-radius: 8px;
// //         display: flex;
// //         align-items: center;
// //         justify-content: space-between;
// //         gap: 15px;
// //         z-index: 3000;
// //         animation: slideIn 0.3s ease;
// //         box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
// //     `;
    
// //     // Add animation styles
// //     const style = document.createElement('style');
// //     style.textContent = `
// //         @keyframes slideIn {
// //             from {
// //                 transform: translateX(100%);
// //                 opacity: 0;
// //             }
// //             to {
// //                 transform: translateX(0);
// //                 opacity: 1;
// //             }
// //         }
        
// //         .notification-content {
// //             display: flex;
// //             align-items: center;
// //             gap: 10px;
// //         }
        
// //         .notification-close {
// //             background: none;
// //             border: none;
// //             color: white;
// //             cursor: pointer;
// //             font-size: 1rem;
// //         }
// //     `;
    
// //     document.head.appendChild(style);
// //     document.body.appendChild(notification);
    
// //     // Auto remove after 5 seconds
// //     setTimeout(() => {
// //         notification.remove();
// //     }, 5000);
    
// //     // Close button event
// //     notification.querySelector('.notification-close').addEventListener('click', () => {
// //         notification.remove();
// //     });
// // }










// // import { 
// //     db, collection, addDoc, updateDoc, doc, onSnapshot, query, orderBy, where 
// // } from './firebase.js';

// // let allProducts = [];
// // let allCategories = [];
// // let cart = [];
// // let currentCategory = 'all';
// // let currentPaymentMethod = 'cash'; // Default

// // document.addEventListener('DOMContentLoaded', () => {
// //     // 1. Set Date
// //     const dateEl = document.getElementById('currentDate');
// //     if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

// //     // 2. Generate Order ID
// //     generateOrderID();

// //     // 3. Listen to Categories
// //     onSnapshot(query(collection(db, "categories")), (snapshot) => {
// //         allCategories = [];
// //         snapshot.forEach(doc => allCategories.push({ id: doc.id, ...doc.data() }));
// //         renderCategoryTabs();
// //     });

// //     // 4. Listen to Products (Real-time Stock)
// //     onSnapshot(query(collection(db, "products"), where("active", "==", true)), (snapshot) => {
// //         allProducts = [];
// //         snapshot.forEach(doc => allProducts.push({ id: doc.id, ...doc.data() }));
// //         renderPOSGrid();
// //     });

// //     // 5. Search Listener
// //     document.getElementById('posSearch')?.addEventListener('keyup', (e) => {
// //         renderPOSGrid(e.target.value.toLowerCase());
// //     });
// // });

// // // --- RENDER FUNCTIONS ---
// // function renderCategoryTabs() {
// //     const container = document.getElementById('categoryTabs');
// //     let html = `<button class="cat-btn ${currentCategory === 'all' ? 'active' : ''}" onclick="window.filterPOS('all')">All Items</button>`;
// //     allCategories.forEach(c => {
// //         const active = currentCategory === c.id ? 'active' : '';
// //         html += `<button class="cat-btn ${active}" onclick="window.filterPOS('${c.id}')">${c.name}</button>`;
// //     });
// //     container.innerHTML = html;
// // }

// // function renderPOSGrid(searchTerm = '') {
// //     const grid = document.getElementById('posGrid');
// //     grid.innerHTML = '';

// //     const filtered = allProducts.filter(p => {
// //         const matchSearch = p.name.toLowerCase().includes(searchTerm);
// //         const matchCat = currentCategory === 'all' || p.category === currentCategory;
// //         return matchSearch && matchCat;
// //     });

// //     if (filtered.length === 0) {
// //         grid.innerHTML = '<div class="no-results" style="grid-column:1/-1;text-align:center;padding:30px;color:#aaa;">No items found</div>';
// //         return;
// //     }

// //     filtered.forEach(p => {
// //         const cat = allCategories.find(c => c.id === p.category) || { color: '#ccc', icon: 'fas fa-box' };
// //         const qty = p.quantity || 0;
// //         const isOutOfStock = qty <= 0;

// //         // --- NEW IMAGE LOGIC (Matches Products Page) ---
// //         let imgHTML = '';
// //         if(p.image && p.image.trim() !== "") {
// //             imgHTML = `<img src="${p.image}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
// //                        <div class="pos-icon-fallback" style="display:none; color:${cat.color}; background:${cat.color}15"><i class="${cat.icon}"></i></div>`;
// //         } else {
// //             imgHTML = `<div class="pos-icon-fallback" style="color:${cat.color}; background:${cat.color}15"><i class="${cat.icon}"></i></div>`;
// //         }

// //         const card = document.createElement('div');
// //         card.className = `pos-card ${isOutOfStock ? 'disabled' : ''}`;
// //         card.onclick = () => !isOutOfStock && addToCart(p);
        
// //         card.innerHTML = `
// //             <div class="pos-card-img">
// //                 ${imgHTML}
// //                 <span class="stock-badge ${qty < 10 ? 'low' : ''}">${qty} Left</span>
// //             </div>
// //             <div class="pos-card-info">
// //                 <h4>${p.name}</h4>
// //                 <p class="price">₱${parseFloat(p.price).toLocaleString()}</p>
// //             </div>
// //         `;
// //         grid.appendChild(card);
// //     });
// // }

// // function renderCart() {
// //     const container = document.getElementById('cartItemsContainer');
// //     container.innerHTML = '';

// //     if (cart.length === 0) {
// //         container.innerHTML = `
// //             <div class="empty-cart-msg">
// //                 <i class="fas fa-shopping-basket"></i>
// //                 <p>No items added yet</p>
// //             </div>`;
// //         updateTotals();
// //         return;
// //     }

// //     cart.forEach((item, index) => {
// //         container.innerHTML += `
// //             <div class="cart-item">
// //                 <div class="item-info">
// //                     <h4>${item.name}</h4>
// //                     <p>₱${item.price.toLocaleString()}</p>
// //                 </div>
// //                 <div class="item-controls">
// //                     <button onclick="window.updateCartQty(${index}, -1)"><i class="fas fa-minus"></i></button>
// //                     <span>${item.qty}</span>
// //                     <button onclick="window.updateCartQty(${index}, 1)"><i class="fas fa-plus"></i></button>
// //                 </div>
// //                 <div class="item-total">
// //                     ₱${(item.price * item.qty).toLocaleString()}
// //                 </div>
// //             </div>
// //         `;
// //     });
// //     updateTotals();
// // }

// // // --- CART LOGIC ---
// // function addToCart(product) {
// //     const existing = cart.find(i => i.id === product.id);
// //     const currentQtyInCart = existing ? existing.qty : 0;
    
// //     if (currentQtyInCart + 1 > (product.quantity || 0)) {
// //         showToast("Not enough stock available!", "error");
// //         return;
// //     }

// //     if (existing) {
// //         existing.qty++;
// //     } else {
// //         cart.push({
// //             id: product.id,
// //             name: product.name,
// //             price: parseFloat(product.price),
// //             qty: 1,
// //             cost: product.cost || 0
// //         });
// //     }
// //     renderCart();
// // }

// // window.updateCartQty = function(index, change) {
// //     const item = cart[index];
// //     if (change > 0) {
// //         const product = allProducts.find(p => p.id === item.id);
// //         if (product && item.qty + 1 > product.quantity) {
// //             showToast("Max stock reached!", "error");
// //             return;
// //         }
// //     }
// //     item.qty += change;
// //     if (item.qty <= 0) cart.splice(index, 1);
// //     renderCart();
// // };

// // window.clearCart = function() {
// //     if(cart.length > 0 && confirm("Clear current order?")) {
// //         cart = [];
// //         renderCart();
// //     }
// // };

// // function updateTotals() {
// //     const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
// //     const vatDisplay = subtotal * 0.12 / 1.12; 
// //     const finalTotal = subtotal; 

// //     document.getElementById('cartSubtotal').innerText = '₱' + (finalTotal - vatDisplay).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
// //     document.getElementById('cartVat').innerText = '₱' + vatDisplay.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
// //     document.getElementById('cartTotal').innerText = '₱' + finalTotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
    
// //     window.currentTotal = finalTotal;
// // }

// // window.filterPOS = function(catId) {
// //     currentCategory = catId;
// //     renderCategoryTabs();
// //     renderPOSGrid(document.getElementById('posSearch').value);
// // };

// // // --- PAYMENT & TRANSACTION LOGIC ---

// // window.openPaymentModal = function() {
// //     if (cart.length === 0) {
// //         showToast("Cart is empty", "error");
// //         return;
// //     }
// //     document.getElementById('amountDue').innerText = '₱' + window.currentTotal.toLocaleString(undefined, {minimumFractionDigits: 2});
    
// //     // Reset inputs
// //     document.getElementById('cashAmount').value = '';
// //     document.getElementById('refNumber').value = '';
// //     document.getElementById('changeAmount').innerText = '₱0.00';
    
// //     // Default to Cash
// //     window.selectPaymentMethod('cash');
    
// //     document.getElementById('paymentModal').style.display = 'flex';
// // };

// // window.closeModal = function() {
// //     document.getElementById('paymentModal').style.display = 'none';
// // };

// // // --- NEW PAYMENT METHOD TOGGLE ---
// // window.selectPaymentMethod = function(method) {
// //     currentPaymentMethod = method;
    
// //     // Update Button Styling
// //     document.querySelectorAll('.method-btn').forEach(btn => btn.classList.remove('active'));
// //     document.getElementById(`btn-${method}`).classList.add('active');

// //     // Show/Hide Sections
// //     if(method === 'cash') {
// //         document.getElementById('cash-section').style.display = 'block';
// //         document.getElementById('ref-section').style.display = 'none';
// //         setTimeout(() => document.getElementById('cashAmount').focus(), 100);
// //     } else {
// //         // GCash or Card
// //         document.getElementById('cash-section').style.display = 'none';
// //         document.getElementById('ref-section').style.display = 'block';
// //         setTimeout(() => document.getElementById('refNumber').focus(), 100);
// //     }
// // };

// // window.calculateChange = function() {
// //     const cash = parseFloat(document.getElementById('cashAmount').value) || 0;
// //     const change = cash - window.currentTotal;
// //     const el = document.getElementById('changeAmount');
    
// //     el.innerText = '₱' + change.toLocaleString(undefined, {minimumFractionDigits: 2});
// //     el.style.color = change >= 0 ? '#27ae60' : '#f44336';
// // };

// // window.processTransaction = async function() {
// //     let paymentDetails = { method: currentPaymentMethod };
    
// //     // VALIDATION
// //     if (currentPaymentMethod === 'cash') {
// //         const cash = parseFloat(document.getElementById('cashAmount').value) || 0;
// //         if (cash < window.currentTotal) {
// //             showToast("Insufficient Cash!", "error");
// //             return;
// //         }
// //         paymentDetails.cashReceived = cash;
// //         paymentDetails.change = cash - window.currentTotal;
// //     } else {
// //         const ref = document.getElementById('refNumber').value;
// //         if(!ref) {
// //             showToast("Reference Number Required!", "error");
// //             return;
// //         }
// //         paymentDetails.referenceNumber = ref;
// //         paymentDetails.cashReceived = window.currentTotal; // Treated as exact payment
// //         paymentDetails.change = 0;
// //     }

// //     const orderId = document.getElementById('orderNumber').innerText;
    
// //     const transaction = {
// //         orderId: orderId,
// //         date: new Date(),
// //         items: cart,
// //         subtotal: window.currentTotal, 
// //         totalAmount: window.currentTotal,
// //         ...paymentDetails, // Spread payment info
// //         status: 'completed'
// //     };

// //     try {
// //         await addDoc(collection(db, "transactions"), transaction);

// //         const updates = cart.map(item => {
// //             const productRef = doc(db, "products", item.id);
// //             const currentP = allProducts.find(p => p.id === item.id);
// //             const newQty = (currentP.quantity || 0) - item.qty;
// //             return updateDoc(productRef, { quantity: newQty });
// //         });

// //         await Promise.all(updates);

// //         showToast("Transaction Completed!");
// //         window.closeModal();
// //         cart = [];
// //         renderCart();
// //         generateOrderID();

// //     } catch (e) {
// //         console.error(e);
// //         showToast("Transaction Failed: " + e.message, "error");
// //     }
// // };

// // // --- UTILS ---
// // function generateOrderID() {
// //     const id = 'ORD-' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
// //     document.getElementById('orderNumber').innerText = id;
// // }

// // function showToast(message, type = 'success') {
// //     const container = document.getElementById('toast-container');
// //     const toast = document.createElement('div');
// //     toast.className = `toast ${type}`;
// //     const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
// //     toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
// //     container.appendChild(toast);
// //     setTimeout(() => {
// //         toast.style.opacity = '0';
// //         setTimeout(() => toast.remove(), 300);
// //     }, 3000);
// // }













// // import { 
// //     db, collection, addDoc, updateDoc, doc, onSnapshot, query, orderBy, where 
// // } from './firebase.js';

// // let allProducts = [];
// // let allCategories = [];
// // let cart = [];
// // let currentCategory = 'all';
// // let currentPaymentMethod = 'cash'; 

// // document.addEventListener('DOMContentLoaded', () => {
// //     const dateEl = document.getElementById('currentDate');
// //     if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

// //     generateOrderID();

// //     onSnapshot(query(collection(db, "categories")), (snapshot) => {
// //         allCategories = [];
// //         snapshot.forEach(doc => allCategories.push({ id: doc.id, ...doc.data() }));
// //         renderCategoryTabs();
// //     });

// //     onSnapshot(query(collection(db, "products"), where("active", "==", true)), (snapshot) => {
// //         allProducts = [];
// //         snapshot.forEach(doc => allProducts.push({ id: doc.id, ...doc.data() }));
// //         renderPOSGrid();
// //     });

// //     document.getElementById('posSearch')?.addEventListener('keyup', (e) => {
// //         renderPOSGrid(e.target.value.toLowerCase());
// //     });
// // });

// // // --- RENDER FUNCTIONS ---
// // function renderCategoryTabs() {
// //     const container = document.getElementById('categoryTabs');
// //     let html = `<button class="cat-btn ${currentCategory === 'all' ? 'active' : ''}" onclick="window.filterPOS('all')">All Items</button>`;
// //     allCategories.forEach(c => {
// //         const active = currentCategory === c.id ? 'active' : '';
// //         html += `<button class="cat-btn ${active}" onclick="window.filterPOS('${c.id}')">${c.name}</button>`;
// //     });
// //     container.innerHTML = html;
// // }

// // function renderPOSGrid(searchTerm = '') {
// //     const grid = document.getElementById('posGrid');
// //     grid.innerHTML = '';

// //     const filtered = allProducts.filter(p => {
// //         const matchSearch = p.name.toLowerCase().includes(searchTerm);
// //         const matchCat = currentCategory === 'all' || p.category === currentCategory;
// //         return matchSearch && matchCat;
// //     });

// //     if (filtered.length === 0) {
// //         grid.innerHTML = '<div class="no-results" style="grid-column:1/-1;text-align:center;padding:30px;color:#aaa;">No items found</div>';
// //         return;
// //     }

// //     filtered.forEach(p => {
// //         const cat = allCategories.find(c => c.id === p.category) || { color: '#ccc', icon: 'fas fa-box' };
// //         const qty = p.quantity || 0;
// //         const isOutOfStock = qty <= 0;

// //         let imgHTML = '';
// //         if(p.image && p.image.trim() !== "") {
// //             imgHTML = `<img src="${p.image}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
// //                        <div class="pos-icon-fallback" style="display:none; color:${cat.color}; background:${cat.color}15"><i class="${cat.icon}"></i></div>`;
// //         } else {
// //             imgHTML = `<div class="pos-icon-fallback" style="color:${cat.color}; background:${cat.color}15"><i class="${cat.icon}"></i></div>`;
// //         }

// //         const card = document.createElement('div');
// //         card.className = `pos-card ${isOutOfStock ? 'disabled' : ''}`;
// //         card.onclick = () => !isOutOfStock && addToCart(p);
        
// //         card.innerHTML = `
// //             <div class="pos-card-img">
// //                 ${imgHTML}
// //                 <span class="stock-badge ${qty < 10 ? 'low' : ''}">${qty} Left</span>
// //             </div>
// //             <div class="pos-card-info">
// //                 <h4>${p.name}</h4>
// //                 <p class="price">₱${parseFloat(p.price).toLocaleString()}</p>
// //             </div>
// //         `;
// //         grid.appendChild(card);
// //     });
// // }

// // function renderCart() {
// //     const container = document.getElementById('cartItemsContainer');
// //     container.innerHTML = '';

// //     if (cart.length === 0) {
// //         container.innerHTML = `
// //             <div class="empty-cart-msg">
// //                 <i class="fas fa-shopping-basket"></i>
// //                 <p>No items added yet</p>
// //             </div>`;
// //         updateTotals();
// //         return;
// //     }

// //     cart.forEach((item, index) => {
// //         container.innerHTML += `
// //             <div class="cart-item">
// //                 <div class="item-info">
// //                     <h4>${item.name}</h4>
// //                     <p>₱${item.price.toLocaleString()}</p>
// //                 </div>
// //                 <div class="item-controls">
// //                     <button onclick="window.updateCartQty(${index}, -1)"><i class="fas fa-minus"></i></button>
// //                     <span>${item.qty}</span>
// //                     <button onclick="window.updateCartQty(${index}, 1)"><i class="fas fa-plus"></i></button>
// //                 </div>
// //                 <div class="item-total">
// //                     ₱${(item.price * item.qty).toLocaleString()}
// //                 </div>
// //             </div>
// //         `;
// //     });
// //     updateTotals();
// // }

// // // --- CART LOGIC ---
// // function addToCart(product) {
// //     const existing = cart.find(i => i.id === product.id);
// //     const currentQtyInCart = existing ? existing.qty : 0;
    
// //     if (currentQtyInCart + 1 > (product.quantity || 0)) {
// //         showToast("Not enough stock available!", "error");
// //         return;
// //     }

// //     if (existing) {
// //         existing.qty++;
// //     } else {
// //         cart.push({
// //             id: product.id,
// //             name: product.name,
// //             price: parseFloat(product.price),
// //             qty: 1,
// //             cost: product.cost || 0
// //         });
// //     }
// //     renderCart();
// // }

// // window.updateCartQty = function(index, change) {
// //     const item = cart[index];
// //     if (change > 0) {
// //         const product = allProducts.find(p => p.id === item.id);
// //         if (product && item.qty + 1 > product.quantity) {
// //             showToast("Max stock reached!", "error");
// //             return;
// //         }
// //     }
// //     item.qty += change;
// //     if (item.qty <= 0) cart.splice(index, 1);
// //     renderCart();
// // };

// // window.clearCart = function() {
// //     if(cart.length > 0 && confirm("Clear current order?")) {
// //         cart = [];
// //         renderCart();
// //     }
// // };

// // function updateTotals() {
// //     const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
// //     const vatDisplay = subtotal * 0.12 / 1.12; 
// //     const finalTotal = subtotal; 

// //     document.getElementById('cartSubtotal').innerText = '₱' + (finalTotal - vatDisplay).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
// //     document.getElementById('cartVat').innerText = '₱' + vatDisplay.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
// //     document.getElementById('cartTotal').innerText = '₱' + finalTotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
    
// //     window.currentTotal = finalTotal;
// // }

// // window.filterPOS = function(catId) {
// //     currentCategory = catId;
// //     renderCategoryTabs();
// //     renderPOSGrid(document.getElementById('posSearch').value);
// // };

// // // --- PAYMENT & TRANSACTION LOGIC ---

// // window.openPaymentModal = function() {
// //     if (cart.length === 0) {
// //         showToast("Cart is empty", "error");
// //         return;
// //     }
// //     document.getElementById('amountDue').innerText = '₱' + window.currentTotal.toLocaleString(undefined, {minimumFractionDigits: 2});
    
// //     // Reset inputs
// //     document.getElementById('cashAmount').value = '';
// //     document.getElementById('refNumber').value = '';
// //     document.getElementById('changeAmount').innerText = '₱0.00';
    
// //     window.selectPaymentMethod('cash');
// //     document.getElementById('paymentModal').style.display = 'flex';
// // };

// // window.closeModal = function() {
// //     document.getElementById('paymentModal').style.display = 'none';
// // };

// // window.selectPaymentMethod = function(method) {
// //     currentPaymentMethod = method;
// //     document.querySelectorAll('.method-btn').forEach(btn => btn.classList.remove('active'));
// //     document.getElementById(`btn-${method}`).classList.add('active');

// //     if(method === 'cash') {
// //         document.getElementById('cash-section').style.display = 'block';
// //         document.getElementById('ref-section').style.display = 'none';
// //         setTimeout(() => document.getElementById('cashAmount').focus(), 100);
// //     } else {
// //         document.getElementById('cash-section').style.display = 'none';
// //         document.getElementById('ref-section').style.display = 'block';
// //         setTimeout(() => document.getElementById('refNumber').focus(), 100);
// //     }
// // };

// // window.calculateChange = function() {
// //     const cash = parseFloat(document.getElementById('cashAmount').value) || 0;
// //     const diff = cash - window.currentTotal;
// //     const el = document.getElementById('changeAmount');
    
// //     // PARTIAL PAYMENT LOGIC
// //     if (diff < 0) {
// //         // Show as Balance Remaining
// //         const balance = Math.abs(diff);
// //         el.parentElement.querySelector('span').innerText = "Balance Due:";
// //         el.innerText = '₱' + balance.toLocaleString(undefined, {minimumFractionDigits: 2});
// //         el.style.color = '#f44336'; // Red
// //     } else {
// //         // Show as Change
// //         el.parentElement.querySelector('span').innerText = "Change:";
// //         el.innerText = '₱' + diff.toLocaleString(undefined, {minimumFractionDigits: 2});
// //         el.style.color = '#27ae60'; // Green
// //     }
// // };

// // window.processTransaction = async function() {
// //     let paymentDetails = { method: currentPaymentMethod };
// //     let status = 'Completed';
// //     let balance = 0;
    
// //     // VALIDATION & PARTIAL LOGIC
// //     if (currentPaymentMethod === 'cash') {
// //         const cash = parseFloat(document.getElementById('cashAmount').value) || 0;
        
// //         if (cash <= 0) {
// //             showToast("Enter a valid amount", "error");
// //             return;
// //         }

// //         if (cash < window.currentTotal) {
// //             // PARTIAL PAYMENT
// //             status = 'Partial';
// //             balance = window.currentTotal - cash;
// //             paymentDetails.cashReceived = cash;
// //             paymentDetails.change = 0;
// //             showToast("Recording as Partial Payment...", "info");
// //         } else {
// //             // FULL PAYMENT
// //             paymentDetails.cashReceived = cash;
// //             paymentDetails.change = cash - window.currentTotal;
// //         }
// //     } else {
// //         const ref = document.getElementById('refNumber').value;
// //         if(!ref) {
// //             showToast("Reference Number Required!", "error");
// //             return;
// //         }
// //         paymentDetails.referenceNumber = ref;
// //         paymentDetails.cashReceived = window.currentTotal;
// //         paymentDetails.change = 0;
// //     }

// //     const orderId = document.getElementById('orderNumber').innerText;
    
// //     const transaction = {
// //         orderId: orderId,
// //         date: new Date(),
// //         items: cart,
// //         subtotal: window.currentTotal, 
// //         totalAmount: window.currentTotal,
// //         balance: balance, // Track remaining balance
// //         amountPaid: paymentDetails.cashReceived, // Track paid amount
// //         ...paymentDetails, 
// //         status: status // 'Completed' or 'Partial'
// //     };

// //     try {
// //         await addDoc(collection(db, "transactions"), transaction);

// //         const updates = cart.map(item => {
// //             const productRef = doc(db, "products", item.id);
// //             const currentP = allProducts.find(p => p.id === item.id);
// //             const newQty = (currentP.quantity || 0) - item.qty;
// //             return updateDoc(productRef, { quantity: newQty });
// //         });

// //         await Promise.all(updates);

// //         showToast("Transaction Saved!");
// //         window.closeModal();
// //         cart = [];
// //         renderCart();
// //         generateOrderID();

// //     } catch (e) {
// //         console.error(e);
// //         showToast("Transaction Failed: " + e.message, "error");
// //     }
// // };

// // function generateOrderID() {
// //     const id = 'ORD-' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
// //     document.getElementById('orderNumber').innerText = id;
// // }

// // function showToast(message, type = 'success') {
// //     const container = document.getElementById('toast-container');
// //     const toast = document.createElement('div');
// //     toast.className = `toast ${type}`;
// //     const icon = type === 'success' ? 'fa-check-circle' : (type === 'info' ? 'fa-info-circle' : 'fa-exclamation-circle');
// //     toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
// //     container.appendChild(toast);
// //     setTimeout(() => {
// //         toast.style.opacity = '0';
// //         setTimeout(() => toast.remove(), 300);
// //     }, 3000);
// // }







// import { 
//     db, collection, addDoc, updateDoc, doc, onSnapshot, query, orderBy, where 
// } from './firebase.js';

// let allProducts = [];
// let allCategories = [];
// let cart = [];
// let currentCategory = 'all';
// let currentPaymentMethod = 'cash'; 

// document.addEventListener('DOMContentLoaded', () => {
//     // 1. Initialize Theme (Dark Mode)
//     initTheme();

//     const dateEl = document.getElementById('currentDate');
//     if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

//     generateOrderID();

//     onSnapshot(query(collection(db, "categories")), (snapshot) => {
//         allCategories = [];
//         snapshot.forEach(doc => allCategories.push({ id: doc.id, ...doc.data() }));
//         renderCategoryTabs();
//     });

//     onSnapshot(query(collection(db, "products"), where("active", "==", true)), (snapshot) => {
//         allProducts = [];
//         snapshot.forEach(doc => allProducts.push({ id: doc.id, ...doc.data() }));
//         renderPOSGrid();
//     });

//     document.getElementById('posSearch')?.addEventListener('keyup', (e) => {
//         renderPOSGrid(e.target.value.toLowerCase());
//     });
// });

// // --- THEME INIT ---
// function initTheme() {
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//         document.body.classList.add('dark-mode');
//     }
// }

// // --- RENDER FUNCTIONS ---
// function renderCategoryTabs() {
//     const container = document.getElementById('categoryTabs');
//     let html = `<button class="cat-btn ${currentCategory === 'all' ? 'active' : ''}" onclick="window.filterPOS('all')">All Items</button>`;
//     allCategories.forEach(c => {
//         const active = currentCategory === c.id ? 'active' : '';
//         html += `<button class="cat-btn ${active}" onclick="window.filterPOS('${c.id}')">${c.name}</button>`;
//     });
//     container.innerHTML = html;
// }

// function renderPOSGrid(searchTerm = '') {
//     const grid = document.getElementById('posGrid');
//     grid.innerHTML = '';

//     const filtered = allProducts.filter(p => {
//         const matchSearch = p.name.toLowerCase().includes(searchTerm);
//         const matchCat = currentCategory === 'all' || p.category === currentCategory;
//         return matchSearch && matchCat;
//     });

//     if (filtered.length === 0) {
//         grid.innerHTML = '<div class="no-results" style="grid-column:1/-1;text-align:center;padding:30px;color:var(--text-grey);">No items found</div>';
//         return;
//     }

//     filtered.forEach(p => {
//         const cat = allCategories.find(c => c.id === p.category) || { color: '#ccc', icon: 'fas fa-box' };
//         const qty = p.quantity || 0;
//         const isOutOfStock = qty <= 0;

//         let imgHTML = '';
//         if(p.image && p.image.trim() !== "") {
//             imgHTML = `<img src="${p.image}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
//                        <div class="pos-icon-fallback" style="display:none; color:${cat.color}; background:${cat.color}15"><i class="${cat.icon}"></i></div>`;
//         } else {
//             imgHTML = `<div class="pos-icon-fallback" style="color:${cat.color}; background:${cat.color}15"><i class="${cat.icon}"></i></div>`;
//         }

//         const card = document.createElement('div');
//         card.className = `pos-card ${isOutOfStock ? 'disabled' : ''}`;
//         card.onclick = () => !isOutOfStock && addToCart(p);
        
//         card.innerHTML = `
//             <div class="pos-card-img">
//                 ${imgHTML}
//                 <span class="stock-badge ${qty < 10 ? 'low' : ''}">${qty} Left</span>
//             </div>
//             <div class="pos-card-info">
//                 <h4>${p.name}</h4>
//                 <p class="price">₱${parseFloat(p.price).toLocaleString()}</p>
//             </div>
//         `;
//         grid.appendChild(card);
//     });
// }

// function renderCart() {
//     const container = document.getElementById('cartItemsContainer');
//     container.innerHTML = '';

//     if (cart.length === 0) {
//         container.innerHTML = `
//             <div class="empty-cart-msg">
//                 <i class="fas fa-shopping-basket"></i>
//                 <p>No items added yet</p>
//             </div>`;
//         updateTotals();
//         return;
//     }

//     cart.forEach((item, index) => {
//         container.innerHTML += `
//             <div class="cart-item">
//                 <div class="item-info">
//                     <h4>${item.name}</h4>
//                     <p>₱${item.price.toLocaleString()}</p>
//                 </div>
//                 <div class="item-controls">
//                     <button onclick="window.updateCartQty(${index}, -1)"><i class="fas fa-minus"></i></button>
//                     <span>${item.qty}</span>
//                     <button onclick="window.updateCartQty(${index}, 1)"><i class="fas fa-plus"></i></button>
//                 </div>
//                 <div class="item-total">
//                     ₱${(item.price * item.qty).toLocaleString()}
//                 </div>
//             </div>
//         `;
//     });
//     updateTotals();
// }

// // --- CART LOGIC ---
// function addToCart(product) {
//     const existing = cart.find(i => i.id === product.id);
//     const currentQtyInCart = existing ? existing.qty : 0;
    
//     if (currentQtyInCart + 1 > (product.quantity || 0)) {
//         showToast("Not enough stock available!", "error");
//         return;
//     }

//     if (existing) {
//         existing.qty++;
//     } else {
//         cart.push({
//             id: product.id,
//             name: product.name,
//             price: parseFloat(product.price),
//             qty: 1,
//             cost: product.cost || 0
//         });
//     }
//     renderCart();
// }

// window.updateCartQty = function(index, change) {
//     const item = cart[index];
//     if (change > 0) {
//         const product = allProducts.find(p => p.id === item.id);
//         if (product && item.qty + 1 > product.quantity) {
//             showToast("Max stock reached!", "error");
//             return;
//         }
//     }
//     item.qty += change;
//     if (item.qty <= 0) cart.splice(index, 1);
//     renderCart();
// };

// window.clearCart = function() {
//     if(cart.length > 0 && confirm("Clear current order?")) {
//         cart = [];
//         renderCart();
//     }
// };

// function updateTotals() {
//     const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
//     const vatDisplay = subtotal * 0.12 / 1.12; 
//     const finalTotal = subtotal; 

//     document.getElementById('cartSubtotal').innerText = '₱' + (finalTotal - vatDisplay).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
//     document.getElementById('cartVat').innerText = '₱' + vatDisplay.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
//     document.getElementById('cartTotal').innerText = '₱' + finalTotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
    
//     window.currentTotal = finalTotal;
// }

// window.filterPOS = function(catId) {
//     currentCategory = catId;
//     renderCategoryTabs();
//     renderPOSGrid(document.getElementById('posSearch').value);
// };

// // --- PAYMENT & TRANSACTION LOGIC ---

// window.openPaymentModal = function() {
//     if (cart.length === 0) {
//         showToast("Cart is empty", "error");
//         return;
//     }
//     document.getElementById('amountDue').innerText = '₱' + window.currentTotal.toLocaleString(undefined, {minimumFractionDigits: 2});
    
//     // Reset inputs
//     document.getElementById('cashAmount').value = '';
//     document.getElementById('refNumber').value = '';
//     document.getElementById('changeAmount').innerText = '₱0.00';
    
//     window.selectPaymentMethod('cash');
//     document.getElementById('paymentModal').style.display = 'flex';
// };

// window.closeModal = function() {
//     document.getElementById('paymentModal').style.display = 'none';
// };

// window.selectPaymentMethod = function(method) {
//     currentPaymentMethod = method;
//     document.querySelectorAll('.method-btn').forEach(btn => btn.classList.remove('active'));
//     document.getElementById(`btn-${method}`).classList.add('active');

//     if(method === 'cash') {
//         document.getElementById('cash-section').style.display = 'block';
//         document.getElementById('ref-section').style.display = 'none';
//         setTimeout(() => document.getElementById('cashAmount').focus(), 100);
//     } else {
//         document.getElementById('cash-section').style.display = 'none';
//         document.getElementById('ref-section').style.display = 'block';
//         setTimeout(() => document.getElementById('refNumber').focus(), 100);
//     }
// };

// window.calculateChange = function() {
//     const cash = parseFloat(document.getElementById('cashAmount').value) || 0;
//     const diff = cash - window.currentTotal;
//     const el = document.getElementById('changeAmount');
    
//     if (diff < 0) {
//         const balance = Math.abs(diff);
//         el.parentElement.querySelector('span').innerText = "Balance Due:";
//         el.innerText = '₱' + balance.toLocaleString(undefined, {minimumFractionDigits: 2});
//         el.style.color = '#f44336';
//     } else {
//         el.parentElement.querySelector('span').innerText = "Change:";
//         el.innerText = '₱' + diff.toLocaleString(undefined, {minimumFractionDigits: 2});
//         el.style.color = '#27ae60';
//     }
// };

// window.processTransaction = async function() {
//     let paymentDetails = { method: currentPaymentMethod };
//     let status = 'Completed';
//     let balance = 0;
    
//     if (currentPaymentMethod === 'cash') {
//         const cash = parseFloat(document.getElementById('cashAmount').value) || 0;
        
//         if (cash <= 0) {
//             showToast("Enter a valid amount", "error");
//             return;
//         }

//         if (cash < window.currentTotal) {
//             status = 'Partial';
//             balance = window.currentTotal - cash;
//             paymentDetails.cashReceived = cash;
//             paymentDetails.change = 0;
//             showToast("Recording as Partial Payment...", "info");
//         } else {
//             paymentDetails.cashReceived = cash;
//             paymentDetails.change = cash - window.currentTotal;
//         }
//     } else {
//         const ref = document.getElementById('refNumber').value;
//         if(!ref) {
//             showToast("Reference Number Required!", "error");
//             return;
//         }
//         paymentDetails.referenceNumber = ref;
//         paymentDetails.cashReceived = window.currentTotal;
//         paymentDetails.change = 0;
//     }

//     const orderId = document.getElementById('orderNumber').innerText;
    
//     const transaction = {
//         orderId: orderId,
//         date: new Date(),
//         items: cart,
//         subtotal: window.currentTotal, 
//         totalAmount: window.currentTotal,
//         balance: balance,
//         amountPaid: paymentDetails.cashReceived,
//         ...paymentDetails, 
//         status: status
//     };

//     try {
//         await addDoc(collection(db, "transactions"), transaction);

//         const updates = cart.map(item => {
//             const productRef = doc(db, "products", item.id);
//             const currentP = allProducts.find(p => p.id === item.id);
//             const newQty = (currentP.quantity || 0) - item.qty;
//             return updateDoc(productRef, { quantity: newQty });
//         });

//         await Promise.all(updates);

//         showToast("Transaction Saved!");
//         window.closeModal();
//         cart = [];
//         renderCart();
//         generateOrderID();

//     } catch (e) {
//         console.error(e);
//         showToast("Transaction Failed: " + e.message, "error");
//     }
// };

// function generateOrderID() {
//     const id = 'ORD-' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
//     document.getElementById('orderNumber').innerText = id;
// }

// function showToast(message, type = 'success') {
//     const container = document.getElementById('toast-container');
//     const toast = document.createElement('div');
//     toast.className = `toast ${type}`;
//     const icon = type === 'success' ? 'fa-check-circle' : (type === 'info' ? 'fa-info-circle' : 'fa-exclamation-circle');
//     toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
//     container.appendChild(toast);
//     setTimeout(() => {
//         toast.style.opacity = '0';
//         setTimeout(() => toast.remove(), 300);
//     }, 3000);
// }







//finale code






// import { 
//     db, collection, addDoc, updateDoc, doc, onSnapshot, query, orderBy, where 
// } from './firebase.js';

// let allProducts = [];
// let allCategories = [];
// let cart = [];
// let currentCategory = 'all';
// let currentPaymentMethod = 'cash'; 

// document.addEventListener('DOMContentLoaded', () => {
//     // 1. Initialize Theme (Dark Mode)
//     initTheme();

//     const dateEl = document.getElementById('currentDate');
//     if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

//     generateOrderID();

//     onSnapshot(query(collection(db, "categories")), (snapshot) => {
//         allCategories = [];
//         snapshot.forEach(doc => allCategories.push({ id: doc.id, ...doc.data() }));
//         renderCategoryTabs();
//     });

//     onSnapshot(query(collection(db, "products"), where("active", "==", true)), (snapshot) => {
//         allProducts = [];
//         snapshot.forEach(doc => allProducts.push({ id: doc.id, ...doc.data() }));
//         renderPOSGrid();
//     });

//     document.getElementById('posSearch')?.addEventListener('keyup', (e) => {
//         renderPOSGrid(e.target.value.toLowerCase());
//     });
// });

// // --- THEME INIT ---
// function initTheme() {
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//         document.body.classList.add('dark-mode');
//     }
// }

// // --- RENDER FUNCTIONS ---
// function renderCategoryTabs() {
//     const container = document.getElementById('categoryTabs');
//     let html = `<button class="cat-btn ${currentCategory === 'all' ? 'active' : ''}" onclick="window.filterPOS('all')">All Items</button>`;
//     allCategories.forEach(c => {
//         const active = currentCategory === c.id ? 'active' : '';
//         html += `<button class="cat-btn ${active}" onclick="window.filterPOS('${c.id}')">${c.name}</button>`;
//     });
//     container.innerHTML = html;
// }

// function renderPOSGrid(searchTerm = '') {
//     const grid = document.getElementById('posGrid');
//     grid.innerHTML = '';

//     const filtered = allProducts.filter(p => {
//         const matchSearch = p.name.toLowerCase().includes(searchTerm);
//         const matchCat = currentCategory === 'all' || p.category === currentCategory;
//         return matchSearch && matchCat;
//     });

//     if (filtered.length === 0) {
//         grid.innerHTML = '<div class="no-results" style="grid-column:1/-1;text-align:center;padding:30px;color:var(--text-grey);">No items found</div>';
//         return;
//     }

//     filtered.forEach(p => {
//         const cat = allCategories.find(c => c.id === p.category) || { color: '#ccc', icon: 'fas fa-box' };
//         const qty = p.quantity || 0;
//         const isOutOfStock = qty <= 0;

//         let imgHTML = '';
//         if(p.image && p.image.trim() !== "") {
//             imgHTML = `<img src="${p.image}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
//                        <div class="pos-icon-fallback" style="display:none; color:${cat.color}; background:${cat.color}15"><i class="${cat.icon}"></i></div>`;
//         } else {
//             imgHTML = `<div class="pos-icon-fallback" style="color:${cat.color}; background:${cat.color}15"><i class="${cat.icon}"></i></div>`;
//         }

//         const card = document.createElement('div');
//         card.className = `pos-card ${isOutOfStock ? 'disabled' : ''}`;
//         card.onclick = () => !isOutOfStock && addToCart(p);
        
//         card.innerHTML = `
//             <div class="pos-card-img">
//                 ${imgHTML}
//                 <span class="stock-badge ${qty < 10 ? 'low' : ''}">${qty} Left</span>
//             </div>
//             <div class="pos-card-info">
//                 <h4>${p.name}</h4>
//                 <p class="price">₱${parseFloat(p.price).toLocaleString()}</p>
//             </div>
//         `;
//         grid.appendChild(card);
//     });
// }

// function renderCart() {
//     const container = document.getElementById('cartItemsContainer');
//     container.innerHTML = '';

//     if (cart.length === 0) {
//         container.innerHTML = `
//             <div class="empty-cart-msg">
//                 <i class="fas fa-shopping-basket"></i>
//                 <p>No items added yet</p>
//             </div>`;
//         updateTotals();
//         return;
//     }

//     cart.forEach((item, index) => {
//         container.innerHTML += `
//             <div class="cart-item">
//                 <div class="item-info">
//                     <h4>${item.name}</h4>
//                     <p>₱${item.price.toLocaleString()}</p>
//                 </div>
//                 <div class="item-controls">
//                     <button onclick="window.updateCartQty(${index}, -1)"><i class="fas fa-minus"></i></button>
//                     <span>${item.qty}</span>
//                     <button onclick="window.updateCartQty(${index}, 1)"><i class="fas fa-plus"></i></button>
//                 </div>
//                 <div class="item-total">
//                     ₱${(item.price * item.qty).toLocaleString()}
//                 </div>
//             </div>
//         `;
//     });
//     updateTotals();
// }

// // --- CART LOGIC ---
// function addToCart(product) {
//     const existing = cart.find(i => i.id === product.id);
//     const currentQtyInCart = existing ? existing.qty : 0;
    
//     if (currentQtyInCart + 1 > (product.quantity || 0)) {
//         showToast("Not enough stock available!", "error");
//         return;
//     }

//     if (existing) {
//         existing.qty++;
//     } else {
//         cart.push({
//             id: product.id,
//             name: product.name,
//             price: parseFloat(product.price),
//             qty: 1,
//             cost: product.cost || 0
//         });
//     }
//     renderCart();
// }

// window.updateCartQty = function(index, change) {
//     const item = cart[index];
//     if (change > 0) {
//         const product = allProducts.find(p => p.id === item.id);
//         if (product && item.qty + 1 > product.quantity) {
//             showToast("Max stock reached!", "error");
//             return;
//         }
//     }
//     item.qty += change;
//     if (item.qty <= 0) cart.splice(index, 1);
//     renderCart();
// };

// window.clearCart = function() {
//     if(cart.length > 0 && confirm("Clear current order?")) {
//         cart = [];
//         renderCart();
//     }
// };

// function updateTotals() {
//     const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
//     const vatDisplay = subtotal * 0.12 / 1.12; 
//     const finalTotal = subtotal; 

//     document.getElementById('cartSubtotal').innerText = '₱' + (finalTotal - vatDisplay).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
//     document.getElementById('cartVat').innerText = '₱' + vatDisplay.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
//     document.getElementById('cartTotal').innerText = '₱' + finalTotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
    
//     window.currentTotal = finalTotal;
// }

// window.filterPOS = function(catId) {
//     currentCategory = catId;
//     renderCategoryTabs();
//     renderPOSGrid(document.getElementById('posSearch').value);
// };

// // --- PAYMENT & TRANSACTION LOGIC ---

// window.openPaymentModal = function() {
//     if (cart.length === 0) {
//         showToast("Cart is empty", "error");
//         return;
//     }
//     document.getElementById('amountDue').innerText = '₱' + window.currentTotal.toLocaleString(undefined, {minimumFractionDigits: 2});
    
//     // Reset inputs
//     document.getElementById('cashAmount').value = '';
//     document.getElementById('refNumber').value = '';
//     document.getElementById('changeAmount').innerText = '₱0.00';
    
//     window.selectPaymentMethod('cash');
//     document.getElementById('paymentModal').style.display = 'flex';
// };

// window.closeModal = function() {
//     document.getElementById('paymentModal').style.display = 'none';
// };

// window.selectPaymentMethod = function(method) {
//     currentPaymentMethod = method;
//     document.querySelectorAll('.method-btn').forEach(btn => btn.classList.remove('active'));
//     document.getElementById(`btn-${method}`).classList.add('active');

//     if(method === 'cash') {
//         document.getElementById('cash-section').style.display = 'block';
//         document.getElementById('ref-section').style.display = 'none';
//         setTimeout(() => document.getElementById('cashAmount').focus(), 100);
//     } else {
//         document.getElementById('cash-section').style.display = 'none';
//         document.getElementById('ref-section').style.display = 'block';
//         setTimeout(() => document.getElementById('refNumber').focus(), 100);
//     }
// };

// window.calculateChange = function() {
//     const cash = parseFloat(document.getElementById('cashAmount').value) || 0;
//     const diff = cash - window.currentTotal;
//     const el = document.getElementById('changeAmount');
    
//     if (diff < 0) {
//         const balance = Math.abs(diff);
//         el.parentElement.querySelector('span').innerText = "Balance Due:";
//         el.innerText = '₱' + balance.toLocaleString(undefined, {minimumFractionDigits: 2});
//         el.style.color = '#f44336';
//     } else {
//         el.parentElement.querySelector('span').innerText = "Change:";
//         el.innerText = '₱' + diff.toLocaleString(undefined, {minimumFractionDigits: 2});
//         el.style.color = '#27ae60';
//     }
// };

// window.processTransaction = async function() {
//     let paymentDetails = { method: currentPaymentMethod };
//     let status = 'Completed';
//     let balance = 0;
    
//     if (currentPaymentMethod === 'cash') {
//         const cash = parseFloat(document.getElementById('cashAmount').value) || 0;
        
//         if (cash <= 0) {
//             showToast("Enter a valid amount", "error");
//             return;
//         }

//         if (cash < window.currentTotal) {
//             status = 'Partial';
//             balance = window.currentTotal - cash;
//             paymentDetails.cashReceived = cash;
//             paymentDetails.change = 0;
//             showToast("Recording as Partial Payment...", "info");
//         } else {
//             paymentDetails.cashReceived = cash;
//             paymentDetails.change = cash - window.currentTotal;
//         }
//     } else {
//         const ref = document.getElementById('refNumber').value;
//         if(!ref) {
//             showToast("Reference Number Required!", "error");
//             return;
//         }
//         paymentDetails.referenceNumber = ref;
//         paymentDetails.cashReceived = window.currentTotal;
//         paymentDetails.change = 0;
//     }

//     const orderId = document.getElementById('orderNumber').innerText;
    
//     const transaction = {
//         orderId: orderId,
//         date: new Date(),
//         items: cart,
//         subtotal: window.currentTotal, 
//         totalAmount: window.currentTotal,
//         balance: balance,
//         amountPaid: paymentDetails.cashReceived,
//         ...paymentDetails, 
//         status: status
//     };

//     try {
//         await addDoc(collection(db, "transactions"), transaction);

//         const updates = cart.map(item => {
//             const productRef = doc(db, "products", item.id);
//             const currentP = allProducts.find(p => p.id === item.id);
//             const newQty = (currentP.quantity || 0) - item.qty;
//             return updateDoc(productRef, { quantity: newQty });
//         });

//         await Promise.all(updates);

//         showToast("Transaction Saved!");
//         window.closeModal();
//         cart = [];
//         renderCart();
//         generateOrderID();

//     } catch (e) {
//         console.error(e);
//         showToast("Transaction Failed: " + e.message, "error");
//     }
// };

// function generateOrderID() {
//     const id = 'ORD-' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
//     document.getElementById('orderNumber').innerText = id;
// }

// function showToast(message, type = 'success') {
//     const container = document.getElementById('toast-container');
//     const toast = document.createElement('div');
//     toast.className = `toast ${type}`;
//     const icon = type === 'success' ? 'fa-check-circle' : (type === 'info' ? 'fa-info-circle' : 'fa-exclamation-circle');
//     toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
//     container.appendChild(toast);
//     setTimeout(() => {
//         toast.style.opacity = '0';
//         setTimeout(() => toast.remove(), 300);
//     }, 3000);
// }











// import { 
//     db, collection, addDoc, updateDoc, doc, onSnapshot, query, orderBy, where 
// } from './firebase.js';

// let allProducts = [];
// let allCategories = [];
// let cart = [];
// let currentCategory = 'all';
// let currentPaymentMethod = 'cash'; 

// document.addEventListener('DOMContentLoaded', () => {
//     // 1. Initialize Theme (Dark Mode)
//     initTheme();

//     // 2. CHECK ROLE & ADJUST UI
//     const role = localStorage.getItem('userRole'); // Set by auth.js on login
//     const logoutBtn = document.getElementById('cashierLogoutBtn');
    
//     // Select sidebar elements to hide for cashier
//     const sidebarLinks = document.querySelector('.nav-links'); 
//     const inventoryLinks = document.querySelectorAll('.nav-links')[1]; // Assuming Inventory is the 2nd UL
//     const menuLabels = document.querySelectorAll('.menu-label');

//     if (role === 'cashier') {
//         // --- CASHIER: Show Logout, Hide Sidebar Menu ---
//         if(logoutBtn) logoutBtn.style.display = 'flex';
        
//         // Hide sidebar navigation links so they can't leave POS
//         if(sidebarLinks) sidebarLinks.style.display = 'none';
//         if(inventoryLinks) inventoryLinks.style.display = 'none';
//         menuLabels.forEach(l => l.style.display = 'none');
        
//     } else {
//         // --- ADMIN: Hide Logout (Sidebar handles navigation) ---
//         if(logoutBtn) logoutBtn.style.display = 'none';
        
//         // Ensure sidebar is visible for Admin
//         if(sidebarLinks) sidebarLinks.style.display = 'block';
//         if(inventoryLinks) inventoryLinks.style.display = 'block';
//         menuLabels.forEach(l => l.style.display = 'block');
//     }

//     const dateEl = document.getElementById('currentDate');
//     if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

//     generateOrderID();

//     onSnapshot(query(collection(db, "categories")), (snapshot) => {
//         allCategories = [];
//         snapshot.forEach(doc => allCategories.push({ id: doc.id, ...doc.data() }));
//         renderCategoryTabs();
//     });

//     onSnapshot(query(collection(db, "products"), where("active", "==", true)), (snapshot) => {
//         allProducts = [];
//         snapshot.forEach(doc => allProducts.push({ id: doc.id, ...doc.data() }));
//         renderPOSGrid();
//     });

//     document.getElementById('posSearch')?.addEventListener('keyup', (e) => {
//         renderPOSGrid(e.target.value.toLowerCase());
//     });
// });

// // --- THEME INIT ---
// function initTheme() {
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//         document.body.classList.add('dark-mode');
//     }
// }

// // --- RENDER FUNCTIONS ---
// function renderCategoryTabs() {
//     const container = document.getElementById('categoryTabs');
//     let html = `<button class="cat-btn ${currentCategory === 'all' ? 'active' : ''}" onclick="window.filterPOS('all')">All Items</button>`;
//     allCategories.forEach(c => {
//         const active = currentCategory === c.id ? 'active' : '';
//         html += `<button class="cat-btn ${active}" onclick="window.filterPOS('${c.id}')">${c.name}</button>`;
//     });
//     container.innerHTML = html;
// }

// function renderPOSGrid(searchTerm = '') {
//     const grid = document.getElementById('posGrid');
//     grid.innerHTML = '';

//     const filtered = allProducts.filter(p => {
//         const matchSearch = p.name.toLowerCase().includes(searchTerm);
//         const matchCat = currentCategory === 'all' || p.category === currentCategory;
//         return matchSearch && matchCat;
//     });

//     if (filtered.length === 0) {
//         grid.innerHTML = '<div class="no-results" style="grid-column:1/-1;text-align:center;padding:30px;color:var(--text-grey);">No items found</div>';
//         return;
//     }

//     filtered.forEach(p => {
//         const cat = allCategories.find(c => c.id === p.category) || { color: '#ccc', icon: 'fas fa-box' };
//         const qty = p.quantity || 0;
//         const isOutOfStock = qty <= 0;

//         let imgHTML = '';
//         if(p.image && p.image.trim() !== "") {
//             imgHTML = `<img src="${p.image}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
//                        <div class="pos-icon-fallback" style="display:none; color:${cat.color}; background:${cat.color}15"><i class="${cat.icon}"></i></div>`;
//         } else {
//             imgHTML = `<div class="pos-icon-fallback" style="color:${cat.color}; background:${cat.color}15"><i class="${cat.icon}"></i></div>`;
//         }

//         const card = document.createElement('div');
//         card.className = `pos-card ${isOutOfStock ? 'disabled' : ''}`;
//         card.onclick = () => !isOutOfStock && addToCart(p);
        
//         card.innerHTML = `
//             <div class="pos-card-img">
//                 ${imgHTML}
//                 <span class="stock-badge ${qty < 10 ? 'low' : ''}">${qty} Left</span>
//             </div>
//             <div class="pos-card-info">
//                 <h4>${p.name}</h4>
//                 <p class="price">₱${parseFloat(p.price).toLocaleString()}</p>
//             </div>
//         `;
//         grid.appendChild(card);
//     });
// }

// function renderCart() {
//     const container = document.getElementById('cartItemsContainer');
//     container.innerHTML = '';

//     if (cart.length === 0) {
//         container.innerHTML = `
//             <div class="empty-cart-msg">
//                 <i class="fas fa-shopping-basket"></i>
//                 <p>No items added yet</p>
//             </div>`;
//         updateTotals();
//         return;
//     }

//     cart.forEach((item, index) => {
//         container.innerHTML += `
//             <div class="cart-item">
//                 <div class="item-info">
//                     <h4>${item.name}</h4>
//                     <p>₱${item.price.toLocaleString()}</p>
//                 </div>
//                 <div class="item-controls">
//                     <button onclick="window.updateCartQty(${index}, -1)"><i class="fas fa-minus"></i></button>
//                     <span>${item.qty}</span>
//                     <button onclick="window.updateCartQty(${index}, 1)"><i class="fas fa-plus"></i></button>
//                 </div>
//                 <div class="item-total">
//                     ₱${(item.price * item.qty).toLocaleString()}
//                 </div>
//             </div>
//         `;
//     });
//     updateTotals();
// }

// // --- CART LOGIC ---
// function addToCart(product) {
//     const existing = cart.find(i => i.id === product.id);
//     const currentQtyInCart = existing ? existing.qty : 0;
    
//     if (currentQtyInCart + 1 > (product.quantity || 0)) {
//         showToast("Not enough stock available!", "error");
//         return;
//     }

//     if (existing) {
//         existing.qty++;
//     } else {
//         cart.push({
//             id: product.id,
//             name: product.name,
//             price: parseFloat(product.price),
//             qty: 1,
//             cost: product.cost || 0
//         });
//     }
//     renderCart();
// }

// window.updateCartQty = function(index, change) {
//     const item = cart[index];
//     if (change > 0) {
//         const product = allProducts.find(p => p.id === item.id);
//         if (product && item.qty + 1 > product.quantity) {
//             showToast("Max stock reached!", "error");
//             return;
//         }
//     }
//     item.qty += change;
//     if (item.qty <= 0) cart.splice(index, 1);
//     renderCart();
// };

// window.clearCart = function() {
//     if(cart.length > 0 && confirm("Clear current order?")) {
//         cart = [];
//         renderCart();
//     }
// };

// function updateTotals() {
//     const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
//     const vatDisplay = subtotal * 0.12 / 1.12; 
//     const finalTotal = subtotal; 

//     document.getElementById('cartSubtotal').innerText = '₱' + (finalTotal - vatDisplay).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
//     document.getElementById('cartVat').innerText = '₱' + vatDisplay.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
//     document.getElementById('cartTotal').innerText = '₱' + finalTotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
    
//     window.currentTotal = finalTotal;
// }

// window.filterPOS = function(catId) {
//     currentCategory = catId;
//     renderCategoryTabs();
//     renderPOSGrid(document.getElementById('posSearch').value);
// };

// // --- PAYMENT & TRANSACTION LOGIC ---

// window.openPaymentModal = function() {
//     if (cart.length === 0) {
//         showToast("Cart is empty", "error");
//         return;
//     }
//     document.getElementById('amountDue').innerText = '₱' + window.currentTotal.toLocaleString(undefined, {minimumFractionDigits: 2});
    
//     // Reset inputs
//     document.getElementById('cashAmount').value = '';
//     document.getElementById('refNumber').value = '';
//     document.getElementById('changeAmount').innerText = '₱0.00';
    
//     window.selectPaymentMethod('cash');
//     document.getElementById('paymentModal').style.display = 'flex';
// };

// window.closeModal = function() {
//     document.getElementById('paymentModal').style.display = 'none';
// };

// window.selectPaymentMethod = function(method) {
//     currentPaymentMethod = method;
//     document.querySelectorAll('.method-btn').forEach(btn => btn.classList.remove('active'));
//     document.getElementById(`btn-${method}`).classList.add('active');

//     if(method === 'cash') {
//         document.getElementById('cash-section').style.display = 'block';
//         document.getElementById('ref-section').style.display = 'none';
//         setTimeout(() => document.getElementById('cashAmount').focus(), 100);
//     } else {
//         document.getElementById('cash-section').style.display = 'none';
//         document.getElementById('ref-section').style.display = 'block';
//         setTimeout(() => document.getElementById('refNumber').focus(), 100);
//     }
// };

// window.calculateChange = function() {
//     const cash = parseFloat(document.getElementById('cashAmount').value) || 0;
//     const diff = cash - window.currentTotal;
//     const el = document.getElementById('changeAmount');
    
//     if (diff < 0) {
//         const balance = Math.abs(diff);
//         el.parentElement.querySelector('span').innerText = "Balance Due:";
//         el.innerText = '₱' + balance.toLocaleString(undefined, {minimumFractionDigits: 2});
//         el.style.color = '#f44336';
//     } else {
//         el.parentElement.querySelector('span').innerText = "Change:";
//         el.innerText = '₱' + diff.toLocaleString(undefined, {minimumFractionDigits: 2});
//         el.style.color = '#27ae60';
//     }
// };

// window.processTransaction = async function() {
//     let paymentDetails = { method: currentPaymentMethod };
//     let status = 'Completed';
//     let balance = 0;
    
//     if (currentPaymentMethod === 'cash') {
//         const cash = parseFloat(document.getElementById('cashAmount').value) || 0;
        
//         if (cash <= 0) {
//             showToast("Enter a valid amount", "error");
//             return;
//         }

//         if (cash < window.currentTotal) {
//             status = 'Partial';
//             balance = window.currentTotal - cash;
//             paymentDetails.cashReceived = cash;
//             paymentDetails.change = 0;
//             showToast("Recording as Partial Payment...", "info");
//         } else {
//             paymentDetails.cashReceived = cash;
//             paymentDetails.change = cash - window.currentTotal;
//         }
//     } else {
//         const ref = document.getElementById('refNumber').value;
//         if(!ref) {
//             showToast("Reference Number Required!", "error");
//             return;
//         }
//         paymentDetails.referenceNumber = ref;
//         paymentDetails.cashReceived = window.currentTotal;
//         paymentDetails.change = 0;
//     }

//     const orderId = document.getElementById('orderNumber').innerText;
    
//     const transaction = {
//         orderId: orderId,
//         date: new Date(),
//         items: cart,
//         subtotal: window.currentTotal, 
//         totalAmount: window.currentTotal,
//         balance: balance,
//         amountPaid: paymentDetails.cashReceived,
//         ...paymentDetails, 
//         status: status
//     };

//     try {
//         await addDoc(collection(db, "transactions"), transaction);

//         const updates = cart.map(item => {
//             const productRef = doc(db, "products", item.id);
//             const currentP = allProducts.find(p => p.id === item.id);
//             const newQty = (currentP.quantity || 0) - item.qty;
//             return updateDoc(productRef, { quantity: newQty });
//         });

//         await Promise.all(updates);

//         showToast("Transaction Saved!");
//         window.closeModal();
//         cart = [];
//         renderCart();
//         generateOrderID();

//     } catch (e) {
//         console.error(e);
//         showToast("Transaction Failed: " + e.message, "error");
//     }
// };

// function generateOrderID() {
//     const id = 'ORD-' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
//     document.getElementById('orderNumber').innerText = id;
// }

// function showToast(message, type = 'success') {
//     const container = document.getElementById('toast-container');
//     const toast = document.createElement('div');
//     toast.className = `toast ${type}`;
//     const icon = type === 'success' ? 'fa-check-circle' : (type === 'info' ? 'fa-info-circle' : 'fa-exclamation-circle');
//     toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
//     container.appendChild(toast);
//     setTimeout(() => {
//         toast.style.opacity = '0';
//         setTimeout(() => toast.remove(), 300);
//     }, 3000);
// }




//finale code 2/2/26



// import { 
//     db, collection, addDoc, updateDoc, doc, onSnapshot, query, orderBy, where 
// } from './firebase.js';

// let allProducts = [];
// let allCategories = [];
// let cart = [];
// let currentCategory = 'all';
// let currentPaymentMethod = 'cash'; 

// document.addEventListener('DOMContentLoaded', () => {
//     initTheme();
//     const role = localStorage.getItem('userRole'); 
//     const logoutBtn = document.getElementById('cashierLogoutBtn');
    
//     const sidebarLinks = document.querySelector('.nav-links'); 
//     const inventoryLinks = document.querySelectorAll('.nav-links')[1]; 
//     const menuLabels = document.querySelectorAll('.menu-label');

//     if (role === 'cashier') {
//         if(logoutBtn) logoutBtn.style.display = 'flex';
//         if(sidebarLinks) sidebarLinks.style.display = 'none';
//         if(inventoryLinks) inventoryLinks.style.display = 'none';
//         menuLabels.forEach(l => l.style.display = 'none');
//     } else {
//         if(logoutBtn) logoutBtn.style.display = 'none';
//         if(sidebarLinks) sidebarLinks.style.display = 'block';
//         if(inventoryLinks) inventoryLinks.style.display = 'block';
//         menuLabels.forEach(l => l.style.display = 'block');
//     }

//     const dateEl = document.getElementById('currentDate');
//     if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

//     generateOrderID();

//     onSnapshot(query(collection(db, "categories")), (snapshot) => {
//         allCategories = [];
//         snapshot.forEach(doc => allCategories.push({ id: doc.id, ...doc.data() }));
//         renderCategoryTabs();
//     });

//     onSnapshot(query(collection(db, "products"), where("active", "==", true)), (snapshot) => {
//         allProducts = [];
//         snapshot.forEach(doc => allProducts.push({ id: doc.id, ...doc.data() }));
//         renderPOSGrid();
//     });

//     document.getElementById('posSearch')?.addEventListener('keyup', (e) => {
//         renderPOSGrid(e.target.value.toLowerCase());
//     });
// });

// function initTheme() {
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') document.body.classList.add('dark-mode');
// }

// function renderCategoryTabs() {
//     const container = document.getElementById('categoryTabs');
//     let html = `<button class="cat-btn ${currentCategory === 'all' ? 'active' : ''}" onclick="window.filterPOS('all')">All Items</button>`;
//     allCategories.forEach(c => {
//         const active = currentCategory === c.id ? 'active' : '';
//         html += `<button class="cat-btn ${active}" onclick="window.filterPOS('${c.id}')">${c.name}</button>`;
//     });
//     container.innerHTML = html;
// }

// function renderPOSGrid(searchTerm = '') {
//     const grid = document.getElementById('posGrid');
//     grid.innerHTML = '';
//     const filtered = allProducts.filter(p => {
//         const matchSearch = p.name.toLowerCase().includes(searchTerm);
//         const matchCat = currentCategory === 'all' || p.category === currentCategory;
//         return matchSearch && matchCat;
//     });

//     if (filtered.length === 0) {
//         grid.innerHTML = '<div class="no-results" style="grid-column:1/-1;text-align:center;padding:30px;color:var(--text-grey);">No items found</div>';
//         return;
//     }

//     filtered.forEach(p => {
//         const cat = allCategories.find(c => c.id === p.category) || { color: '#ccc', icon: 'fas fa-box' };
//         const qty = p.quantity || 0;
//         const isOutOfStock = qty <= 0;
//         let imgHTML = '';
//         if(p.image && p.image.trim() !== "") {
//             imgHTML = `<img src="${p.image}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
//                        <div class="pos-icon-fallback" style="display:none; color:${cat.color}; background:${cat.color}15"><i class="${cat.icon}"></i></div>`;
//         } else {
//             imgHTML = `<div class="pos-icon-fallback" style="color:${cat.color}; background:${cat.color}15"><i class="${cat.icon}"></i></div>`;
//         }
//         const card = document.createElement('div');
//         card.className = `pos-card ${isOutOfStock ? 'disabled' : ''}`;
//         card.onclick = () => !isOutOfStock && addToCart(p);
//         card.innerHTML = `
//             <div class="pos-card-img">
//                 ${imgHTML}
//                 <span class="stock-badge ${qty < 10 ? 'low' : ''}">${qty} Left</span>
//             </div>
//             <div class="pos-card-info">
//                 <h4>${p.name}</h4>
//                 <p class="price">₱${parseFloat(p.price).toLocaleString()}</p>
//             </div>
//         `;
//         grid.appendChild(card);
//     });
// }

// function renderCart() {
//     const container = document.getElementById('cartItemsContainer');
//     container.innerHTML = '';
//     if (cart.length === 0) {
//         container.innerHTML = `<div class="empty-cart-msg"><i class="fas fa-shopping-basket"></i><p>No items added yet</p></div>`;
//         updateTotals();
//         return;
//     }
//     cart.forEach((item, index) => {
//         container.innerHTML += `
//             <div class="cart-item">
//                 <div class="item-info"><h4>${item.name}</h4><p>₱${item.price.toLocaleString()}</p></div>
//                 <div class="item-controls">
//                     <button onclick="window.updateCartQty(${index}, -1)"><i class="fas fa-minus"></i></button>
//                     <span>${item.qty}</span>
//                     <button onclick="window.updateCartQty(${index}, 1)"><i class="fas fa-plus"></i></button>
//                 </div>
//                 <div class="item-total">₱${(item.price * item.qty).toLocaleString()}</div>
//             </div>
//         `;
//     });
//     updateTotals();
// }

// function addToCart(product) {
//     const existing = cart.find(i => i.id === product.id);
//     const currentQtyInCart = existing ? existing.qty : 0;
//     if (currentQtyInCart + 1 > (product.quantity || 0)) {
//         showToast("Not enough stock available!", "error");
//         return;
//     }
//     if (existing) { existing.qty++; } else {
//         cart.push({ id: product.id, name: product.name, price: parseFloat(product.price), qty: 1, cost: product.cost || 0 });
//     }
//     renderCart();
// }

// window.updateCartQty = function(index, change) {
//     const item = cart[index];
//     if (change > 0) {
//         const product = allProducts.find(p => p.id === item.id);
//         if (product && item.qty + 1 > product.quantity) {
//             showToast("Max stock reached!", "error");
//             return;
//         }
//     }
//     item.qty += change;
//     if (item.qty <= 0) cart.splice(index, 1);
//     renderCart();
// };

// window.clearCart = function() {
//     if(cart.length > 0 && confirm("Clear current order?")) {
//         cart = [];
//         renderCart();
//     }
// };

// function updateTotals() {
//     const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
//     const vatDisplay = subtotal * 0.12 / 1.12; 
//     const finalTotal = subtotal; 
//     document.getElementById('cartSubtotal').innerText = '₱' + (finalTotal - vatDisplay).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
//     document.getElementById('cartVat').innerText = '₱' + vatDisplay.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
//     document.getElementById('cartTotal').innerText = '₱' + finalTotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
//     window.currentTotal = finalTotal;
// }

// window.filterPOS = function(catId) {
//     currentCategory = catId;
//     renderCategoryTabs();
//     renderPOSGrid(document.getElementById('posSearch').value);
// };

// window.openPaymentModal = function() {
//     if (cart.length === 0) { showToast("Cart is empty", "error"); return; }
//     document.getElementById('amountDue').innerText = '₱' + window.currentTotal.toLocaleString(undefined, {minimumFractionDigits: 2});
//     document.getElementById('cashAmount').value = '';
//     document.getElementById('refNumber').value = '';
//     document.getElementById('changeAmount').innerText = '₱0.00';
//     window.selectPaymentMethod('cash');
//     document.getElementById('paymentModal').style.display = 'flex';
// };

// window.closeModal = function() {
//     document.getElementById('paymentModal').style.display = 'none';
// };

// window.selectPaymentMethod = function(method) {
//     currentPaymentMethod = method;
//     document.querySelectorAll('.method-btn').forEach(btn => btn.classList.remove('active'));
//     document.getElementById(`btn-${method}`).classList.add('active');
//     if(method === 'cash') {
//         document.getElementById('cash-section').style.display = 'block';
//         document.getElementById('ref-section').style.display = 'none';
//         setTimeout(() => document.getElementById('cashAmount').focus(), 100);
//     } else {
//         document.getElementById('cash-section').style.display = 'none';
//         document.getElementById('ref-section').style.display = 'block';
//         setTimeout(() => document.getElementById('refNumber').focus(), 100);
//     }
// };

// window.calculateChange = function() {
//     const cash = parseFloat(document.getElementById('cashAmount').value) || 0;
//     const diff = cash - window.currentTotal;
//     const el = document.getElementById('changeAmount');
//     if (diff < 0) {
//         el.parentElement.querySelector('span').innerText = "Balance Due:";
//         el.innerText = '₱' + Math.abs(diff).toLocaleString(undefined, {minimumFractionDigits: 2});
//         el.style.color = '#f44336';
//     } else {
//         el.parentElement.querySelector('span').innerText = "Change:";
//         el.innerText = '₱' + diff.toLocaleString(undefined, {minimumFractionDigits: 2});
//         el.style.color = '#27ae60';
//     }
// };

// window.processTransaction = async function() {
//     let paymentDetails = { method: currentPaymentMethod };
//     let status = 'Completed';
//     let balance = 0;
    
//     if (currentPaymentMethod === 'cash') {
//         const cash = parseFloat(document.getElementById('cashAmount').value) || 0;
//         if (cash <= 0) { showToast("Enter a valid amount", "error"); return; }
//         if (cash < window.currentTotal) {
//             status = 'Partial';
//             balance = window.currentTotal - cash;
//             paymentDetails.cashReceived = cash;
//             paymentDetails.change = 0;
//         } else {
//             paymentDetails.cashReceived = cash;
//             paymentDetails.change = cash - window.currentTotal;
//         }
//     } else {
//         const ref = document.getElementById('refNumber').value;
//         if(!ref) { showToast("Reference Number Required!", "error"); return; }
//         paymentDetails.referenceNumber = ref;
//         paymentDetails.cashReceived = window.currentTotal;
//         paymentDetails.change = 0;
//     }

//     const orderId = document.getElementById('orderNumber').innerText;
//     const transaction = {
//         orderId: orderId,
//         date: new Date(),
//         items: [...cart], // copy current cart items
//         subtotal: window.currentTotal, 
//         totalAmount: window.currentTotal,
//         balance: balance,
//         amountPaid: paymentDetails.cashReceived,
//         ...paymentDetails, 
//         status: status
//     };

//     try {
//         await addDoc(collection(db, "transactions"), transaction);
        
//         // Update Inventory
//         const updates = cart.map(item => {
//             const productRef = doc(db, "products", item.id);
//             const currentP = allProducts.find(p => p.id === item.id);
//             const newQty = (currentP.quantity || 0) - item.qty;
//             return updateDoc(productRef, { quantity: newQty });
//         });
//         await Promise.all(updates);

//         showToast("Transaction Saved!");
        
//         // --- NEW: SHOW RECEIPT INSTEAD OF CLEARING IMMEDIATELY ---
//         window.closeModal(); // Close Payment Modal
//         openReceiptModal(transaction); // Open Receipt Modal

//     } catch (e) {
//         console.error(e);
//         showToast("Transaction Failed: " + e.message, "error");
//     }
// };

// // --- RECEIPT FUNCTIONS ---
// function openReceiptModal(data) {
//     document.getElementById('rec-date').innerText = new Date().toLocaleString();
//     document.getElementById('rec-id').innerText = data.orderId;
    
//     // Receipt Items
//     let itemsHtml = '';
//     data.items.forEach(item => {
//         itemsHtml += `
//             <div class="rec-item-row">
//                 <span style="flex:2">${item.name} (x${item.qty})</span>
//                 <span style="flex:1; text-align:right">₱${(item.price * item.qty).toFixed(2)}</span>
//             </div>`;
//     });
//     document.getElementById('rec-items').innerHTML = itemsHtml;

//     // Totals
//     const subtotal = data.subtotal;
//     const vat = subtotal * 0.12 / 1.12;
//     document.getElementById('rec-subtotal').innerText = (subtotal - vat).toFixed(2);
//     document.getElementById('rec-vat').innerText = vat.toFixed(2);
//     document.getElementById('rec-total').innerText = subtotal.toFixed(2);
//     document.getElementById('rec-cash').innerText = data.amountPaid.toFixed(2);
//     document.getElementById('rec-change').innerText = (data.change || 0).toFixed(2);

//     document.getElementById('receiptModal').style.display = 'flex';
// }

// window.printReceipt = function() {
//     window.print();
// };

// window.closeReceiptModal = function() {
//     document.getElementById('receiptModal').style.display = 'none';
    
//     // NOW we clear the cart and reset for next order
//     cart = [];
//     renderCart();
//     generateOrderID();
// };

// function generateOrderID() {
//     const id = 'ORD-' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
//     document.getElementById('orderNumber').innerText = id;
// }

// function showToast(message, type = 'success') {
//     const container = document.getElementById('toast-container');
//     const toast = document.createElement('div');
//     toast.className = `toast ${type}`;
//     const icon = type === 'success' ? 'fa-check-circle' : (type === 'info' ? 'fa-info-circle' : 'fa-exclamation-circle');
//     toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
//     container.appendChild(toast);
//     setTimeout(() => {
//         toast.style.opacity = '0';
//         setTimeout(() => toast.remove(), 300);
//     }, 3000);
// }
























//finale code

// import { 
//     db, collection, getDocs, addDoc, updateDoc, doc, query, where, onSnapshot 
// } from './firebase.js';

// let products = [];
// let cart = [];
// let currentPaymentMethod = 'Cash'; // Default

// document.addEventListener('DOMContentLoaded', () => {
//     initTheme();
//     generateOrderID();
    
//     // Set Date
//     const dateEl = document.getElementById('currentDate');
//     if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

//     // Listen to Categories
//     onSnapshot(collection(db, "categories"), (snapshot) => {
//         const tabs = document.getElementById('categoryTabs');
//         if(tabs) {
//             tabs.innerHTML = '<button class="active" onclick="window.filterProducts(\'all\', this)">All</button>';
//             snapshot.forEach(doc => {
//                 const data = doc.data();
//                 tabs.innerHTML += `<button onclick="window.filterProducts('${doc.id}', this)">${data.name}</button>`;
//             });
//         }
//     });

//     // Listen to Products
//     onSnapshot(collection(db, "products"), (snapshot) => {
//         products = [];
//         snapshot.forEach(doc => {
//             products.push({ id: doc.id, ...doc.data() });
//         });
//         renderProducts(products);
//     });

//     // Search Listener
//     document.getElementById('productSearch')?.addEventListener('keyup', (e) => {
//         const term = e.target.value.toLowerCase();
//         const filtered = products.filter(p => p.name.toLowerCase().includes(term));
//         renderProducts(filtered);
//     });

//     // Payment Input Listener
//     document.getElementById('amountPaid')?.addEventListener('input', calculateChange);
// });

// function initTheme() {
//     if (localStorage.getItem('theme') === 'dark') {
//         document.body.classList.add('dark-mode');
//     }
// }

// // --- RENDER PRODUCTS ---
// function renderProducts(list) {
//     const grid = document.getElementById('productsGrid');
//     if(!grid) return;
//     grid.innerHTML = '';
    
//     if (list.length === 0) {
//         grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:var(--text-grey);">No products found.</p>';
//         return;
//     }

//     list.forEach(p => {
//         const isOOS = (p.quantity || 0) <= 0;
//         const card = document.createElement('div');
//         card.className = `product-card ${isOOS ? 'oos' : ''}`;
//         card.onclick = () => !isOOS && addToCart(p);
        
//         // LOGIC: Use Selling Price (p.price) first. If not set, use Cost (p.cost)
//         const displayPrice = parseFloat(p.price || p.cost || 0);

//         // IMAGE LOGIC
//         const imgUrl = p.imageUrl || p.image || p.img || p.photoURL || '';
//         let imageHtml = '';
//         if (imgUrl) {
//             imageHtml = `
//                 <div class="card-image-box">
//                     <img src="${imgUrl}" alt="${p.name}" class="product-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
//                     <div class="prod-icon-fallback" style="display:none"><i class="fas fa-utensils"></i></div>
//                 </div>
//             `;
//         } else {
//             imageHtml = `
//                 <div class="card-image-box">
//                     <div class="prod-icon-fallback"><i class="fas fa-utensils"></i></div>
//                 </div>
//             `;
//         }

//         card.innerHTML = `
//             ${imageHtml}
//             <div class="product-info">
//                 <div>
//                     <h4>${p.name}</h4>
//                     <p class="stock">Stock: ${p.quantity || 0} ${p.unit || 'pcs'}</p>
//                 </div>
//                 <span class="price">₱${displayPrice.toLocaleString()}</span>
//             </div>
//             ${isOOS ? '<div class="oos-overlay">Out of Stock</div>' : ''}
//         `;
//         grid.appendChild(card);
//     });
// }

// window.filterProducts = function(catId, btn) {
//     document.querySelectorAll('.category-tabs button').forEach(b => b.classList.remove('active'));
//     btn.classList.add('active');

//     if (catId === 'all') {
//         renderProducts(products);
//     } else {
//         const filtered = products.filter(p => p.category === catId);
//         renderProducts(filtered);
//     }
// };

// function addToCart(product) {
//     const existing = cart.find(i => i.id === product.id);
//     const currentQty = existing ? existing.qty : 0;
    
//     if (currentQty + 1 > product.quantity) {
//         showToast("Not enough stock!", "error");
//         return;
//     }

//     // LOGIC: Use Selling Price (p.price)
//     const priceToUse = parseFloat(product.price || product.cost || 0);

//     if (existing) {
//         existing.qty++;
//     } else {
//         cart.push({
//             id: product.id,
//             name: product.name,
//             price: priceToUse,
//             qty: 1
//         });
//     }
//     renderCart();
// }

// function renderCart() {
//     const container = document.getElementById('cartItems');
//     if(!container) return;
//     container.innerHTML = '';

//     if (cart.length === 0) {
//         container.innerHTML = `
//             <div class="empty-cart-msg">
//                 <i class="fas fa-shopping-basket"></i>
//                 <p>No items added yet</p>
//             </div>
//         `;
//         updateTotals(0);
//         return;
//     }

//     let total = 0;
//     cart.forEach((item, index) => {
//         const itemTotal = item.price * item.qty;
//         total += itemTotal;

//         const div = document.createElement('div');
//         div.className = 'cart-item';
//         div.innerHTML = `
//             <div class="item-info">
//                 <h4>${item.name}</h4>
//                 <p>₱${item.price.toLocaleString()} x ${item.qty}</p>
//             </div>
//             <div class="item-total">₱${itemTotal.toLocaleString()}</div>
//             <div class="item-actions">
//                 <button onclick="window.updateQty(${index}, -1)"><i class="fas fa-minus"></i></button>
//                 <span style="font-size:12px; font-weight:600; min-width:20px; text-align:center;">${item.qty}</span>
//                 <button onclick="window.updateQty(${index}, 1)"><i class="fas fa-plus"></i></button>
//                 <button class="remove" onclick="window.removeItem(${index})"><i class="fas fa-trash"></i></button>
//             </div>
//         `;
//         container.appendChild(div);
//     });

//     updateTotals(total);
// }

// window.updateQty = function(index, change) {
//     const item = cart[index];
//     const product = products.find(p => p.id === item.id);
    
//     if (change === 1) {
//         if (item.qty + 1 > product.quantity) {
//             showToast("Max stock reached", "error");
//             return;
//         }
//         item.qty++;
//     } else {
//         if (item.qty > 1) item.qty--;
//         else cart.splice(index, 1);
//     }
//     renderCart();
// };

// window.removeItem = function(index) {
//     cart.splice(index, 1);
//     renderCart();
// };

// window.clearCart = function() {
//     if(confirm("Clear current order?")) {
//         cart = [];
//         renderCart();
//     }
// };

// function updateTotals(subtotal) {
//     // REMOVED VAT CALCULATION
//     const vat = 0;
//     const total = subtotal; // Total is now just the subtotal

//     document.getElementById('subtotalDisplay').innerText = '₱' + subtotal.toLocaleString(undefined, {minimumFractionDigits: 2});
    
//     // Hide or set VAT to 0 in display
//     const vatEl = document.getElementById('vatDisplay');
//     if(vatEl) vatEl.innerText = '₱0.00'; 
    
//     document.getElementById('totalDisplay').innerText = '₱' + total.toLocaleString(undefined, {minimumFractionDigits: 2});
    
//     const modalTotal = document.getElementById('modalTotalAmount');
//     if(modalTotal) {
//         modalTotal.dataset.value = total;
//         modalTotal.innerText = '₱' + total.toLocaleString(undefined, {minimumFractionDigits: 2});
//     }
// }

// // --- PAYMENT LOGIC ---

// window.openPaymentModal = function() {
//     if (cart.length === 0) {
//         showToast("Cart is empty!", "error");
//         return;
//     }
//     document.getElementById('paymentModal').style.display = 'flex';
    
//     // Reset fields
//     document.getElementById('amountPaid').value = '';
//     document.getElementById('customerName').value = '';
//     document.getElementById('customerPhone').value = '';
//     document.getElementById('referenceNumber').value = '';
    
//     // Default to Cash
//     window.setPaymentMethod('Cash', document.querySelector('.method-btn'));
    
//     calculateChange();
// };

// window.closePaymentModal = function() {
//     document.getElementById('paymentModal').style.display = 'none';
// };

// window.setPaymentMethod = function(method, btn) {
//     currentPaymentMethod = method;
    
//     // Update Tabs UI
//     document.querySelectorAll('.method-btn').forEach(b => b.classList.remove('active'));
//     if(btn) btn.classList.add('active');

//     // Toggle Sections
//     const cashSec = document.getElementById('cash-payment-section');
//     const digiSec = document.getElementById('digital-payment-section');

//     if (method === 'Cash') {
//         cashSec.style.display = 'block';
//         digiSec.style.display = 'none';
//         setTimeout(() => document.getElementById('amountPaid').focus(), 100);
//     } else {
//         cashSec.style.display = 'none';
//         digiSec.style.display = 'block';
//         setTimeout(() => document.getElementById('referenceNumber').focus(), 100);
//     }
// };

// window.setCash = function(amount) {
//     document.getElementById('amountPaid').value = amount;
//     calculateChange();
// };

// function calculateChange() {
//     const total = parseFloat(document.getElementById('modalTotalAmount').dataset.value || 0);
//     const paid = parseFloat(document.getElementById('amountPaid').value || 0);
//     const change = paid - total;
    
//     const changeEl = document.getElementById('changeAmount');
//     if (change >= 0) {
//         changeEl.innerText = '₱' + change.toLocaleString(undefined, {minimumFractionDigits: 2});
//         changeEl.style.color = "var(--navy)";
//     } else {
//         changeEl.innerText = 'Short: ₱' + Math.abs(change).toLocaleString(undefined, {minimumFractionDigits: 2});
//         changeEl.style.color = "#f44336";
//     }
// }

// window.processPayment = async function() {
//     const total = parseFloat(document.getElementById('modalTotalAmount').dataset.value || 0);
    
//     // Customer Validation
//     const custName = document.getElementById('customerName').value.trim();
//     const custPhone = document.getElementById('customerPhone').value.trim();
//     if(!custName || !custPhone) {
//         showToast("Please enter Customer Name & Number", "error");
//         return;
//     }

//     let paid = 0;
//     let change = 0;
//     let refNo = '';

//     if (currentPaymentMethod === 'Cash') {
//         paid = parseFloat(document.getElementById('amountPaid').value || 0);
//         if (paid < total) {
//             showToast("Insufficient cash amount", "error");
//             return;
//         }
//         change = paid - total;
//     } else {
//         // GCash or Bank
//         refNo = document.getElementById('referenceNumber').value.trim();
//         if (!refNo) {
//             showToast("Please enter Reference Number", "error");
//             return;
//         }
//         paid = total; // Assume exact payment for digital
//         change = 0;
//     }

//     const orderId = document.getElementById('orderNumber').innerText;
    
//     const transaction = {
//         orderId,
//         date: new Date(),
//         items: cart,
//         subtotal: total, // NO VAT DEDUCTION
//         vat: 0,          // VAT IS 0
//         totalAmount: total,
//         amountPaid: paid,
//         change: change,
//         paymentMethod: currentPaymentMethod,
//         referenceNumber: refNo,
//         customerName: custName,
//         customerPhone: custPhone,
//         cashier: localStorage.getItem('userName') || 'Admin',
//         status: 'Completed'
//     };

//     try {
//         await addDoc(collection(db, "transactions"), transaction);

//         // Deduct Stock
//         for (const item of cart) {
//             const prodRef = doc(db, "products", item.id);
//             const pObj = products.find(p => p.id === item.id);
//             if (pObj) {
//                 const newQty = pObj.quantity - item.qty;
//                 await updateDoc(prodRef, { quantity: newQty });
//             }
//         }

//         showReceipt(transaction);
//         window.closePaymentModal();
//         showToast("Payment Successful!");

//     } catch (e) {
//         console.error("Payment Error:", e);
//         showToast("Transaction failed: " + e.message, "error");
//     }
// };

// function showReceipt(data) {
//     const dateOpts = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
//     document.getElementById('rec-date').innerText = data.date.toLocaleString('en-US', dateOpts);
//     document.getElementById('rec-orderId').innerText = data.orderId;
//     document.getElementById('rec-cashier').innerText = data.cashier;
    
//     document.getElementById('rec-customer').innerText = data.customerName;
//     document.getElementById('rec-contact').innerText = data.customerPhone;

//     const itemsContainer = document.getElementById('rec-items');
//     itemsContainer.innerHTML = '';
    
//     data.items.forEach(item => {
//         const row = document.createElement('div');
//         row.className = 'rec-item-row';
//         row.innerHTML = `
//             <span>${item.name} x${item.qty}</span>
//             <span>${(item.price * item.qty).toFixed(2)}</span>
//         `;
//         itemsContainer.appendChild(row);
//     });

//     // Display No VAT
//     document.getElementById('rec-subtotal').innerText = data.totalAmount.toFixed(2);
//     const vatEl = document.getElementById('rec-vat');
//     if(vatEl) vatEl.innerText = '0.00'; 
    
//     document.getElementById('rec-total').innerText = data.totalAmount.toFixed(2);
//     document.getElementById('rec-method').innerText = data.paymentMethod;

//     // Toggle Receipt Rows based on Method
//     if (data.paymentMethod === 'Cash') {
//         document.getElementById('row-cash-paid').style.display = 'flex';
//         document.getElementById('row-change').style.display = 'flex';
//         document.getElementById('row-ref').style.display = 'none';
//         document.getElementById('rec-cash').innerText = data.amountPaid.toFixed(2);
//         document.getElementById('rec-change').innerText = data.change.toFixed(2);
//     } else {
//         document.getElementById('row-cash-paid').style.display = 'none';
//         document.getElementById('row-change').style.display = 'none';
//         document.getElementById('row-ref').style.display = 'flex';
//         document.getElementById('rec-ref').innerText = data.referenceNumber;
//     }

//     document.getElementById('receiptModal').style.display = 'flex';
// }

// window.printReceipt = function() {
//     window.print();
// };

// window.closeReceiptModal = function() {
//     document.getElementById('receiptModal').style.display = 'none';
//     cart = [];
//     renderCart();
//     generateOrderID();
// };

// function generateOrderID() {
//     const id = 'ORD-' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
//     document.getElementById('orderNumber').innerText = id;
// }

// function showToast(message, type = 'success') {
//     const container = document.getElementById('toast-container');
//     const toast = document.createElement('div');
//     toast.className = `toast ${type}`;
//     const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
//     toast.innerHTML = `<i class="fas ${icon} toast-icon"></i><span class="toast-msg">${message}</span>`;
//     container.appendChild(toast);
//     setTimeout(() => {
//         toast.style.opacity = '0';
//         toast.style.transform = 'translateX(100%)';
//         setTimeout(() => toast.remove(), 300);
//     }, 3000);
// }


// ADDED: signOut import from the CDN (same version as your other firebase imports likely)
import { signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// ADDED: 'auth' to the imports from your local file
import { 
    db, auth, collection, getDocs, addDoc, updateDoc, doc, query, where, onSnapshot 
} from './firebase.js';

let products = [];
let cart = [];
let currentPaymentMethod = 'Cash'; 

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    generateOrderID();
    
    // --- FEATURE: LOGOUT BUTTON VISIBILITY CHECK ---
    const userRole = localStorage.getItem('userRole'); 
    const logoutBtn = document.getElementById('logout-sidebar-item');

    // Strictly check for 'cashier'
    if (userRole && userRole.toLowerCase() === 'cashier') {
        if(logoutBtn) logoutBtn.style.display = 'block';
    } else {
        if(logoutBtn) logoutBtn.style.display = 'none';
    }
    // -----------------------------------------------

    const dateEl = document.getElementById('currentDate');
    if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    onSnapshot(collection(db, "categories"), (snapshot) => {
        const tabs = document.getElementById('categoryTabs');
        if(tabs) {
            tabs.innerHTML = '<button class="active" onclick="window.filterProducts(\'all\', this)">All</button>';
            snapshot.forEach(doc => {
                const data = doc.data();
                tabs.innerHTML += `<button onclick="window.filterProducts('${doc.id}', this)">${data.name}</button>`;
            });
        }
    });

    onSnapshot(collection(db, "products"), (snapshot) => {
        products = [];
        snapshot.forEach(doc => {
            products.push({ id: doc.id, ...doc.data() });
        });
        renderProducts(products);
    });

    document.getElementById('productSearch')?.addEventListener('keyup', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = products.filter(p => p.name.toLowerCase().includes(term));
        renderProducts(filtered);
    });

    document.getElementById('amountPaid')?.addEventListener('input', calculateChange);
});

function initTheme() {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

// --- LOGOUT MODAL LOGIC (FIXED) ---
window.openLogoutModal = function() {
    document.getElementById('logoutModal').style.display = 'flex';
};

window.closeLogoutModal = function() {
    document.getElementById('logoutModal').style.display = 'none';
};

window.confirmLogout = async function() {
    try {
        // 1. Sign out from Firebase Auth (This kills the session on the server/browser)
        await signOut(auth);

        // 2. Clear Local Storage
        localStorage.removeItem('userRole');
        localStorage.removeItem('userName');
        
        // 3. Redirect to login page
        window.location.href = 'index.html';
    } catch (error) {
        console.error("Logout Error:", error);
        alert("Error logging out. Please try again.");
    }
};
// ----------------------------------

function renderProducts(list) {
    const grid = document.getElementById('productsGrid');
    if(!grid) return;
    grid.innerHTML = '';
    
    if (list.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:var(--text-grey);">No products found.</p>';
        return;
    }

    list.forEach(p => {
        const isOOS = (p.quantity || 0) <= 0;
        const card = document.createElement('div');
        card.className = `product-card ${isOOS ? 'oos' : ''}`;
        card.onclick = () => !isOOS && addToCart(p);
        
        const displayPrice = parseFloat(p.price || p.cost || 0);
        const imgUrl = p.imageUrl || p.image || p.img || p.photoURL || '';
        let imageHtml = '';
        if (imgUrl) {
            imageHtml = `
                <div class="card-image-box">
                    <img src="${imgUrl}" alt="${p.name}" class="product-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
                    <div class="prod-icon-fallback" style="display:none"><i class="fas fa-utensils"></i></div>
                </div>
            `;
        } else {
            imageHtml = `
                <div class="card-image-box">
                    <div class="prod-icon-fallback"><i class="fas fa-utensils"></i></div>
                </div>
            `;
        }

        card.innerHTML = `
            ${imageHtml}
            <div class="product-info">
                <div>
                    <h4>${p.name}</h4>
                    <p class="stock">Stock: ${p.quantity || 0} ${p.unit || 'pcs'}</p>
                </div>
                <span class="price">₱${displayPrice.toLocaleString()}</span>
            </div>
            ${isOOS ? '<div class="oos-overlay">Out of Stock</div>' : ''}
        `;
        grid.appendChild(card);
    });
}

window.filterProducts = function(catId, btn) {
    document.querySelectorAll('.category-tabs button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (catId === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === catId);
        renderProducts(filtered);
    }
};

function addToCart(product) {
    const existing = cart.find(i => i.id === product.id);
    const currentQty = existing ? existing.qty : 0;
    
    if (currentQty + 1 > product.quantity) {
        showToast("Not enough stock!", "error");
        return;
    }
    const priceToUse = parseFloat(product.price || product.cost || 0);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: priceToUse,
            qty: 1
        });
    }
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cartItems');
    if(!container) return;
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart-msg">
                <i class="fas fa-shopping-basket"></i>
                <p>No items added yet</p>
            </div>
        `;
        updateTotals(0);
        return;
    }

    let total = 0;
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;

        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="item-info">
                <h4>${item.name}</h4>
                <p>₱${item.price.toLocaleString()} x ${item.qty}</p>
            </div>
            <div class="item-total">₱${itemTotal.toLocaleString()}</div>
            <div class="item-actions">
                <button onclick="window.updateQty(${index}, -1)"><i class="fas fa-minus"></i></button>
                <span style="font-size:12px; font-weight:600; min-width:20px; text-align:center;">${item.qty}</span>
                <button onclick="window.updateQty(${index}, 1)"><i class="fas fa-plus"></i></button>
                <button class="remove" onclick="window.removeItem(${index})"><i class="fas fa-trash"></i></button>
            </div>
        `;
        container.appendChild(div);
    });

    updateTotals(total);
}

window.updateQty = function(index, change) {
    const item = cart[index];
    const product = products.find(p => p.id === item.id);
    
    if (change === 1) {
        if (item.qty + 1 > product.quantity) {
            showToast("Max stock reached", "error");
            return;
        }
        item.qty++;
    } else {
        if (item.qty > 1) item.qty--;
        else cart.splice(index, 1);
    }
    renderCart();
};

window.removeItem = function(index) {
    cart.splice(index, 1);
    renderCart();
};

window.clearCart = function() {
    if(confirm("Clear current order?")) {
        cart = [];
        renderCart();
    }
};

function updateTotals(subtotal) {
    const vat = 0;
    const total = subtotal; 
    document.getElementById('subtotalDisplay').innerText = '₱' + subtotal.toLocaleString(undefined, {minimumFractionDigits: 2});
    const vatEl = document.getElementById('vatDisplay');
    if(vatEl) vatEl.innerText = '₱0.00'; 
    document.getElementById('totalDisplay').innerText = '₱' + total.toLocaleString(undefined, {minimumFractionDigits: 2});
    const modalTotal = document.getElementById('modalTotalAmount');
    if(modalTotal) {
        modalTotal.dataset.value = total;
        modalTotal.innerText = '₱' + total.toLocaleString(undefined, {minimumFractionDigits: 2});
    }
}

// --- PAYMENT & MODAL LOGIC ---

window.openPaymentModal = function() {
    if (cart.length === 0) {
        showToast("Cart is empty!", "error");
        return;
    }
    document.getElementById('paymentModal').style.display = 'flex';
    document.getElementById('amountPaid').value = '';
    document.getElementById('changeAmount').innerText = '₱0.00';
};

window.closePaymentModal = function() {
    document.getElementById('paymentModal').style.display = 'none';
};

window.setPaymentMethod = function(method, btn) {
    currentPaymentMethod = method;
    document.querySelectorAll('.method-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const cashDiv = document.getElementById('cash-payment-section');
    const digitalDiv = document.getElementById('digital-payment-section');

    if (method === 'Cash') {
        cashDiv.style.display = 'block';
        digitalDiv.style.display = 'none';
    } else {
        cashDiv.style.display = 'none';
        digitalDiv.style.display = 'block';
    }
};

window.setCash = function(amount) {
    document.getElementById('amountPaid').value = amount;
    calculateChange();
};

function calculateChange() {
    const total = parseFloat(document.getElementById('modalTotalAmount').dataset.value || 0);
    const paid = parseFloat(document.getElementById('amountPaid').value || 0);
    const change = paid - total;
    
    const changeEl = document.getElementById('changeAmount');
    if (change >= 0) {
        changeEl.innerText = '₱' + change.toLocaleString(undefined, {minimumFractionDigits: 2});
        changeEl.style.color = 'var(--navy)';
    } else {
        changeEl.innerText = 'Insufficient';
        changeEl.style.color = '#f44336';
    }
}

window.processPayment = async function() {
    const total = parseFloat(document.getElementById('modalTotalAmount').dataset.value || 0);
    const custName = document.getElementById('customerName').value || 'Walk-in';
    const custPhone = document.getElementById('customerPhone').value || '-';
    
    let paid = 0;
    let ref = '-';

    if (currentPaymentMethod === 'Cash') {
        paid = parseFloat(document.getElementById('amountPaid').value || 0);
        if (paid < total) {
            showToast("Insufficient Cash", "error");
            return;
        }
    } else {
        ref = document.getElementById('referenceNumber').value;
        paid = total; 
        if (!ref) {
            showToast("Please enter Reference Number", "error");
            return;
        }
    }

    const orderData = {
        date: new Date(),
        orderId: document.getElementById('orderNumber').innerText,
        customer: custName,
        contact: custPhone,
        items: cart,
        total: total,
        method: currentPaymentMethod,
        cashReceived: paid,
        change: paid - total,
        reference: ref,
        cashier: localStorage.getItem('userName') || 'Staff'
    };

    try {
        await addDoc(collection(db, "transactions"), orderData);

        for (let item of cart) {
            const productRef = doc(db, "products", item.id);
            const prodSnap = products.find(p => p.id === item.id); 
            if(prodSnap) {
                const newQty = prodSnap.quantity - item.qty;
                await updateDoc(productRef, { quantity: newQty });
            }
        }

        showReceipt(orderData);
        window.closePaymentModal();
        cart = [];
        renderCart();
        generateOrderID();
        document.getElementById('customerName').value = '';
        document.getElementById('customerPhone').value = '';
        document.getElementById('referenceNumber').value = '';
        
        showToast("Payment Successful!", "success");

    } catch (err) {
        console.error(err);
        showToast("Transaction Failed", "error");
    }
};

function showReceipt(data) {
    document.getElementById('rec-date').innerText = new Date(data.date).toLocaleString();
    document.getElementById('rec-orderId').innerText = data.orderId;
    document.getElementById('rec-cashier').innerText = data.cashier;
    document.getElementById('rec-customer').innerText = data.customer;
    document.getElementById('rec-contact').innerText = data.contact;

    const itemsDiv = document.getElementById('rec-items');
    itemsDiv.innerHTML = '';
    data.items.forEach(item => {
        itemsDiv.innerHTML += `
            <div class="rec-item-row">
                <span>${item.qty}x ${item.name}</span>
                <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
        `;
    });

    document.getElementById('rec-subtotal').innerText = data.total.toFixed(2);
    document.getElementById('rec-total').innerText = data.total.toFixed(2);
    document.getElementById('rec-method').innerText = data.method;
    
    if(data.method === 'Cash') {
        document.getElementById('row-cash-paid').style.display = 'flex';
        document.getElementById('row-change').style.display = 'flex';
        document.getElementById('row-ref').style.display = 'none';
        document.getElementById('rec-cash').innerText = data.cashReceived.toFixed(2);
        document.getElementById('rec-change').innerText = data.change.toFixed(2);
    } else {
        document.getElementById('row-cash-paid').style.display = 'none';
        document.getElementById('row-change').style.display = 'none';
        document.getElementById('row-ref').style.display = 'flex';
        document.getElementById('rec-ref').innerText = data.reference;
    }

    document.getElementById('receiptModal').style.display = 'flex';
}

window.closeReceiptModal = function() {
    document.getElementById('receiptModal').style.display = 'none';
};

window.printReceipt = function() {
    window.print();
};

function generateOrderID() {
    const randomId = Math.floor(100000 + Math.random() * 900000);
    document.getElementById('orderNumber').innerText = `#ORD-${randomId}`;
}

function showToast(msg, type) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = type === 'success' ? `<i class="fas fa-check-circle"></i> ${msg}` : `<i class="fas fa-exclamation-circle"></i> ${msg}`;
    
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}