// // Check if user is logged in
// function checkAuth() {
//     const isLoggedIn = localStorage.getItem('isLoggedIn');
//     const currentPage = window.location.pathname.split('/').pop();
    
//     // If not logged in and trying to access protected pages
//     if (!isLoggedIn && currentPage !== 'login.html' && currentPage !== 'index.html') {
//         window.location.href = 'login.html';
//         return false;
//     }
    
//     // If logged in and trying to access login page
//     if (isLoggedIn && currentPage === 'login.html') {
//         window.location.href = 'dashboard.html';
//         return false;
//     }
    
//     return true;
// }

// // Handle login form submission
// document.addEventListener('DOMContentLoaded', function() {
//     const loginForm = document.getElementById('loginForm');
    
//     if (loginForm) {
//         loginForm.addEventListener('submit', function(e) {
//             e.preventDefault();
            
//             const username = document.getElementById('username').value;
//             const password = document.getElementById('password').value;
//             const rememberMe = document.getElementById('remember')?.checked;
            
//             // Simple authentication (in real app, this would be server-side)
//             if (username === 'admin' && password === 'password123') {
//                 localStorage.setItem('isLoggedIn', 'true');
//                 localStorage.setItem('username', username);
                
//                 if (rememberMe) {
//                     localStorage.setItem('rememberMe', 'true');
//                 } else {
//                     localStorage.removeItem('rememberMe');
//                 }
                
//                 // Redirect to dashboard
//                 window.location.href = 'dashboard.html';
//             } else {
//                 alert('Invalid username or password. Try: admin / password123');
//             }
//         });
//     }
    
//     // Show/hide password
//     const showPasswordBtn = document.getElementById('showPassword');
//     if (showPasswordBtn) {
//         showPasswordBtn.addEventListener('click', function() {
//             const passwordInput = document.getElementById('password');
//             const icon = this.querySelector('i');
            
//             if (passwordInput.type === 'password') {
//                 passwordInput.type = 'text';
//                 icon.classList.remove('fa-eye');
//                 icon.classList.add('fa-eye-slash');
//             } else {
//                 passwordInput.type = 'password';
//                 icon.classList.remove('fa-eye-slash');
//                 icon.classList.add('fa-eye');
//             }
//         });
//     }
    
//     // Handle logout
//     const logoutBtn = document.getElementById('logoutBtn');
//     if (logoutBtn) {
//         logoutBtn.addEventListener('click', function(e) {
//             e.preventDefault();
            
//             if (confirm('Are you sure you want to logout?')) {
//                 localStorage.removeItem('isLoggedIn');
//                 localStorage.removeItem('username');
//                 window.location.href = 'login.html';
//             }
//         });
//     }
    
//     // Set username in dashboard if logged in
//     const username = localStorage.getItem('username');
//     const userProfileSpan = document.querySelector('.user-profile span');
//     if (userProfileSpan && username) {
//         userProfileSpan.textContent = username.charAt(0).toUpperCase() + username.slice(1);
//     }
    
//     // Check authentication on page load
//     checkAuth();
// });

// --- TEMPORARY JS FOR DESIGN MODE (NO FIREBASE) ---









// // --- FIREBASE CONFIGURATION ---
// // ⚠️ These are YOUR specific keys you provided
// const firebaseConfig = {
//   apiKey: "AIzaSyBvsn9hLvi4Tq9mLvoo1-YL1uzbB_ntL7s",
//   authDomain: "pos-and-sales-monitoring.firebaseapp.com",
//   projectId: "pos-and-sales-monitoring",
//   storageBucket: "pos-and-sales-monitoring.firebasestorage.app",
//   messagingSenderId: "516453934117",
//   appId: "1:516453934117:web:1783067b8aa6b37373cbcc",
//   measurementId: "G-FT1G64DB9N"
// };

// // Initialize Firebase (Compat version matching your HTML scripts)
// if (!firebase.apps.length) {
//     firebase.initializeApp(firebaseConfig);
// }

// const auth = firebase.auth();
// const db = firebase.firestore();

// // --- ROLE REDIRECT LOGIC ---
// async function handleUserRedirect(user) {
//     const errorMsg = document.getElementById('error-msg');
    
//     try {
//         // 1. Get the user document from Firestore
//         const userDoc = await db.collection('users').doc(user.uid).get();

//         if (userDoc.exists) {
//             const userData = userDoc.data();
//             const role = userData.role || 'cashier'; // Default to cashier

//             // Save session
//             localStorage.setItem('isLoggedIn', 'true');
//             localStorage.setItem('username', userData.name || user.displayName || user.email.split('@')[0]);
//             localStorage.setItem('role', role);

//             // Redirect based on role
//             if (role === 'cashier') {
//                 window.location.href = 'pos.html';
//             } else {
//                 window.location.href = 'dashboard.html';
//             }
//         } else {
//             // 2. If User exists in Auth but NOT in Database (First time login)
//             // We create a default entry.
//             // Since you are the admin, we will force create this as 'cashier' for safety
//             // You must manually change this to 'admin' in Firebase Console for your specific account
//             await db.collection('users').doc(user.uid).set({
//                 email: user.email,
//                 name: user.displayName || user.email.split('@')[0],
//                 role: 'cashier', 
//                 createdAt: firebase.firestore.FieldValue.serverTimestamp()
//             });
            
//             localStorage.setItem('isLoggedIn', 'true');
//             localStorage.setItem('username', user.displayName || user.email);
//             localStorage.setItem('role', 'cashier');
//             window.location.href = 'pos.html';
//         }

//     } catch (error) {
//         console.error("Error fetching user role:", error);
//         if (errorMsg) errorMsg.textContent = "System Error: Could not verify user privileges.";
//     }
// }

// // --- AUTHENTICATION HANDLERS ---
// document.addEventListener('DOMContentLoaded', function() {
    
//     const loginForm = document.getElementById('loginForm');
//     const googleBtn = document.getElementById('googleLoginBtn');
//     const facebookBtn = document.getElementById('facebookLoginBtn');
//     const errorMsg = document.getElementById('error-msg');

//     // 1. LOGIN FORM SUBMISSION
//     if (loginForm) {
//         loginForm.addEventListener('submit', function(e) {
//             e.preventDefault();
            
//             // Get values
//             const usernameInput = document.getElementById('username').value.trim();
//             const password = document.getElementById('password').value;
            
//             errorMsg.textContent = 'Authenticating...';

//             // 🟢 SMART EMAIL HANDLING
//             // If user types "louige@gmail.com", use it as is.
//             // If user types "admin", automatically convert to "admin@geneslechon.com"
//             let email = usernameInput;
//             if (!email.includes('@')) {
//                 email = usernameInput + "@geneslechon.com";
//             }

//             // Sign In
//             auth.signInWithEmailAndPassword(email, password)
//                 .then((userCredential) => {
//                     handleUserRedirect(userCredential.user);
//                 })
//                 .catch((error) => {
//                     console.error("Login Error:", error.code, error.message);
//                     if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
//                         errorMsg.textContent = "Invalid email/username or password.";
//                     } else if (error.code === 'auth/invalid-email') {
//                         errorMsg.textContent = "Invalid email format.";
//                     } else {
//                         errorMsg.textContent = "Login failed. Check your connection.";
//                     }
//                 });
//         });
//     }

//     // 2. GOOGLE LOGIN
//     if (googleBtn) {
//         googleBtn.addEventListener('click', function() {
//             const provider = new firebase.auth.GoogleAuthProvider();
//             auth.signInWithPopup(provider)
//                 .then((result) => {
//                     handleUserRedirect(result.user);
//                 })
//                 .catch((error) => {
//                     errorMsg.textContent = error.message;
//                 });
//         });
//     }

//     // 3. FACEBOOK LOGIN
//     if (facebookBtn) {
//         facebookBtn.addEventListener('click', function() {
//             const provider = new firebase.auth.FacebookAuthProvider();
//             auth.signInWithPopup(provider)
//                 .then((result) => {
//                     handleUserRedirect(result.user);
//                 })
//                 .catch((error) => {
//                     errorMsg.textContent = error.message;
//                 });
//         });
//     }

//     // Check Auth State on Load
//     auth.onAuthStateChanged((user) => {
//         const path = window.location.pathname;
//         const page = path.split("/").pop();
        
//         // If user is logged in, but on login page -> Redirect them
//         if (user && (page === 'index.html' || page === 'login.html' || page === '')) {
//             handleUserRedirect(user);
//         }
//     });
// });

// // --- GLOBAL AUTH CHECK (Protect Dashboard/POS) ---
// function checkAuth() {
//     const isLoggedIn = localStorage.getItem('isLoggedIn');
//     const role = localStorage.getItem('role');
//     const path = window.location.pathname;
//     const page = path.split("/").pop();

//     // 1. If NOT logged in, kick out of protected pages
//     if (!isLoggedIn && page !== 'index.html' && page !== 'login.html') {
//         window.location.href = 'index.html';
//     }

//     // 2. Role Protection
//     if (isLoggedIn) {
//         // If Cashier tries to access Admin Dashboard
//         if (role === 'cashier' && page === 'dashboard.html') {
//             alert("Access Denied: Admins Only");
//             window.location.href = 'pos.html';
//         }
//         // (Optional) If Admin tries to access POS? 
//         // Usually admins are allowed everywhere, so we leave this open.
//     }
// }

// // Run check immediately
// if (window.location.pathname.split('/').pop() !== 'index.html') {
//     checkAuth();
// }





// --- FIREBASE CONFIGURATION ---
// const firebaseConfig = {
//     apiKey: "AIzaSyBvsn9hLvi4Tq9mLvoo1-YL1uzbB_ntL7s",
//     authDomain: "pos-and-sales-monitoring.firebaseapp.com",
//     projectId: "pos-and-sales-monitoring",
//     storageBucket: "pos-and-sales-monitoring.firebasestorage.app",
//     messagingSenderId: "516453934117",
//     appId: "1:516453934117:web:1783067b8aa6b37373cbcc",
//     measurementId: "G-FT1G64DB9N"
// };

// // Initialize Firebase Globally
// if (!firebase.apps.length) {
//     firebase.initializeApp(firebaseConfig);
// }

// const auth = firebase.auth();
// const db = firebase.firestore();

// // --- LOGOUT FUNCTION (Accessible by HTML) ---
// window.performLogout = function() {
//     console.log("Signing out...");
//     auth.signOut().then(() => {
//         // Clear session data
//         localStorage.clear();
//         // Go to login page
//         window.location.href = 'index.html';
//     }).catch((error) => {
//         console.error("Logout Error:", error);
//         alert("Logout failed: " + error.message);
//     });
// };

// // --- LOGIN & REDIRECT LOGIC ---
// async function handleUserRedirect(user) {
//     const errorMsg = document.getElementById('error-msg');
    
//     try {
//         const userDoc = await db.collection('users').doc(user.uid).get();

//         if (userDoc.exists) {
//             const userData = userDoc.data();
//             const role = userData.role || 'cashier'; 

//             localStorage.setItem('isLoggedIn', 'true');
//             localStorage.setItem('username', userData.name || user.displayName || user.email.split('@')[0]);
//             localStorage.setItem('role', role);

//             if (role === 'cashier') {
//                 window.location.href = 'pos.html';
//             } else {
//                 window.location.href = 'dashboard.html';
//             }
//         } else {
//             // New user setup
//             await db.collection('users').doc(user.uid).set({
//                 email: user.email,
//                 name: user.displayName || user.email.split('@')[0],
//                 role: 'cashier', 
//                 createdAt: firebase.firestore.FieldValue.serverTimestamp()
//             });
            
//             localStorage.setItem('isLoggedIn', 'true');
//             localStorage.setItem('username', user.displayName || user.email);
//             localStorage.setItem('role', 'cashier');
//             window.location.href = 'pos.html';
//         }

//     } catch (error) {
//         console.error("Error fetching user role:", error);
//         if (errorMsg) errorMsg.textContent = "System Error: Could not verify user privileges.";
//     }
// }

// document.addEventListener('DOMContentLoaded', function() {
//     // 1. Login Page Logic
//     const loginForm = document.getElementById('loginForm');
//     if (loginForm) {
//         loginForm.addEventListener('submit', function(e) {
//             e.preventDefault();
//             const usernameInput = document.getElementById('username').value.trim();
//             const password = document.getElementById('password').value;
//             const errorMsg = document.getElementById('error-msg');
//             errorMsg.textContent = 'Authenticating...';

//             let email = usernameInput;
//             if (!email.includes('@')) email = usernameInput + "@geneslechon.com";

//             auth.signInWithEmailAndPassword(email, password)
//                 .then((userCredential) => handleUserRedirect(userCredential.user))
//                 .catch((error) => {
//                     errorMsg.textContent = "Invalid username/password.";
//                     console.error(error);
//                 });
//         });
        
//         // Social Login Listeners
//         const googleBtn = document.getElementById('googleLoginBtn');
//         if(googleBtn) googleBtn.addEventListener('click', () => {
//              auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).then(r => handleUserRedirect(r.user));
//         });
//         const fbBtn = document.getElementById('facebookLoginBtn');
//         if(fbBtn) fbBtn.addEventListener('click', () => {
//              auth.signInWithPopup(new firebase.auth.FacebookAuthProvider()).then(r => handleUserRedirect(r.user));
//         });
//     }

//     // 2. Auth State Listener
//     auth.onAuthStateChanged((user) => {
//         const path = window.location.pathname;
//         const page = path.split("/").pop();
        
//         if (user && (page === 'index.html' || page === 'login.html' || page === '')) {
//             handleUserRedirect(user);
//         }
//         if (!user && page !== 'index.html' && page !== 'login.html') {
//             window.location.href = 'index.html';
//         }
//     });
// });












// js/auth.js

// --- FIREBASE CONFIGURATION ---
// const firebaseConfig = {
//     apiKey: "AIzaSyBvsn9hLvi4Tq9mLvoo1-YL1uzbB_ntL7s",
//     authDomain: "pos-and-sales-monitoring.firebaseapp.com",
//     projectId: "pos-and-sales-monitoring",
//     storageBucket: "pos-and-sales-monitoring.firebasestorage.app",
//     messagingSenderId: "516453934117",
//     appId: "1:516453934117:web:1783067b8aa6b37373cbcc",
//     measurementId: "G-FT1G64DB9N"
// };

// // Initialize Firebase
// if (!firebase.apps.length) {
//     firebase.initializeApp(firebaseConfig);
// }

// const auth = firebase.auth();
// const db = firebase.firestore();

// // --- GLOBAL LOGOUT FUNCTION ---
// // This is called by the Logout button in POS and Dashboard
// window.performLogout = function() {
//     auth.signOut().then(() => {
//         localStorage.clear();
//         window.location.href = 'index.html';
//     }).catch((error) => {
//         console.error("Logout Error:", error);
//         alert("Logout failed: " + error.message);
//     });
// };

// // --- MAIN SECURITY LOGIC (Runs on every page) ---
// auth.onAuthStateChanged(async (user) => {
//     const path = window.location.pathname;
//     const page = path.split("/").pop() || 'index.html';

//     // 1. IF NOT LOGGED IN -> Kick to Login Page
//     if (!user) {
//         if (page !== 'index.html' && page !== 'login.html') {
//             window.location.href = 'index.html';
//         }
//         return;
//     }

//     // 2. IF LOGGED IN -> Check Role
//     if (user) {
//         // Try getting role from storage first (fast)
//         let role = localStorage.getItem('role');

//         // If not in storage, fetch from DB (slow but accurate)
//         if (!role) {
//             const doc = await db.collection('users').doc(user.uid).get();
//             if (doc.exists) {
//                 role = doc.data().role;
//                 localStorage.setItem('role', role);
//             }
//         }

//         // --- STRICT CASHIER LOCKDOWN ---
//         if (role === 'cashier') {
//             // If Cashier is NOT on pos.html (and not on login/index), KICK THEM OUT
//             if (page !== 'pos.html' && page !== 'index.html') {
//                 console.warn("Cashier attempted to access restricted page.");
//                 window.location.replace('pos.html'); 
//             }
//         }
        
//         // --- ADMIN REDIRECT ---
//         // If logged-in user visits login page, send them to their dashboard
//         if (page === 'index.html' || page === 'login.html') {
//             if (role === 'cashier') window.location.href = 'pos.html';
//             else window.location.href = 'dashboard.html';
//         }
//     }
// });

// // --- LOGIN PAGE LOGIC ---
// document.addEventListener('DOMContentLoaded', function() {
//     const loginForm = document.getElementById('loginForm');
    
//     if (loginForm) {
//         loginForm.addEventListener('submit', function(e) {
//             e.preventDefault();
//             const usernameInput = document.getElementById('username').value.trim();
//             const password = document.getElementById('password').value;
//             const errorMsg = document.getElementById('error-msg');
            
//             if(errorMsg) errorMsg.textContent = 'Authenticating...';

//             let email = usernameInput;
//             if (!email.includes('@')) email = usernameInput + "@geneslechon.com";

//             auth.signInWithEmailAndPassword(email, password)
//                 .then(async (userCredential) => {
//                     // Check Role immediately
//                     const uid = userCredential.user.uid;
//                     const doc = await db.collection('users').doc(uid).get();
//                     let role = 'cashier';
                    
//                     if(doc.exists) {
//                         role = doc.data().role || 'cashier';
//                         localStorage.setItem('role', role);
//                         localStorage.setItem('username', doc.data().name || 'User');
//                     }
                    
//                     if (role === 'cashier') window.location.href = 'pos.html';
//                     else window.location.href = 'dashboard.html';
//                 })
//                 .catch((error) => {
//                     if(errorMsg) errorMsg.textContent = "Invalid Credentials";
//                 });
//         });
        
//         // Social Login
//         const googleBtn = document.getElementById('googleLoginBtn');
//         if(googleBtn) googleBtn.addEventListener('click', () => {
//              auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
//         });
//         const fbBtn = document.getElementById('facebookLoginBtn');
//         if(fbBtn) fbBtn.addEventListener('click', () => {
//              auth.signInWithPopup(new firebase.auth.FacebookAuthProvider());
//         });
//     }
// });



//finale code above 


// js/auth.js
// import { auth, db, doc, getDoc } from './firebase.js';
// import { 
//     onAuthStateChanged, 
//     signInWithEmailAndPassword, 
//     signOut 
// } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

// // 1. GLOBAL AUTH LISTENER (Protects Pages)
// onAuthStateChanged(auth, async (user) => {
//     const currentPath = window.location.pathname;
//     const page = currentPath.split("/").pop();

//     if (user) {
//         // User is logged in
//         if (page === 'index.html' || page === '') {
//             // If on login screen, check role and redirect
//             const role = await getUserRole(user.uid);
//             redirectUser(role);
//         } else {
//             // If inside the app, ensure we have the role stored
//             const storedRole = localStorage.getItem('userRole');
//             if (!storedRole) {
//                 const role = await getUserRole(user.uid);
//                 localStorage.setItem('userRole', role);
//             }
//         }
//     } else {
//         // User is logged out
//         if (page !== 'index.html' && page !== '') {
//             window.location.href = 'index.html';
//         }
//     }
// });

// // 2. LOGIN FORM LOGIC
// const loginForm = document.getElementById('loginForm');
// if (loginForm) {
//     loginForm.addEventListener('submit', async (e) => {
//         e.preventDefault();
        
//         const emailInput = document.getElementById('username').value.trim(); // This is the email
//         const passwordInput = document.getElementById('password').value;
//         const errorMsg = document.getElementById('error-msg');

//         if(errorMsg) errorMsg.style.display = 'none';

//         try {
//             // Sign in with exact email provided (e.g., louige@gmail.com)
//             const userCredential = await signInWithEmailAndPassword(auth, emailInput, passwordInput);
//             const user = userCredential.user;

//             // Fetch Role
//             const role = await getUserRole(user.uid);
            
//             // Save role for UI logic (sidebar hiding, etc.)
//             localStorage.setItem('userRole', role);
            
//             redirectUser(role);

//         } catch (error) {
//             console.error("Login Error:", error);
//             if(errorMsg) {
//                 errorMsg.style.display = 'block';
//                 errorMsg.textContent = "Login failed: " + error.message;
//             } else {
//                 alert("Login failed");
//             }
//         }
//     });
// }

// // 3. GET ROLE FROM FIRESTORE
// async function getUserRole(uid) {
//     try {
//         const userDocRef = doc(db, "users", uid);
//         const userDoc = await getDoc(userDocRef);

//         if (userDoc.exists()) {
//             const data = userDoc.data();
//             console.log("User Data Found:", data);
//             // Returns 'admin' or 'cashier'
//             return data.role ? data.role.toLowerCase() : 'cashier';
//         } else {
//             console.log("No user document found for ID:", uid);
//             return 'cashier'; // Default safe fallback
//         }
//     } catch (e) {
//         console.error("Error fetching role:", e);
//         return 'cashier';
//     }
// }

// // 4. REDIRECT USER BASED ON ROLE
// function redirectUser(role) {
//     if (role === 'admin') {
//         window.location.href = 'dashboard.html';
//     } else {
//         window.location.href = 'pos.html';
//     }
// }

// // 5. LOGOUT FUNCTION
// window.logout = function() {
//     if(confirm("Are you sure you want to logout?")) {
//         signOut(auth).then(() => {
//             localStorage.clear();
//             window.location.href = 'index.html';
//         });
//     }
// };








// import { auth, db, doc, getDoc } from './firebase.js';
// import { 
//     onAuthStateChanged, 
//     signInWithEmailAndPassword, 
//     signOut 
// } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

// // 1. GLOBAL AUTH LISTENER (Protects Pages)
// onAuthStateChanged(auth, async (user) => {
//     const currentPath = window.location.pathname;
//     const page = currentPath.split("/").pop();

//     if (user) {
//         // User is logged in
//         if (page === 'index.html' || page === '') {
//             // If on login screen, check role and redirect
//             const role = await getUserRole(user.uid);
//             redirectUser(role);
//         } else {
//             // If inside the app, ensure we have the role stored
//             const storedRole = localStorage.getItem('userRole');
//             if (!storedRole) {
//                 const role = await getUserRole(user.uid);
//                 localStorage.setItem('userRole', role);
//             }
//         }
//     } else {
//         // User is logged out
//         if (page !== 'index.html' && page !== '') {
//             window.location.href = 'index.html';
//         }
//     }
// });

// // 2. LOGIN FORM LOGIC
// const loginForm = document.getElementById('loginForm');
// if (loginForm) {
//     loginForm.addEventListener('submit', async (e) => {
//         e.preventDefault();
        
//         const emailInput = document.getElementById('username').value.trim(); 
//         const passwordInput = document.getElementById('password').value;
//         const errorMsg = document.getElementById('error-msg');

//         if(errorMsg) errorMsg.style.display = 'none';

//         try {
//             // A. Authenticate with Firebase Auth
//             const userCredential = await signInWithEmailAndPassword(auth, emailInput, passwordInput);
//             const user = userCredential.user;

//             // --- ADDED FUNCTION: CHECK STATUS & SAVE NAME ---
//             const userDocRef = doc(db, "users", user.uid);
//             const userDoc = await getDoc(userDocRef);

//             if (userDoc.exists()) {
//                 const data = userDoc.data();
                
//                 // 1. Check if Account is Disabled
//                 if (data.status === 'disabled') {
//                     await signOut(auth); // Log them out immediately
//                     throw new Error("Your account has been disabled. Please contact Admin.");
//                 }

//                 // 2. Save Name for Dashboard Display
//                 localStorage.setItem('userName', data.name || 'User'); 
//             }
//             // ------------------------------------------------

//             // B. Fetch Role & Redirect
//             const role = await getUserRole(user.uid);
//             localStorage.setItem('userRole', role);
            
//             redirectUser(role);

//         } catch (error) {
//             console.error("Login Error:", error);
//             if(errorMsg) {
//                 errorMsg.style.display = 'block';
//                 // Show specific message if disabled, otherwise generic error
//                 if(error.message.includes("disabled")) {
//                     errorMsg.textContent = error.message;
//                 } else {
//                     errorMsg.textContent = "Login failed: Invalid email or password";
//                 }
//             } else {
//                 alert("Login failed: " + error.message);
//             }
//         }
//     });
// }

// // 3. GET ROLE FROM FIRESTORE
// async function getUserRole(uid) {
//     try {
//         const userDocRef = doc(db, "users", uid);
//         const userDoc = await getDoc(userDocRef);

//         if (userDoc.exists()) {
//             const data = userDoc.data();
//             return data.role ? data.role.toLowerCase() : 'cashier';
//         } else {
//             return 'cashier'; // Default safe fallback
//         }
//     } catch (e) {
//         console.error("Error fetching role:", e);
//         return 'cashier';
//     }
// }

// // 4. REDIRECT USER BASED ON ROLE
// function redirectUser(role) {
//     if (role === 'admin') {
//         window.location.href = 'dashboard.html';
//     } else {
//         window.location.href = 'pos.html';
//     }
// }

// // 5. LOGOUT FUNCTION
// window.logout = function() {
//     if(confirm("Are you sure you want to logout?")) {
//         signOut(auth).then(() => {
//             localStorage.clear();
//             window.location.href = 'index.html';
//         });
//     }
// };




import { auth, db, doc, getDoc } from './firebase.js';
import { 
    onAuthStateChanged, 
    signInWithEmailAndPassword, 
    signOut 
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

// --- SECURITY: LIST OF ADMIN ONLY PAGES ---
const adminPages = [
    'dashboard.html', 
    'transactions.html', 
    'sales.html', 
    'inventory.html', 
    'products.html'
];

// 1. GLOBAL SECURITY LISTENER
onAuthStateChanged(auth, async (user) => {
    const currentPath = window.location.pathname;
    let page = currentPath.split("/").pop();
    if (page === '') page = 'index.html';

    if (user) {
        // --- LOGGED IN ---
        let role = localStorage.getItem('userRole');
        
        // Fetch role if missing
        if (!role) {
            role = await getUserRole(user.uid);
            localStorage.setItem('userRole', role);
        }

        // A. SECURITY: Kick Cashier out of Admin Pages
        if (role !== 'admin' && adminPages.includes(page)) {
            alert("Access Denied: Admins Only.");
            window.location.href = 'pos.html'; 
            return;
        }

        // B. UI: Hide Admin Links (Dashboard, etc.) for Cashiers
        if (role !== 'admin') {
            hideAdminLinks();
        }

        // C. Redirect from Login Page
        if (page === 'index.html') {
            if (role === 'admin') window.location.href = 'dashboard.html';
            else window.location.href = 'pos.html';
        }

    } else {
        // --- LOGGED OUT ---
        if (page !== 'index.html') {
            window.location.href = 'index.html';
        }
    }
});

// 2. HELPER: Hide Admin Links Safely
function hideAdminLinks() {
    // Select all links and buttons
    const elements = document.querySelectorAll('a, button, .menu-item');
    
    elements.forEach(el => {
        const href = el.getAttribute('href');
        const onclick = el.getAttribute('onclick') || '';
        const text = el.innerText.toLowerCase();
        const html = el.innerHTML.toLowerCase();

        // --- SAFETY CHECK: NEVER HIDE LOGOUT ---
        // If it looks like a logout button (has text 'log', icon 'sign-out', or calls logout function)
        if (text.includes('log') || html.includes('sign-out') || onclick.includes('logout')) {
            el.style.display = ''; // Ensure it is visible
            if(el.parentElement.tagName === 'LI') el.parentElement.style.display = '';
            return; // Skip hiding this element
        }
        // ---------------------------------------

        // Hide ONLY if strict match with Admin Pages list
        if (href && adminPages.includes(href)) {
            el.style.display = 'none';
            if(el.parentElement.tagName === 'LI') el.parentElement.style.display = 'none';
        }
    });
}

// 3. LOGOUT FUNCTION
window.logout = function() {
    if(confirm("Are you sure you want to logout?")) {
        signOut(auth).then(() => {
            localStorage.clear();
            window.location.replace('index.html');
        });
    }
};
// Keeps old function name working just in case
window.performLogout = window.logout; 

// 4. LOGIN LOGIC
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('username').value.trim(); 
        const pass = document.getElementById('password').value;
        const errorMsg = document.getElementById('error-msg');
        if(errorMsg) errorMsg.style.display = 'none';

        try {
            const cred = await signInWithEmailAndPassword(auth, email, pass);
            const user = cred.user;
            
            // Get User Name & Check Status
            const userDoc = await getDoc(doc(db, "users", user.uid));
            if (userDoc.exists()) {
                const data = userDoc.data();
                if (data.status === 'disabled') throw new Error("Account Disabled");
                localStorage.setItem('userName', data.name || 'User');
            }

            // Get Role & Redirect
            const role = await getUserRole(user.uid);
            localStorage.setItem('userRole', role);
            
            if (role === 'admin') window.location.href = 'dashboard.html';
            else window.location.href = 'pos.html';

        } catch (err) {
            if(errorMsg) {
                errorMsg.style.display = 'block';
                errorMsg.textContent = err.message;
            } else {
                alert(err.message);
            }
        }
    });
}

async function getUserRole(uid) {
    try {
        const snap = await getDoc(doc(db, "users", uid));
        return snap.exists() && snap.data().role ? snap.data().role.toLowerCase() : 'cashier';
    } catch(e) { return 'cashier'; }
}