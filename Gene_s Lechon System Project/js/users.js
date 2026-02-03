// 1. Get the initialized Database from your local file
import { db } from './firebase.js'; 

// 2. Get the Firestore TOOLS directly from the Internet (CDN)
// This was the missing link causing the "Loading..." freeze
import { 
    collection, 
    doc, 
    onSnapshot, 
    query, 
    setDoc, 
    updateDoc, 
    deleteDoc 
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// 3. Get Auth tools for creating users
import { initializeApp, getApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

console.log("Users JS Starting...");

// --- WINDOW FUNCTIONS (Keep buttons working) ---

window.openUserModal = function() {
    console.log("Button Clicked!"); 
    const modal = document.getElementById('userModal');
    if (modal) {
        document.getElementById('modalTitle').innerText = "Add New User";
        document.getElementById('userForm').reset();
        document.getElementById('editUserId').value = "";
        document.getElementById('email').disabled = false;
        document.getElementById('passwordGroup').style.display = 'block';
        document.getElementById('password').required = true;
        document.getElementById('status').value = 'active';
        modal.style.display = 'flex';
    }
};

window.closeAllModals = function() {
    document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
};

window.triggerEdit = function(id) {
    const user = allUsers.find(u => u.id === id);
    if (!user) return;
    document.getElementById('modalTitle').innerText = "Edit User";
    document.getElementById('editUserId').value = user.id;
    document.getElementById('fullName').value = user.name || '';
    document.getElementById('email').value = user.email || '';
    document.getElementById('role').value = user.role || 'cashier';
    document.getElementById('status').value = user.status || 'active';
    document.getElementById('email').disabled = true;
    document.getElementById('passwordGroup').style.display = 'none'; 
    document.getElementById('password').required = false;
    document.getElementById('userModal').style.display = 'flex';
};

window.triggerDelete = function(id) {
    document.getElementById('deleteUserId').value = id;
    document.getElementById('deleteModal').style.display = 'flex';
};

window.togglePassVisibility = function() {
    const passInput = document.getElementById('password');
    const icon = document.querySelector('.toggle-pass');
    if (passInput.type === "password") {
        passInput.type = "text";
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passInput.type = "password";
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
};

// --- CONFIGURATION ---
const firebaseConfig = {
    apiKey: "AIzaSyBvsn9hLvi4Tq9mLvoo1-YL1uzbB_ntL7s",
    authDomain: "pos-and-sales-monitoring.firebaseapp.com",
    projectId: "pos-and-sales-monitoring",
    storageBucket: "pos-and-sales-monitoring.firebasestorage.app",
    messagingSenderId: "516453934117",
    appId: "1:516453934117:web:1783067b8aa6b37373cbcc",
    measurementId: "G-FT1G64DB9N"
};

let allUsers = [];

// --- MAIN LOGIC ---
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('userForm');
    if (form) form.addEventListener('submit', handleFormSubmit);
    
    document.getElementById('confirmDeleteBtn')?.addEventListener('click', executeDelete);
    document.getElementById('userSearch')?.addEventListener('keyup', filterUsers);
    
    // Load Users immediately
    loadUsers();

    const dateEl = document.getElementById('currentDate');
    if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
});

function loadUsers() {
    try {
        console.log("Attempting to load users...");
        const q = query(collection(db, "users"));
        
        onSnapshot(q, (snapshot) => {
            allUsers = [];
            snapshot.forEach(docSnap => {
                allUsers.push({ id: docSnap.id, ...docSnap.data() });
            });
            console.log(`Loaded ${allUsers.length} users.`);
            renderUsers(allUsers);
        }, (error) => {
            console.error("Snapshot Error:", error);
            document.getElementById('usersTableBody').innerHTML = `<tr><td colspan="5" style="color:red; text-align:center;">Error: ${error.message}</td></tr>`;
        });
    } catch (err) {
        console.error("Load Function Crash:", err);
    }
}

function renderUsers(users) {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:30px; color:#888;">No users found in database.</td></tr>';
        return;
    }

    users.forEach(user => {
        const name = user.name || 'Unknown';
        const email = user.email || 'No Email';
        const role = user.role || 'cashier';
        const status = user.status || 'active';
        const avatarUrl = `https://ui-avatars.com/api/?name=${name}&background=random&color=fff&size=64`;
        const roleBadge = role === 'admin' ? 'admin' : 'cashier';
        const isActive = status === 'active';

        const row = `
            <tr>
                <td>
                    <div class="user-cell">
                        <img src="${avatarUrl}" alt="${name}">
                        <span>${name}</span>
                    </div>
                </td>
                <td>${email}</td>
                <td><span class="role-badge ${roleBadge}">${role.toUpperCase()}</span></td>
                <td>
                    <span class="status-badge ${isActive ? 'status-active' : 'status-disabled'}"></span>
                    ${isActive ? 'Active' : 'Disabled'}
                </td>
                <td>
                    <div class="actions">
                        <button class="btn-icon" onclick="window.triggerEdit('${user.id}')"><i class="fas fa-edit"></i></button>
                        ${role === 'admin' 
                            ? `<button class="btn-icon" style="opacity:0.3; cursor:not-allowed;"><i class="fas fa-trash"></i></button>`
                            : `<button class="btn-icon delete" onclick="window.triggerDelete('${user.id}')"><i class="fas fa-trash"></i></button>`
                        }
                    </div>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

async function handleFormSubmit(e) {
    e.preventDefault();
    const saveBtn = document.getElementById('saveUserBtn');
    
    const id = document.getElementById('editUserId').value;
    const name = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    const status = document.getElementById('status').value;

    saveBtn.innerText = "Processing...";
    saveBtn.disabled = true;

    try {
        if (id) {
            await updateDoc(doc(db, "users", id), { name, role, status });
            showToast("User updated successfully");
        } else {
            if (password.length < 6) throw new Error("Password must be 6+ characters");
            
            let secondaryApp;
            try { secondaryApp = getApp("SecondaryApp"); } 
            catch (e) { secondaryApp = initializeApp(firebaseConfig, "SecondaryApp"); }
            
            const secondaryAuth = getAuth(secondaryApp);
            const cred = await createUserWithEmailAndPassword(secondaryAuth, email, password);
            
            await setDoc(doc(db, "users", cred.user.uid), {
                name, email, role, status, createdAt: new Date()
            });
            
            showToast("User created successfully");
        }
        window.closeAllModals();
    } catch (err) {
        console.error(err);
        if(err.code === 'auth/email-already-in-use') showToast("Email already exists", "error");
        else showToast(err.message, "error");
    } finally {
        saveBtn.innerText = "Save User";
        saveBtn.disabled = false;
    }
}

async function executeDelete() {
    const id = document.getElementById('deleteUserId').value;
    const btn = document.getElementById('confirmDeleteBtn');
    btn.innerText = "Deleting...";
    btn.disabled = true;

    try {
        await deleteDoc(doc(db, "users", id));
        showToast("User deleted");
        window.closeAllModals();
    } catch (err) {
        showToast(err.message, "error");
    } finally {
        btn.innerText = "Delete";
        btn.disabled = false;
    }
}

function filterUsers() {
    const term = document.getElementById('userSearch').value.toLowerCase();
    const filtered = allUsers.filter(u => 
        (u.name && u.name.toLowerCase().includes(term)) || 
        (u.email && u.email.toLowerCase().includes(term))
    );
    renderUsers(filtered);
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas ${type==='success'?'fa-check-circle':'fa-exclamation-circle'}"></i> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}