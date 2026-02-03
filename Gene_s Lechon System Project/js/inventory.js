
// import { 
//     db, collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot, query, orderBy 
// } from './firebase.js';

// let inventoryData = [];
// let allCategories = [];

// document.addEventListener('DOMContentLoaded', () => {
//     // 1. Dark Mode Init
//     initTheme();

//     // 2. Date
//     const dateEl = document.getElementById('currentDate');
//     if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

//     // 3. Listen to Categories
//     const catQuery = query(collection(db, "categories"), orderBy("name", "asc"));
//     onSnapshot(catQuery, (snapshot) => {
//         allCategories = [];
//         const filterSelect = document.getElementById('categoryFilter');
//         const modalSelect = document.getElementById('itemCategory');
        
//         filterSelect.innerHTML = '<option value="all">All Categories</option>';
//         modalSelect.innerHTML = '<option value="" disabled selected>Select Category</option>';

//         snapshot.forEach(doc => {
//             const data = doc.data();
//             allCategories.push({ id: doc.id, ...data });
            
//             filterSelect.innerHTML += `<option value="${doc.id}">${data.name}</option>`;
//             modalSelect.innerHTML += `<option value="${doc.id}">${data.name}</option>`;
//         });
//     });

//     // 4. Listen to Inventory (Products Collection)
//     const prodQuery = query(collection(db, "products"), orderBy("name", "asc"));
//     onSnapshot(prodQuery, (snapshot) => {
//         inventoryData = [];
//         snapshot.forEach(doc => {
//             inventoryData.push({ id: doc.id, ...doc.data() });
//         });
//         updateDashboard(inventoryData);
//         renderTable(inventoryData);
//     }, (error) => {
//         console.error(error);
//         showToast("Error loading inventory", "error");
//     });

//     // 5. Filters
//     document.getElementById('searchInput').addEventListener('keyup', filterInventory);
//     document.getElementById('categoryFilter').addEventListener('change', filterInventory);
//     document.getElementById('stockFilter').addEventListener('change', filterInventory);
// });

// // --- THEME ---
// function initTheme() {
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//         document.body.classList.add('dark-mode');
//     }
// }

// // --- CORE FUNCTIONS ---

// function updateDashboard(data) {
//     const totalItems = data.length;
//     const lowStock = data.filter(i => (i.quantity || 0) <= 10).length;
//     const totalValue = data.reduce((acc, i) => acc + ((i.quantity || 0) * (i.cost || 0)), 0);

//     document.getElementById('totalItemsCount').innerText = totalItems;
//     document.getElementById('lowStockCount').innerText = lowStock;
//     document.getElementById('totalInventoryValue').innerText = '₱' + totalValue.toLocaleString(undefined, {minimumFractionDigits: 2});
// }

// function renderTable(data) {
//     const tbody = document.getElementById('inventoryTableBody');
//     tbody.innerHTML = '';

//     if (data.length === 0) {
//         tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 30px; color:var(--text-grey);">No items found</td></tr>';
//         return;
//     }

//     data.forEach(item => {
//         const catName = allCategories.find(c => c.id === item.category)?.name || 'General';
//         const stock = item.quantity || 0;
        
//         let statusBadge = '';
//         if (stock === 0) statusBadge = '<span class="status-badge out">Out of Stock</span>';
//         else if (stock <= 10) statusBadge = '<span class="status-badge low">Low Stock</span>';
//         else statusBadge = '<span class="status-badge good">Good</span>';

//         const row = `
//             <tr>
//                 <td style="font-weight:600;">${item.name}</td>
//                 <td>${catName}</td>
//                 <td style="font-weight:700; color: ${stock <= 10 ? '#f44336' : 'var(--navy)'}">${stock}</td>
//                 <td>${item.unit || 'pcs'}</td>
//                 <td>₱${parseFloat(item.cost || 0).toLocaleString()}</td>
//                 <td>${item.supplier || '--'}</td>
//                 <td>${statusBadge}</td>
//                 <td>
//                     <div class="actions">
//                         <button class="btn-icon edit" onclick="window.editItem('${item.id}')"><i class="fas fa-edit"></i></button>
//                         <button class="btn-icon delete" onclick="window.deleteItem('${item.id}')"><i class="fas fa-trash"></i></button>
//                     </div>
//                 </td>
//             </tr>
//         `;
//         tbody.innerHTML += row;
//     });
// }

// function filterInventory() {
//     const search = document.getElementById('searchInput').value.toLowerCase();
//     const category = document.getElementById('categoryFilter').value;
//     const stockStatus = document.getElementById('stockFilter').value;

//     const filtered = inventoryData.filter(item => {
//         const matchSearch = item.name.toLowerCase().includes(search);
//         const matchCategory = category === 'all' || item.category === category;
        
//         let matchStock = true;
//         const stock = item.quantity || 0;
//         if (stockStatus === 'low') matchStock = stock > 0 && stock <= 10;
//         if (stockStatus === 'out') matchStock = stock === 0;
//         if (stockStatus === 'good') matchStock = stock > 10;

//         return matchSearch && matchCategory && matchStock;
//     });

//     renderTable(filtered);
// }

// // --- MODAL ACTIONS ---

// window.openAddModal = function() {
//     document.getElementById('modalTitle').innerText = 'Add New Item';
//     document.getElementById('inventoryForm').reset();
//     document.getElementById('itemId').value = "";
//     document.getElementById('itemModal').style.display = 'flex';
// };

// window.editItem = function(id) {
//     const item = inventoryData.find(i => i.id === id);
//     if (!item) return;

//     document.getElementById('modalTitle').innerText = 'Edit Item';
//     document.getElementById('itemId').value = item.id;
//     document.getElementById('itemName').value = item.name;
//     document.getElementById('itemCategory').value = item.category;
//     document.getElementById('itemStock').value = item.quantity;
//     document.getElementById('itemUnit').value = item.unit || 'pcs';
//     document.getElementById('itemCost').value = item.cost || '';
//     document.getElementById('itemSupplier').value = item.supplier || '';

//     document.getElementById('itemModal').style.display = 'flex';
// };

// window.saveItem = async function() {
//     const id = document.getElementById('itemId').value;
//     const name = document.getElementById('itemName').value;
//     const category = document.getElementById('itemCategory').value;
//     const stock = parseInt(document.getElementById('itemStock').value);
//     const unit = document.getElementById('itemUnit').value;
//     const cost = parseFloat(document.getElementById('itemCost').value);
//     const supplier = document.getElementById('itemSupplier').value;

//     if (!name || !category || isNaN(stock)) {
//         showToast("Please fill in required fields", "error");
//         return;
//     }

//     const itemData = {
//         name, category, quantity: stock, unit, cost: cost || 0, supplier,
//         active: true, // Default active for inventory adds
//         updatedAt: new Date()
//     };

//     try {
//         if (id) {
//             await updateDoc(doc(db, "products", id), itemData);
//             showToast("Inventory updated successfully");
//         } else {
//             itemData.createdAt = new Date();
//             // Default sell price to 0 or cost if creating from inventory (can be edited in Products page)
//             itemData.price = 0; 
//             await addDoc(collection(db, "products"), itemData);
//             showToast("New item added to inventory");
//         }
//         window.closeModal();
//     } catch (e) {
//         showToast("Error saving item: " + e.message, "error");
//     }
// };

// window.deleteItem = function(id) {
//     document.getElementById('deleteItemId').value = id;
//     document.getElementById('deleteModal').style.display = 'flex';
// };

// window.confirmDelete = async function() {
//     const id = document.getElementById('deleteItemId').value;
//     if(!id) return;

//     try {
//         await deleteDoc(doc(db, "products", id));
//         showToast("Item deleted from inventory");
//         window.closeModal();
//     } catch (e) {
//         showToast("Error deleting: " + e.message, "error");
//     }
// };

// window.closeModal = function() {
//     document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
// };

// window.printInventory = function() {
//     window.print();
// };

// window.onclick = function(event) {
//     if (event.target.classList.contains('modal')) {
//         window.closeModal();
//     }
// };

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










//finale code gamay

// import { 
//     db, collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot, query, orderBy 
// } from './firebase.js';

// let inventoryData = [];
// let allCategories = [];

// document.addEventListener('DOMContentLoaded', () => {
//     initTheme();

//     const dateEl = document.getElementById('currentDate');
//     if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

//     // 1. Listen to Categories
//     const catQuery = query(collection(db, "categories"), orderBy("name", "asc"));
//     onSnapshot(catQuery, (snapshot) => {
//         allCategories = [];
//         const filterSelect = document.getElementById('categoryFilter');
//         const modalSelect = document.getElementById('itemCategory');
        
//         filterSelect.innerHTML = '<option value="all">All Categories</option>';
//         modalSelect.innerHTML = '<option value="" disabled selected>Select Category</option>';

//         snapshot.forEach(doc => {
//             const data = doc.data();
//             allCategories.push({ id: doc.id, ...data });
            
//             filterSelect.innerHTML += `<option value="${doc.id}">${data.name}</option>`;
//             modalSelect.innerHTML += `<option value="${doc.id}">${data.name}</option>`;
//         });
        
//         // If manager modal is open, refresh it
//         if(document.getElementById('categoryManagerModal').style.display === 'flex') {
//             renderCategoryManager();
//         }
//     });

//     // 2. Listen to Inventory
//     const prodQuery = query(collection(db, "products"), orderBy("name", "asc"));
//     onSnapshot(prodQuery, (snapshot) => {
//         inventoryData = [];
//         snapshot.forEach(doc => {
//             inventoryData.push({ id: doc.id, ...doc.data() });
//         });
//         updateDashboard(inventoryData);
//         renderTable(inventoryData);
//     }, (error) => {
//         console.error(error);
//         showToast("Error loading inventory", "error");
//     });

//     // 3. Filters
//     document.getElementById('searchInput').addEventListener('keyup', filterInventory);
//     document.getElementById('categoryFilter').addEventListener('change', filterInventory);
//     document.getElementById('stockFilter').addEventListener('change', filterInventory);
// });

// // --- THEME ---
// function initTheme() {
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//         document.body.classList.add('dark-mode');
//     }
// }

// // --- CORE FUNCTIONS ---
// function updateDashboard(data) {
//     const totalItems = data.length;
//     const lowStock = data.filter(i => (i.quantity || 0) <= 10).length;
//     const totalValue = data.reduce((acc, i) => acc + ((i.quantity || 0) * (i.cost || 0)), 0);

//     document.getElementById('totalItemsCount').innerText = totalItems;
//     document.getElementById('lowStockCount').innerText = lowStock;
//     document.getElementById('totalInventoryValue').innerText = '₱' + totalValue.toLocaleString(undefined, {minimumFractionDigits: 2});
// }

// function renderTable(data) {
//     const tbody = document.getElementById('inventoryTableBody');
//     tbody.innerHTML = '';

//     if (data.length === 0) {
//         tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 30px; color:var(--text-grey);">No items found</td></tr>';
//         return;
//     }

//     data.forEach(item => {
//         const catName = allCategories.find(c => c.id === item.category)?.name || 'General';
//         const stock = item.quantity || 0;
        
//         let statusBadge = '';
//         if (stock === 0) statusBadge = '<span class="status-badge out">Out of Stock</span>';
//         else if (stock <= 10) statusBadge = '<span class="status-badge low">Low Stock</span>';
//         else statusBadge = '<span class="status-badge good">Good</span>';

//         const row = `
//             <tr>
//                 <td style="font-weight:600;">${item.name}</td>
//                 <td>${catName}</td>
//                 <td style="font-weight:700; color: ${stock <= 10 ? '#f44336' : 'var(--navy)'}">${stock}</td>
//                 <td>${item.unit || 'pcs'}</td>
//                 <td>₱${parseFloat(item.cost || 0).toLocaleString()}</td>
//                 <td>${item.supplier || '--'}</td>
//                 <td>${statusBadge}</td>
//                 <td>
//                     <div class="actions">
//                         <button class="btn-icon edit" onclick="window.editItem('${item.id}')"><i class="fas fa-edit"></i></button>
//                         <button class="btn-icon delete" onclick="window.deleteItem('${item.id}')"><i class="fas fa-trash"></i></button>
//                     </div>
//                 </td>
//             </tr>
//         `;
//         tbody.innerHTML += row;
//     });
// }

// function filterInventory() {
//     const search = document.getElementById('searchInput').value.toLowerCase();
//     const category = document.getElementById('categoryFilter').value;
//     const stockStatus = document.getElementById('stockFilter').value;

//     const filtered = inventoryData.filter(item => {
//         const matchSearch = item.name.toLowerCase().includes(search);
//         const matchCategory = category === 'all' || item.category === category;
        
//         let matchStock = true;
//         const stock = item.quantity || 0;
//         if (stockStatus === 'low') matchStock = stock > 0 && stock <= 10;
//         if (stockStatus === 'out') matchStock = stock === 0;
//         if (stockStatus === 'good') matchStock = stock > 10;

//         return matchSearch && matchCategory && matchStock;
//     });

//     renderTable(filtered);
// }

// // --- CATEGORY MANAGER LOGIC ---

// window.openCategoryManager = function() {
//     renderCategoryManager();
//     document.getElementById('categoryManagerModal').style.display = 'flex';
// };

// function renderCategoryManager() {
//     const container = document.getElementById('categoryListContainer');
//     container.innerHTML = '';

//     if (allCategories.length === 0) {
//         container.innerHTML = '<p class="text-center" style="color:var(--text-grey);">No categories found.</p>';
//         return;
//     }

//     allCategories.forEach(cat => {
//         const div = document.createElement('div');
//         div.className = 'category-item';
//         div.innerHTML = `
//             <span>${cat.name}</span>
//             <button class="btn-sm-delete" onclick="window.deleteCategory('${cat.id}')">
//                 <i class="fas fa-trash"></i>
//             </button>
//         `;
//         container.appendChild(div);
//     });
// }

// window.deleteCategory = function(id) {
//     document.getElementById('deleteCatId').value = id;
//     // Hide manager, show confirm
//     document.getElementById('categoryManagerModal').style.display = 'none';
//     document.getElementById('deleteCategoryModal').style.display = 'flex';
// };

// window.confirmDeleteCategory = async function() {
//     const id = document.getElementById('deleteCatId').value;
//     if(!id) return;

//     try {
//         await deleteDoc(doc(db, "categories", id));
//         showToast("Category deleted successfully");
//         window.closeModal(); // Closes confirmation
//         // Re-open manager to show updated list
//         window.openCategoryManager();
//     } catch (e) {
//         showToast("Error deleting category: " + e.message, "error");
//     }
// };

// // --- ITEM MODAL ACTIONS ---

// window.openAddModal = function() {
//     document.getElementById('modalTitle').innerText = 'Add New Item';
//     document.getElementById('inventoryForm').reset();
//     document.getElementById('itemId').value = "";
//     document.getElementById('itemModal').style.display = 'flex';
// };

// window.editItem = function(id) {
//     const item = inventoryData.find(i => i.id === id);
//     if (!item) return;

//     document.getElementById('modalTitle').innerText = 'Edit Item';
//     document.getElementById('itemId').value = item.id;
//     document.getElementById('itemName').value = item.name;
//     document.getElementById('itemCategory').value = item.category;
//     document.getElementById('itemStock').value = item.quantity;
//     document.getElementById('itemUnit').value = item.unit || 'pcs';
//     document.getElementById('itemCost').value = item.cost || '';
//     document.getElementById('itemSupplier').value = item.supplier || '';

//     document.getElementById('itemModal').style.display = 'flex';
// };

// window.saveItem = async function() {
//     const id = document.getElementById('itemId').value;
//     const name = document.getElementById('itemName').value;
//     const category = document.getElementById('itemCategory').value;
//     const stock = parseInt(document.getElementById('itemStock').value);
//     const unit = document.getElementById('itemUnit').value;
//     const cost = parseFloat(document.getElementById('itemCost').value);
//     const supplier = document.getElementById('itemSupplier').value;

//     if (!name || !category || isNaN(stock)) {
//         showToast("Please fill in required fields", "error");
//         return;
//     }

//     const itemData = {
//         name, category, quantity: stock, unit, cost: cost || 0, supplier,
//         active: true, 
//         updatedAt: new Date()
//     };

//     try {
//         if (id) {
//             await updateDoc(doc(db, "products", id), itemData);
//             showToast("Inventory updated successfully");
//         } else {
//             itemData.createdAt = new Date();
//             itemData.price = 0; 
//             await addDoc(collection(db, "products"), itemData);
//             showToast("New item added to inventory");
//         }
//         window.closeModal();
//     } catch (e) {
//         showToast("Error saving item: " + e.message, "error");
//     }
// };

// window.deleteItem = function(id) {
//     document.getElementById('deleteItemId').value = id;
//     document.getElementById('deleteModal').style.display = 'flex';
// };

// window.confirmDelete = async function() {
//     const id = document.getElementById('deleteItemId').value;
//     if(!id) return;

//     try {
//         await deleteDoc(doc(db, "products", id));
//         showToast("Item deleted from inventory");
//         window.closeModal();
//     } catch (e) {
//         showToast("Error deleting: " + e.message, "error");
//     }
// };

// window.closeModal = function() {
//     document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
// };

// window.printInventory = function() {
//     window.print();
// };

// window.onclick = function(event) {
//     if (event.target.classList.contains('modal')) {
//         window.closeModal();
//     }
// };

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





import { 
    collection, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    doc, 
    onSnapshot, 
    query, 
    orderBy 
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// Make sure this points to your actual firebase config file
import { db } from './firebase.js';

let inventoryData = [];
let allCategories = [];

document.addEventListener('DOMContentLoaded', () => {
    initTheme();

    const dateEl = document.getElementById('currentDate');
    if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    // --- 1. LIVE CATEGORIES LISTENER (FIXED) ---
    const catQuery = query(collection(db, "categories"), orderBy("name", "asc"));
    onSnapshot(catQuery, (snapshot) => {
        allCategories = [];
        const filterSelect = document.getElementById('categoryFilter');
        const modalSelect = document.getElementById('itemCategory');
        
        // Save current selection to restore after refresh
        const currentFilter = filterSelect ? filterSelect.value : 'all';

        // Reset Dropdowns
        if(filterSelect) filterSelect.innerHTML = '<option value="all">All Categories</option>';
        if(modalSelect) modalSelect.innerHTML = '<option value="" disabled selected>Select Category</option>';

        snapshot.forEach(doc => {
            const data = doc.data();
            
            // *** CRITICAL FIX HERE ***
            // We save the REAL document ID (1ZaIwX...) as 'firestoreId'
            // to avoid it being overwritten by the 'id' field ("seafoods") inside your data.
            allCategories.push({ 
                firestoreId: doc.id, 
                ...data 
            });
            
            // Populate dropdowns (using data.id is fine here for value if that's what you store in products)
            if(filterSelect) filterSelect.innerHTML += `<option value="${doc.id}">${data.name}</option>`;
            if(modalSelect) modalSelect.innerHTML += `<option value="${doc.id}">${data.name}</option>`;
        });

        // Restore selection
        if(filterSelect) filterSelect.value = currentFilter;
        
        // If Category Manager is open, refresh the list in real-time
        const managerModal = document.getElementById('categoryManagerModal');
        if(managerModal && managerModal.style.display === 'flex') {
            renderCategoryManager();
        }
    });

    // --- 2. LIVE INVENTORY LISTENER ---
    const prodQuery = query(collection(db, "products"), orderBy("name", "asc"));
    onSnapshot(prodQuery, (snapshot) => {
        inventoryData = [];
        snapshot.forEach(doc => {
            inventoryData.push({ id: doc.id, ...doc.data() });
        });
        updateDashboard(inventoryData);
        renderTable(inventoryData);
    }, (error) => {
        console.error("Inventory Error:", error);
        showToast("Error loading inventory", "error");
    });

    // --- 3. EVENT LISTENERS ---
    document.getElementById('searchInput')?.addEventListener('keyup', filterInventory);
    document.getElementById('categoryFilter')?.addEventListener('change', filterInventory);
    document.getElementById('stockFilter')?.addEventListener('change', filterInventory);
});

// --- THEME ---
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

// --- CORE FUNCTIONS ---
function updateDashboard(data) {
    const totalItems = data.length;
    const lowStock = data.filter(i => (i.quantity || 0) <= 10).length;
    const totalValue = data.reduce((acc, i) => acc + ((i.quantity || 0) * (i.cost || 0)), 0);

    document.getElementById('totalItemsCount').innerText = totalItems;
    document.getElementById('lowStockCount').innerText = lowStock;
    document.getElementById('totalInventoryValue').innerText = '₱' + totalValue.toLocaleString(undefined, {minimumFractionDigits: 2});
}

function renderTable(data) {
    const tbody = document.getElementById('inventoryTableBody');
    if(!tbody) return;
    tbody.innerHTML = '';

    if (data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 30px; color:var(--text-grey);">No items found</td></tr>';
        return;
    }

    data.forEach(item => {
        // Find category name by matching IDs
        const catObj = allCategories.find(c => c.firestoreId === item.category || c.id === item.category);
        const catName = catObj ? catObj.name : 'General';
        
        const stock = item.quantity || 0;
        
        let statusBadge = '';
        if (stock === 0) statusBadge = '<span class="status-badge out">Out of Stock</span>';
        else if (stock <= 10) statusBadge = '<span class="status-badge low">Low Stock</span>';
        else statusBadge = '<span class="status-badge good">Good</span>';

        const row = `
            <tr>
                <td style="font-weight:600;">${item.name}</td>
                <td>${catName}</td>
                <td style="font-weight:700; color: ${stock <= 10 ? '#f44336' : 'var(--navy)'}">${stock}</td>
                <td>${item.unit || 'pcs'}</td>
                <td>₱${parseFloat(item.cost || 0).toLocaleString()}</td>
                <td>${item.supplier || '--'}</td>
                <td>${statusBadge}</td>
                <td>
                    <div class="actions">
                        <button class="btn-icon edit" onclick="window.editItem('${item.id}')"><i class="fas fa-edit"></i></button>
                        <button class="btn-icon delete" onclick="window.deleteItem('${item.id}')"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function filterInventory() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const stockStatus = document.getElementById('stockFilter').value;

    const filtered = inventoryData.filter(item => {
        const matchSearch = item.name.toLowerCase().includes(search);
        const matchCategory = category === 'all' || item.category === category;
        
        let matchStock = true;
        const stock = item.quantity || 0;
        if (stockStatus === 'low') matchStock = stock > 0 && stock <= 10;
        if (stockStatus === 'out') matchStock = stock === 0;
        if (stockStatus === 'good') matchStock = stock > 10;

        return matchSearch && matchCategory && matchStock;
    });

    renderTable(filtered);
}

// --- CATEGORY MANAGER LOGIC (FIXED) ---

// 1. Open Manager
window.openCategoryManager = function() {
    renderCategoryManager();
    document.getElementById('categoryManagerModal').style.display = 'flex';
};

// 2. Render List
function renderCategoryManager() {
    const container = document.getElementById('categoryListContainer');
    if (!container) return;
    
    container.innerHTML = '';

    if (allCategories.length === 0) {
        container.innerHTML = '<p class="text-center" style="color:var(--text-grey);">No categories found.</p>';
        return;
    }

    allCategories.forEach(cat => {
        const div = document.createElement('div');
        div.className = 'category-item';
        // *** FIX: Use 'cat.firestoreId' (the real Key) instead of 'cat.id' ("seafoods") ***
        div.innerHTML = `
            <span>${cat.name}</span>
            <button class="btn-sm-delete" onclick="window.deleteCategory('${cat.firestoreId}')">
                <i class="fas fa-trash"></i>
            </button>
        `;
        container.appendChild(div);
    });
}

// 3. Trigger Delete (Swaps Modals)
window.deleteCategory = function(id) {
    console.log("Selected Category ID to delete:", id); 
    document.getElementById('deleteCatId').value = id;
    document.getElementById('categoryManagerModal').style.display = 'none';
    document.getElementById('deleteCategoryModal').style.display = 'flex';
};

// 4. Confirm Delete (The Fix)
window.confirmDeleteCategory = async function() {
    const id = document.getElementById('deleteCatId').value;
    
    // Safety check for empty ID
    if(!id) {
        showToast("Error: No Category ID found", "error");
        return;
    }

    try {
        console.log("Deleting document from 'categories' collection, ID:", id);
        
        // 1. Send delete command to Firebase using the REAL ID
        await deleteDoc(doc(db, "categories", id));
        
        // 2. OPTIMISTIC UPDATE
        // Remove from local array immediately so UI updates fast
        allCategories = allCategories.filter(cat => cat.firestoreId !== id);
        
        showToast("Category deleted successfully");
        
        // 3. Hide delete modal
        document.getElementById('deleteCategoryModal').style.display = 'none';
        
        // 4. Re-open manager modal with the Updated Array
        window.openCategoryManager();
        
    } catch (e) {
        console.error("Delete Error:", e);
        showToast("Error deleting: " + e.message, "error");
    }
};

// --- ITEM MODAL ACTIONS ---

window.openAddModal = function() {
    document.getElementById('modalTitle').innerText = 'Add New Item';
    document.getElementById('inventoryForm').reset();
    document.getElementById('itemId').value = "";
    document.getElementById('itemModal').style.display = 'flex';
};

window.editItem = function(id) {
    const item = inventoryData.find(i => i.id === id);
    if (!item) return;

    document.getElementById('modalTitle').innerText = 'Edit Item';
    document.getElementById('itemId').value = item.id;
    document.getElementById('itemName').value = item.name;
    document.getElementById('itemCategory').value = item.category;
    document.getElementById('itemStock').value = item.quantity;
    document.getElementById('itemUnit').value = item.unit || 'pcs';
    document.getElementById('itemCost').value = item.cost || '';
    document.getElementById('itemSupplier').value = item.supplier || '';

    document.getElementById('itemModal').style.display = 'flex';
};

window.saveItem = async function() {
    const id = document.getElementById('itemId').value;
    const name = document.getElementById('itemName').value;
    const category = document.getElementById('itemCategory').value;
    const stock = parseInt(document.getElementById('itemStock').value);
    const unit = document.getElementById('itemUnit').value;
    const cost = parseFloat(document.getElementById('itemCost').value);
    const supplier = document.getElementById('itemSupplier').value;

    if (!name || !category || isNaN(stock)) {
        showToast("Please fill in required fields", "error");
        return;
    }

    const itemData = {
        name, category, quantity: stock, unit, cost: cost || 0, supplier,
        active: true, 
        updatedAt: new Date()
    };

    try {
        if (id) {
            await updateDoc(doc(db, "products", id), itemData);
            showToast("Inventory updated successfully");
        } else {
            itemData.createdAt = new Date();
            itemData.price = 0; 
            await addDoc(collection(db, "products"), itemData);
            showToast("New item added to inventory");
        }
        window.closeModal();
    } catch (e) {
        showToast("Error saving item: " + e.message, "error");
    }
};

window.deleteItem = function(id) {
    document.getElementById('deleteItemId').value = id;
    document.getElementById('deleteModal').style.display = 'flex';
};

window.confirmDelete = async function() {
    const id = document.getElementById('deleteItemId').value;
    if(!id) return;

    try {
        await deleteDoc(doc(db, "products", id));
        showToast("Item deleted from inventory");
        window.closeModal();
    } catch (e) {
        showToast("Error deleting: " + e.message, "error");
    }
};

window.closeModal = function() {
    document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
};

window.printInventory = function() {
    window.print();
};

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        window.closeModal();
    }
};

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    toast.innerHTML = `<i class="fas ${icon} toast-icon"></i><span class="toast-msg">${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}


