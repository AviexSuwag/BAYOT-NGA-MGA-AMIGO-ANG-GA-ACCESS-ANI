


// // import { 
// //     db, collection, query, orderBy, onSnapshot, doc, updateDoc 
// // } from './firebase.js';

// // let allTransactions = [];
// // let volumeChartInstance = null;
// // let methodChartInstance = null;

// // document.addEventListener('DOMContentLoaded', () => {
// //     const dateEl = document.getElementById('currentDate');
// //     if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

// //     initCharts();

// //     const q = query(collection(db, "transactions"), orderBy("date", "desc"));
    
// //     onSnapshot(q, (snapshot) => {
// //         allTransactions = [];
// //         snapshot.forEach((doc) => {
// //             const data = doc.data();
// //             if (data.date && data.date.toDate) {
// //                 data.date = data.date.toDate();
// //             } else if (data.date) {
// //                 data.date = new Date(data.date);
// //             }
// //             allTransactions.push({ id: doc.id, ...data });
// //         });

// //         updateDashboard(allTransactions);
// //     });

// //     setupModal();
// //     setupFilters();
// // });

// // function updateDashboard(data) {
// //     renderTable(data);
// //     updateCharts(data);
// // }

// // function renderTable(data) {
// //     const tbody = document.getElementById('transactionsTableBody');
// //     tbody.innerHTML = '';

// //     if (data.length === 0) {
// //         tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 30px; color:#888;">No transactions found</td></tr>';
// //         document.getElementById('showingText').innerText = 'Showing 0 entries';
// //         return;
// //     }

// //     const displayData = data.slice(0, 15);

// //     displayData.forEach(t => {
// //         const dateStr = t.date ? t.date.toLocaleDateString() : '--';
        
// //         let itemsSummary = '';
// //         if(t.items && t.items.length > 0) {
// //             itemsSummary = t.items.map(i => `${i.name} (x${i.qty})`).join(', ');
// //             if(itemsSummary.length > 25) itemsSummary = itemsSummary.substring(0, 25) + '...';
// //         } else {
// //             itemsSummary = 'No items';
// //         }

// //         const customer = t.customer || 'Walk-in Customer';
// //         let method = t.method || t.paymentMethod || 'Cash';
// //         method = method.charAt(0).toUpperCase() + method.slice(1);

// //         const status = t.status || 'Completed';
        
// //         let statusClass = 'completed';
// //         if(status.toLowerCase() === 'refunded') statusClass = 'refunded';
// //         if(status.toLowerCase() === 'cancelled') statusClass = 'cancelled';
// //         if(status.toLowerCase() === 'partial') statusClass = 'partial'; // Style this in CSS

// //         const row = `
// //             <tr>
// //                 <td style="font-weight:600; color:var(--primary);">#${t.orderId || t.id.substring(0,6)}</td>
// //                 <td>${dateStr}</td>
// //                 <td>${customer}</td>
// //                 <td style="color:#666; font-size:12px;">${itemsSummary}</td>
// //                 <td style="font-weight:700;">₱${parseFloat(t.totalAmount || 0).toLocaleString()}</td>
// //                 <td><span class="method-badge">${method}</span></td>
// //                 <td><span class="status ${statusClass}">${status}</span></td>
// //                 <td>
// //                     <button class="btn-action" onclick="window.viewDetails('${t.id}')"><i class="fas fa-eye"></i></button>
// //                 </td>
// //             </tr>
// //         `;
// //         tbody.innerHTML += row;
// //     });

// //     document.getElementById('showingText').innerText = `Showing ${displayData.length} of ${data.length} entries`;
// // }

// // // --- ACTIONS: SETTLE BALANCE & STATUS ---

// // window.settleBalance = async function(id) {
// //     const input = document.getElementById('settleAmountInput');
// //     const amount = parseFloat(input.value);
    
// //     if(!amount || amount <= 0) {
// //         showToast("Enter a valid amount", "error");
// //         return;
// //     }

// //     const t = allTransactions.find(x => x.id === id);
// //     if (!t) return;

// //     if(amount > t.balance) {
// //         showToast("Amount exceeds balance!", "error");
// //         return;
// //     }

// //     const newPaid = (t.amountPaid || 0) + amount;
// //     const newBalance = t.balance - amount;
// //     const newStatus = newBalance <= 0 ? 'Completed' : 'Partial';

// //     try {
// //         await updateDoc(doc(db, "transactions", id), {
// //             amountPaid: newPaid,
// //             balance: newBalance,
// //             status: newStatus
// //         });
// //         showToast("Payment recorded successfully", "success");
// //         window.closeModal();
// //     } catch(e) {
// //         showToast(e.message, "error");
// //     }
// // };

// // window.updateStatus = async function(id, newStatus) {
// //     try {
// //         await updateDoc(doc(db, "transactions", id), { status: newStatus });
// //         showToast(`Transaction marked as ${newStatus}`, "success");
// //         window.closeModal();
// //     } catch (e) {
// //         showToast(e.message, "error");
// //     }
// // };

// // window.revertStatus = async function(id) {
// //     try {
// //         await updateDoc(doc(db, "transactions", id), { status: 'Completed' });
// //         showToast("Status reverted to Completed", "success");
// //         window.closeModal();
// //     } catch (e) {
// //         showToast(e.message, "error");
// //     }
// // };

// // // --- MODAL DETAILS ---

// // window.viewDetails = function(id) {
// //     const t = allTransactions.find(x => x.id === id);
// //     if(!t) return;

// //     const modal = document.getElementById('detailsModal');
// //     const body = document.getElementById('modalBody');
// //     const footer = document.querySelector('#detailsModal .modal-footer');
    
// //     let itemsHtml = '<ul style="list-style:none; padding:0; margin:10px 0; background:#f9f9f9; padding:10px; border-radius:8px;">';
// //     if(t.items) t.items.forEach(i => {
// //         itemsHtml += `<li style="display:flex; justify-content:space-between; margin-bottom:5px; font-size:13px;">
// //             <span>${i.name} x${i.qty}</span>
// //             <span>₱${(i.price * i.qty).toLocaleString()}</span>
// //         </li>`;
// //     });
// //     itemsHtml += '</ul>';

// //     const status = t.status || 'Completed';
// //     const statusLower = status.toLowerCase();
    
// //     let balanceHtml = '';
// //     // Show Balance/Settle UI if Partial
// //     if (t.balance > 0) {
// //         balanceHtml = `
// //             <div style="background:#fff3e0; padding:15px; border-radius:10px; margin-top:15px; border:1px solid #ffe0b2;">
// //                 <p style="color:#e65100; font-weight:700; margin-bottom:10px; display:flex; justify-content:space-between;">
// //                     <span>Balance Due:</span> <span>₱${t.balance.toLocaleString()}</span>
// //                 </p>
// //                 <div style="display:flex; gap:10px;">
// //                     <input type="number" id="settleAmountInput" placeholder="Amount" style="padding:8px; border:1px solid #ccc; border-radius:5px; flex:1;">
// //                     <button class="btn-primary" onclick="window.settleBalance('${t.id}')">Pay</button>
// //                 </div>
// //             </div>
// //         `;
// //     }

// //     const paidAmount = t.amountPaid || t.totalAmount; // Fallback for old records

// //     body.innerHTML = `
// //         <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
// //             <h2 style="font-size:24px; color:var(--primary);">₱${parseFloat(t.totalAmount).toLocaleString()}</h2>
// //             <span class="status ${statusLower}" style="text-transform:uppercase; font-size:11px; padding:4px 10px; border-radius:12px;">${status}</span>
// //         </div>
// //         <p><strong>Order ID:</strong> <span>${t.orderId || t.id}</span></p>
// //         <p><strong>Date:</strong> <span>${t.date.toLocaleString()}</span></p>
// //         <p><strong>Ref No:</strong> <span>${t.referenceNumber || 'N/A'}</span></p>
// //         <hr style="border:0; border-top:1px dashed #eee; margin:15px 0;">
// //         <p style="font-weight:600; color:#666;">Items:</p>
// //         ${itemsHtml}
// //         <div style="margin-top:10px; font-size:14px;">
// //             <div style="display:flex; justify-content:space-between;"><span>Total:</span> <strong>₱${t.totalAmount.toLocaleString()}</strong></div>
// //             <div style="display:flex; justify-content:space-between; color:#4caf50;"><span>Paid:</span> <span>₱${paidAmount.toLocaleString()}</span></div>
// //         </div>
// //         ${balanceHtml}
// //     `;

// //     // Dynamic Footer Buttons
// //     let footerHtml = `<button class="btn-outline" onclick="window.closeModal()">Close</button>`;
    
// //     if (statusLower === 'completed' || statusLower === 'partial') {
// //         footerHtml += `<button class="btn-warning" onclick="window.updateStatus('${t.id}', 'Refunded')">Refund</button>`;
// //         footerHtml += `<button class="btn-danger" onclick="window.updateStatus('${t.id}', 'Cancelled')">Cancel</button>`;
// //     } else if (statusLower === 'refunded' || statusLower === 'cancelled') {
// //         // UNDO BUTTON
// //         footerHtml += `<button class="btn-info" onclick="window.revertStatus('${t.id}')"><i class="fas fa-undo"></i> Undo ${status}</button>`;
// //     }
    
// //     footerHtml += `<button class="btn-primary" onclick="window.print()"><i class="fas fa-print"></i></button>`;
// //     footer.innerHTML = footerHtml;

// //     modal.style.display = 'flex';
// // };

// // function setupModal() {
// //     const modal = document.getElementById('detailsModal');
// //     window.closeModal = () => modal.style.display = 'none';
// //     window.onclick = (e) => { if (e.target == modal) modal.style.display = 'none'; };
// // }

// // // --- CHARTS & FILTERS (Kept Same) ---
// // function initCharts() {
// //     const ctxVol = document.getElementById('volumeChart').getContext('2d');
// //     const gradient = ctxVol.createLinearGradient(0, 0, 0, 300);
// //     gradient.addColorStop(0, '#ff4e00'); gradient.addColorStop(1, 'rgba(255, 78, 0, 0.4)');

// //     volumeChartInstance = new Chart(ctxVol, {
// //         type: 'bar',
// //         data: { labels: [], datasets: [{ label: 'Transactions', data: [], backgroundColor: gradient, borderRadius: 6, barThickness: 25 }] },
// //         options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { beginAtZero: true, grid: { borderDash: [5,5] } } } }
// //     });

// //     const ctxMethod = document.getElementById('methodChart').getContext('2d');
// //     methodChartInstance = new Chart(ctxMethod, {
// //         type: 'doughnut',
// //         data: { labels: ['Cash', 'GCash', 'Card'], datasets: [{ data: [0, 0, 0], backgroundColor: ['#4caf50', '#2196f3', '#ffc400'], borderWidth: 0 }] },
// //         options: { responsive: true, maintainAspectRatio: false, cutout: '70%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8 } } } }
// //     });
// // }

// // function updateCharts(data) {
// //     const sortedData = data.slice().sort((a,b) => a.date - b.date);
// //     const chartMap = {};
// //     sortedData.forEach(t => {
// //         const d = t.date.toLocaleDateString('en-US', {month: 'short', day: 'numeric'});
// //         chartMap[d] = (chartMap[d] || 0) + 1;
// //     });
// //     const labels = Object.keys(chartMap).slice(-7);
// //     const values = Object.values(chartMap).slice(-7);
    
// //     if(volumeChartInstance) {
// //         volumeChartInstance.data.labels = labels;
// //         volumeChartInstance.data.datasets[0].data = values;
// //         volumeChartInstance.update();
// //     }

// //     let cash = 0, gcash = 0, card = 0;
// //     data.forEach(t => {
// //         const m = (t.method || t.paymentMethod || 'cash').toLowerCase();
// //         if(m.includes('gcash')) gcash++;
// //         else if(m.includes('card')) card++;
// //         else cash++;
// //     });

// //     if(methodChartInstance) {
// //         methodChartInstance.data.datasets[0].data = [cash, gcash, card];
// //         methodChartInstance.update();
// //     }
// // }

// // function setupFilters() {
// //     document.getElementById('applyFilterBtn').addEventListener('click', () => {
// //         const search = document.getElementById('searchInput').value.toLowerCase();
// //         const status = document.getElementById('statusFilter').value.toLowerCase();
// //         const method = document.getElementById('methodFilter').value.toLowerCase();
// //         const dateVal = document.getElementById('dateFilter').value;

// //         const filtered = allTransactions.filter(t => {
// //             const matchSearch = (t.orderId||'').toLowerCase().includes(search) || (t.customer||'').toLowerCase().includes(search);
// //             const matchStatus = status === 'all' || (t.status||'completed').toLowerCase() === status;
// //             const matchMethod = method === 'all' || (t.method||t.paymentMethod||'cash').toLowerCase().includes(method);
// //             let matchDate = true;
// //             if(dateVal) matchDate = t.date.toDateString() === new Date(dateVal).toDateString();
// //             return matchSearch && matchStatus && matchMethod && matchDate;
// //         });
// //         updateDashboard(filtered);
// //         showToast(`Found ${filtered.length} transactions`);
// //     });

// //     document.getElementById('resetFilterBtn').addEventListener('click', () => {
// //         document.getElementById('searchInput').value = '';
// //         document.getElementById('statusFilter').value = 'all';
// //         document.getElementById('methodFilter').value = 'all';
// //         document.getElementById('dateFilter').value = '';
// //         updateDashboard(allTransactions);
// //         showToast("Filters reset");
// //     });
// // }

// // function showToast(message, type = 'success') {
// //     const container = document.getElementById('toast-container');
// //     const toast = document.createElement('div');
// //     toast.className = `toast ${type}`;
// //     const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
// //     toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
// //     container.appendChild(toast);
// //     setTimeout(() => {
// //         toast.style.opacity = '0';
// //         toast.style.transform = 'translateX(100%)';
// //         setTimeout(() => toast.remove(), 300);
// //     }, 3000);
// // }







// import { 
//     db, collection, query, orderBy, onSnapshot, doc, updateDoc 
// } from './firebase.js';

// let allTransactions = [];
// let volumeChartInstance = null;
// let methodChartInstance = null;

// document.addEventListener('DOMContentLoaded', () => {
//     // 1. Dark Mode Init
//     initTheme();

//     const dateEl = document.getElementById('currentDate');
//     if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

//     initCharts();

//     const q = query(collection(db, "transactions"), orderBy("date", "desc"));
    
//     onSnapshot(q, (snapshot) => {
//         allTransactions = [];
//         snapshot.forEach((doc) => {
//             const data = doc.data();
//             if (data.date && data.date.toDate) {
//                 data.date = data.date.toDate();
//             } else if (data.date) {
//                 data.date = new Date(data.date);
//             }
//             allTransactions.push({ id: doc.id, ...data });
//         });

//         updateDashboard(allTransactions);
//     });

//     setupModal();
//     setupFilters();
// });

// // --- THEME INIT ---
// function initTheme() {
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//         document.body.classList.add('dark-mode');
//     }
// }

// function updateDashboard(data) {
//     renderTable(data);
//     updateCharts(data);
// }

// function renderTable(data) {
//     const tbody = document.getElementById('transactionsTableBody');
//     tbody.innerHTML = '';

//     if (data.length === 0) {
//         tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 30px; color:var(--text-grey);">No transactions found</td></tr>';
//         document.getElementById('showingText').innerText = 'Showing 0 entries';
//         return;
//     }

//     const displayData = data.slice(0, 15);

//     displayData.forEach(t => {
//         const dateStr = t.date ? t.date.toLocaleDateString() : '--';
        
//         let itemsSummary = '';
//         if(t.items && t.items.length > 0) {
//             itemsSummary = t.items.map(i => `${i.name} (x${i.qty})`).join(', ');
//             if(itemsSummary.length > 25) itemsSummary = itemsSummary.substring(0, 25) + '...';
//         } else {
//             itemsSummary = 'No items';
//         }

//         const customer = t.customer || 'Walk-in Customer';
//         let method = t.method || t.paymentMethod || 'Cash';
//         method = method.charAt(0).toUpperCase() + method.slice(1);

//         const status = t.status || 'Completed';
        
//         let statusClass = 'completed';
//         if(status.toLowerCase() === 'refunded') statusClass = 'refunded';
//         if(status.toLowerCase() === 'cancelled') statusClass = 'cancelled';
//         if(status.toLowerCase() === 'partial') statusClass = 'partial'; 

//         const row = `
//             <tr>
//                 <td style="font-weight:600; color:var(--primary);">#${t.orderId || t.id.substring(0,6)}</td>
//                 <td>${dateStr}</td>
//                 <td>${customer}</td>
//                 <td style="color:var(--text-grey); font-size:12px;">${itemsSummary}</td>
//                 <td style="font-weight:700;">₱${parseFloat(t.totalAmount || 0).toLocaleString()}</td>
//                 <td><span class="method-badge">${method}</span></td>
//                 <td><span class="status ${statusClass}">${status}</span></td>
//                 <td>
//                     <button class="btn-action" onclick="window.viewDetails('${t.id}')"><i class="fas fa-eye"></i></button>
//                 </td>
//             </tr>
//         `;
//         tbody.innerHTML += row;
//     });

//     document.getElementById('showingText').innerText = `Showing ${displayData.length} of ${data.length} entries`;
// }

// // --- ACTIONS: SETTLE BALANCE & STATUS ---

// window.settleBalance = async function(id) {
//     const input = document.getElementById('settleAmountInput');
//     const amount = parseFloat(input.value);
    
//     if(!amount || amount <= 0) {
//         showToast("Enter a valid amount", "error");
//         return;
//     }

//     const t = allTransactions.find(x => x.id === id);
//     if (!t) return;

//     if(amount > t.balance) {
//         showToast("Amount exceeds balance!", "error");
//         return;
//     }

//     const newPaid = (t.amountPaid || 0) + amount;
//     const newBalance = t.balance - amount;
//     const newStatus = newBalance <= 0 ? 'Completed' : 'Partial';

//     try {
//         await updateDoc(doc(db, "transactions", id), {
//             amountPaid: newPaid,
//             balance: newBalance,
//             status: newStatus
//         });
//         showToast("Payment recorded successfully", "success");
//         window.closeModal();
//     } catch(e) {
//         showToast(e.message, "error");
//     }
// };

// window.updateStatus = async function(id, newStatus) {
//     try {
//         await updateDoc(doc(db, "transactions", id), { status: newStatus });
//         showToast(`Transaction marked as ${newStatus}`, "success");
//         window.closeModal();
//     } catch (e) {
//         showToast(e.message, "error");
//     }
// };

// window.revertStatus = async function(id) {
//     try {
//         await updateDoc(doc(db, "transactions", id), { status: 'Completed' });
//         showToast("Status reverted to Completed", "success");
//         window.closeModal();
//     } catch (e) {
//         showToast(e.message, "error");
//     }
// };

// // --- MODAL DETAILS ---

// window.viewDetails = function(id) {
//     const t = allTransactions.find(x => x.id === id);
//     if(!t) return;

//     const modal = document.getElementById('detailsModal');
//     const body = document.getElementById('modalBody');
//     const footer = document.querySelector('#detailsModal .modal-footer');
    
//     let itemsHtml = '<ul style="list-style:none; padding:0; margin:10px 0; background:var(--bg-body); padding:10px; border-radius:8px;">';
//     if(t.items) t.items.forEach(i => {
//         itemsHtml += `<li style="display:flex; justify-content:space-between; margin-bottom:5px; font-size:13px; color:var(--navy);">
//             <span>${i.name} x${i.qty}</span>
//             <span>₱${(i.price * i.qty).toLocaleString()}</span>
//         </li>`;
//     });
//     itemsHtml += '</ul>';

//     const status = t.status || 'Completed';
//     const statusLower = status.toLowerCase();
    
//     let balanceHtml = '';
//     // Show Balance/Settle UI if Partial
//     if (t.balance > 0) {
//         balanceHtml = `
//             <div style="background:rgba(255, 152, 0, 0.1); padding:15px; border-radius:10px; margin-top:15px; border:1px solid rgba(255, 152, 0, 0.3);">
//                 <p style="color:#e65100; font-weight:700; margin-bottom:10px; display:flex; justify-content:space-between;">
//                     <span>Balance Due:</span> <span>₱${t.balance.toLocaleString()}</span>
//                 </p>
//                 <div style="display:flex; gap:10px;">
//                     <input type="number" id="settleAmountInput" placeholder="Amount" style="padding:8px; border:1px solid var(--border-color); border-radius:5px; flex:1; background:var(--bg-card); color:var(--navy);">
//                     <button class="btn-primary" onclick="window.settleBalance('${t.id}')">Pay</button>
//                 </div>
//             </div>
//         `;
//     }

//     const paidAmount = t.amountPaid || t.totalAmount; 

//     body.innerHTML = `
//         <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
//             <h2 style="font-size:24px; color:var(--primary);">₱${parseFloat(t.totalAmount).toLocaleString()}</h2>
//             <span class="status ${statusLower}" style="text-transform:uppercase; font-size:11px; padding:4px 10px; border-radius:12px;">${status}</span>
//         </div>
//         <p><strong>Order ID:</strong> <span>${t.orderId || t.id}</span></p>
//         <p><strong>Date:</strong> <span>${t.date.toLocaleString()}</span></p>
//         <p><strong>Ref No:</strong> <span>${t.referenceNumber || 'N/A'}</span></p>
//         <hr style="border:0; border-top:1px dashed var(--border-color); margin:15px 0;">
//         <p style="font-weight:600; color:var(--text-grey);">Items:</p>
//         ${itemsHtml}
//         <div style="margin-top:10px; font-size:14px;">
//             <div style="display:flex; justify-content:space-between;"><span>Total:</span> <strong>₱${t.totalAmount.toLocaleString()}</strong></div>
//             <div style="display:flex; justify-content:space-between; color:#4caf50;"><span>Paid:</span> <span>₱${paidAmount.toLocaleString()}</span></div>
//         </div>
//         ${balanceHtml}
//     `;

//     // Dynamic Footer Buttons
//     let footerHtml = `<button class="btn-outline" onclick="window.closeModal()">Close</button>`;
    
//     if (statusLower === 'completed' || statusLower === 'partial') {
//         footerHtml += `<button class="btn-warning" onclick="window.updateStatus('${t.id}', 'Refunded')">Refund</button>`;
//         footerHtml += `<button class="btn-danger" onclick="window.updateStatus('${t.id}', 'Cancelled')">Cancel</button>`;
//     } else if (statusLower === 'refunded' || statusLower === 'cancelled') {
//         footerHtml += `<button class="btn-info" onclick="window.revertStatus('${t.id}')"><i class="fas fa-undo"></i> Undo ${status}</button>`;
//     }
    
//     footerHtml += `<button class="btn-primary" onclick="window.print()"><i class="fas fa-print"></i></button>`;
//     footer.innerHTML = footerHtml;

//     modal.style.display = 'flex';
// };

// function setupModal() {
//     const modal = document.getElementById('detailsModal');
//     window.closeModal = () => modal.style.display = 'none';
//     window.onclick = (e) => { if (e.target == modal) modal.style.display = 'none'; };
// }

// // --- CHARTS & FILTERS (Kept Same) ---
// function initCharts() {
//     const ctxVol = document.getElementById('volumeChart').getContext('2d');
//     const gradient = ctxVol.createLinearGradient(0, 0, 0, 300);
//     gradient.addColorStop(0, '#ff4e00'); gradient.addColorStop(1, 'rgba(255, 78, 0, 0.4)');

//     volumeChartInstance = new Chart(ctxVol, {
//         type: 'bar',
//         data: { labels: [], datasets: [{ label: 'Transactions', data: [], backgroundColor: gradient, borderRadius: 6, barThickness: 25 }] },
//         options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { beginAtZero: true, grid: { borderDash: [5,5] } } } }
//     });

//     const ctxMethod = document.getElementById('methodChart').getContext('2d');
//     methodChartInstance = new Chart(ctxMethod, {
//         type: 'doughnut',
//         data: { labels: ['Cash', 'GCash', 'Card'], datasets: [{ data: [0, 0, 0], backgroundColor: ['#4caf50', '#2196f3', '#ffc400'], borderWidth: 0 }] },
//         options: { responsive: true, maintainAspectRatio: false, cutout: '70%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8 } } } }
//     });
// }

// function updateCharts(data) {
//     const sortedData = data.slice().sort((a,b) => a.date - b.date);
//     const chartMap = {};
//     sortedData.forEach(t => {
//         const d = t.date.toLocaleDateString('en-US', {month: 'short', day: 'numeric'});
//         chartMap[d] = (chartMap[d] || 0) + 1;
//     });
//     const labels = Object.keys(chartMap).slice(-7);
//     const values = Object.values(chartMap).slice(-7);
    
//     if(volumeChartInstance) {
//         volumeChartInstance.data.labels = labels;
//         volumeChartInstance.data.datasets[0].data = values;
//         volumeChartInstance.update();
//     }

//     let cash = 0, gcash = 0, card = 0;
//     data.forEach(t => {
//         const m = (t.method || t.paymentMethod || 'cash').toLowerCase();
//         if(m.includes('gcash')) gcash++;
//         else if(m.includes('card')) card++;
//         else cash++;
//     });

//     if(methodChartInstance) {
//         methodChartInstance.data.datasets[0].data = [cash, gcash, card];
//         methodChartInstance.update();
//     }
// }

// function setupFilters() {
//     document.getElementById('applyFilterBtn').addEventListener('click', () => {
//         const search = document.getElementById('searchInput').value.toLowerCase();
//         const status = document.getElementById('statusFilter').value.toLowerCase();
//         const method = document.getElementById('methodFilter').value.toLowerCase();
//         const dateVal = document.getElementById('dateFilter').value;

//         const filtered = allTransactions.filter(t => {
//             const matchSearch = (t.orderId||'').toLowerCase().includes(search) || (t.customer||'').toLowerCase().includes(search);
//             const matchStatus = status === 'all' || (t.status||'completed').toLowerCase() === status;
//             const matchMethod = method === 'all' || (t.method||t.paymentMethod||'cash').toLowerCase().includes(method);
//             let matchDate = true;
//             if(dateVal) matchDate = t.date.toDateString() === new Date(dateVal).toDateString();
//             return matchSearch && matchStatus && matchMethod && matchDate;
//         });
//         updateDashboard(filtered);
//         showToast(`Found ${filtered.length} transactions`);
//     });

//     document.getElementById('resetFilterBtn').addEventListener('click', () => {
//         document.getElementById('searchInput').value = '';
//         document.getElementById('statusFilter').value = 'all';
//         document.getElementById('methodFilter').value = 'all';
//         document.getElementById('dateFilter').value = '';
//         updateDashboard(allTransactions);
//         showToast("Filters reset");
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







// import { 
//     db, collection, query, orderBy, onSnapshot, doc, updateDoc 
// } from './firebase.js';

// let allTransactions = [];
// let volumeChartInstance = null;
// let methodChartInstance = null;

// document.addEventListener('DOMContentLoaded', () => {
//     // 1. Dark Mode Init
//     initTheme();

//     const dateEl = document.getElementById('currentDate');
//     if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

//     initCharts();

//     const q = query(collection(db, "transactions"), orderBy("date", "desc"));
    
//     onSnapshot(q, (snapshot) => {
//         allTransactions = [];
//         snapshot.forEach((doc) => {
//             const data = doc.data();
//             if (data.date && data.date.toDate) {
//                 data.date = data.date.toDate();
//             } else if (data.date) {
//                 data.date = new Date(data.date);
//             }
//             allTransactions.push({ id: doc.id, ...data });
//         });

//         updateDashboard(allTransactions);
//     });

//     setupModal();
//     setupFilters();
// });

// // --- THEME INIT ---
// function initTheme() {
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//         document.body.classList.add('dark-mode');
//     }
// }

// function updateDashboard(data) {
//     renderTable(data);
//     updateCharts(data);
// }

// function renderTable(data) {
//     const tbody = document.getElementById('transactionsTableBody');
//     tbody.innerHTML = '';

//     if (data.length === 0) {
//         tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 30px; color:var(--text-grey);">No transactions found</td></tr>';
//         document.getElementById('showingText').innerText = 'Showing 0 entries';
//         return;
//     }

//     const displayData = data.slice(0, 15);

//     displayData.forEach(t => {
//         const dateStr = t.date ? t.date.toLocaleDateString() : '--';
        
//         let itemsSummary = '';
//         if(t.items && t.items.length > 0) {
//             itemsSummary = t.items.map(i => `${i.name} (x${i.qty})`).join(', ');
//             if(itemsSummary.length > 25) itemsSummary = itemsSummary.substring(0, 25) + '...';
//         } else {
//             itemsSummary = 'No items';
//         }

//         const customer = t.customer || 'Walk-in Customer';
//         let method = t.method || t.paymentMethod || 'Cash';
//         method = method.charAt(0).toUpperCase() + method.slice(1);

//         const status = t.status || 'Completed';
        
//         let statusClass = 'completed';
//         if(status.toLowerCase() === 'refunded') statusClass = 'refunded';
//         if(status.toLowerCase() === 'cancelled') statusClass = 'cancelled';
//         if(status.toLowerCase() === 'partial') statusClass = 'partial'; 

//         const row = `
//             <tr>
//                 <td style="font-weight:600; color:var(--primary);">#${t.orderId || t.id.substring(0,6)}</td>
//                 <td>${dateStr}</td>
//                 <td>${customer}</td>
//                 <td style="color:var(--text-grey); font-size:12px;">${itemsSummary}</td>
//                 <td style="font-weight:700;">₱${parseFloat(t.totalAmount || 0).toLocaleString()}</td>
//                 <td><span class="method-badge">${method}</span></td>
//                 <td><span class="status ${statusClass}">${status}</span></td>
//                 <td>
//                     <button class="btn-action" onclick="window.viewDetails('${t.id}')"><i class="fas fa-eye"></i></button>
//                 </td>
//             </tr>
//         `;
//         tbody.innerHTML += row;
//     });

//     document.getElementById('showingText').innerText = `Showing ${displayData.length} of ${data.length} entries`;
// }

// // --- ACTIONS: SETTLE BALANCE & STATUS ---

// window.settleBalance = async function(id) {
//     const input = document.getElementById('settleAmountInput');
//     const amount = parseFloat(input.value);
    
//     if(!amount || amount <= 0) {
//         showToast("Enter a valid amount", "error");
//         return;
//     }

//     const t = allTransactions.find(x => x.id === id);
//     if (!t) return;

//     if(amount > t.balance) {
//         showToast("Amount exceeds balance!", "error");
//         return;
//     }

//     const newPaid = (t.amountPaid || 0) + amount;
//     const newBalance = t.balance - amount;
//     const newStatus = newBalance <= 0 ? 'Completed' : 'Partial';

//     try {
//         await updateDoc(doc(db, "transactions", id), {
//             amountPaid: newPaid,
//             balance: newBalance,
//             status: newStatus
//         });
//         showToast("Payment recorded successfully", "success");
//         window.closeModal();
//     } catch(e) {
//         showToast(e.message, "error");
//     }
// };

// window.updateStatus = async function(id, newStatus) {
//     try {
//         await updateDoc(doc(db, "transactions", id), { status: newStatus });
//         showToast(`Transaction marked as ${newStatus}`, "success");
//         window.closeModal();
//     } catch (e) {
//         showToast(e.message, "error");
//     }
// };

// window.revertStatus = async function(id) {
//     try {
//         await updateDoc(doc(db, "transactions", id), { status: 'Completed' });
//         showToast("Status reverted to Completed", "success");
//         window.closeModal();
//     } catch (e) {
//         showToast(e.message, "error");
//     }
// };

// // --- MODAL DETAILS ---

// window.viewDetails = function(id) {
//     const t = allTransactions.find(x => x.id === id);
//     if(!t) return;

//     const modal = document.getElementById('detailsModal');
//     const body = document.getElementById('modalBody');
//     const footer = document.querySelector('#detailsModal .modal-footer');
    
//     let itemsHtml = '<ul style="list-style:none; padding:0; margin:10px 0; background:var(--bg-body); padding:10px; border-radius:8px;">';
//     if(t.items) t.items.forEach(i => {
//         itemsHtml += `<li style="display:flex; justify-content:space-between; margin-bottom:5px; font-size:13px; color:var(--navy);">
//             <span>${i.name} x${i.qty}</span>
//             <span>₱${(i.price * i.qty).toLocaleString()}</span>
//         </li>`;
//     });
//     itemsHtml += '</ul>';

//     const status = t.status || 'Completed';
//     const statusLower = status.toLowerCase();
    
//     let balanceHtml = '';
//     // Show Balance/Settle UI if Partial
//     if (t.balance > 0) {
//         balanceHtml = `
//             <div style="background:rgba(255, 152, 0, 0.1); padding:15px; border-radius:10px; margin-top:15px; border:1px solid rgba(255, 152, 0, 0.3);">
//                 <p style="color:#e65100; font-weight:700; margin-bottom:10px; display:flex; justify-content:space-between;">
//                     <span>Balance Due:</span> <span>₱${t.balance.toLocaleString()}</span>
//                 </p>
//                 <div style="display:flex; gap:10px;">
//                     <input type="number" id="settleAmountInput" placeholder="Amount" style="padding:8px; border:1px solid var(--border-color); border-radius:5px; flex:1; background:var(--bg-card); color:var(--navy);">
//                     <button class="btn-primary" onclick="window.settleBalance('${t.id}')">Pay</button>
//                 </div>
//             </div>
//         `;
//     }

//     const paidAmount = t.amountPaid || t.totalAmount; 

//     body.innerHTML = `
//         <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
//             <h2 style="font-size:24px; color:var(--primary);">₱${parseFloat(t.totalAmount).toLocaleString()}</h2>
//             <span class="status ${statusLower}" style="text-transform:uppercase; font-size:11px; padding:4px 10px; border-radius:12px;">${status}</span>
//         </div>
//         <p><strong>Order ID:</strong> <span>${t.orderId || t.id}</span></p>
//         <p><strong>Date:</strong> <span>${t.date.toLocaleString()}</span></p>
//         <p><strong>Ref No:</strong> <span>${t.referenceNumber || 'N/A'}</span></p>
//         <hr style="border:0; border-top:1px dashed var(--border-color); margin:15px 0;">
//         <p style="font-weight:600; color:var(--text-grey);">Items:</p>
//         ${itemsHtml}
//         <div style="margin-top:10px; font-size:14px;">
//             <div style="display:flex; justify-content:space-between;"><span>Total:</span> <strong>₱${t.totalAmount.toLocaleString()}</strong></div>
//             <div style="display:flex; justify-content:space-between; color:#4caf50;"><span>Paid:</span> <span>₱${paidAmount.toLocaleString()}</span></div>
//         </div>
//         ${balanceHtml}
//     `;

//     // Dynamic Footer Buttons
//     let footerHtml = `<button class="btn-outline" onclick="window.closeModal()">Close</button>`;
    
//     if (statusLower === 'completed' || statusLower === 'partial') {
//         footerHtml += `<button class="btn-warning" onclick="window.updateStatus('${t.id}', 'Refunded')">Refund</button>`;
//         footerHtml += `<button class="btn-danger" onclick="window.updateStatus('${t.id}', 'Cancelled')">Cancel</button>`;
//     } else if (statusLower === 'refunded' || statusLower === 'cancelled') {
//         footerHtml += `<button class="btn-info" onclick="window.revertStatus('${t.id}')"><i class="fas fa-undo"></i> Undo ${status}</button>`;
//     }
    
//     footerHtml += `<button class="btn-primary" onclick="window.print()"><i class="fas fa-print"></i></button>`;
//     footer.innerHTML = footerHtml;

//     modal.style.display = 'flex';
// };

// function setupModal() {
//     const modal = document.getElementById('detailsModal');
//     window.closeModal = () => modal.style.display = 'none';
//     window.onclick = (e) => { if (e.target == modal) modal.style.display = 'none'; };
// }

// // --- CHARTS & FILTERS (Kept Same) ---
// function initCharts() {
//     const ctxVol = document.getElementById('volumeChart').getContext('2d');
//     const gradient = ctxVol.createLinearGradient(0, 0, 0, 300);
//     gradient.addColorStop(0, '#ff4e00'); gradient.addColorStop(1, 'rgba(255, 78, 0, 0.4)');

//     volumeChartInstance = new Chart(ctxVol, {
//         type: 'bar',
//         data: { labels: [], datasets: [{ label: 'Transactions', data: [], backgroundColor: gradient, borderRadius: 6, barThickness: 25 }] },
//         options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { beginAtZero: true, grid: { borderDash: [5,5] } } } }
//     });

//     const ctxMethod = document.getElementById('methodChart').getContext('2d');
//     methodChartInstance = new Chart(ctxMethod, {
//         type: 'doughnut',
//         data: { labels: ['Cash', 'GCash', 'Card'], datasets: [{ data: [0, 0, 0], backgroundColor: ['#4caf50', '#2196f3', '#ffc400'], borderWidth: 0 }] },
//         options: { responsive: true, maintainAspectRatio: false, cutout: '70%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8 } } } }
//     });
// }

// function updateCharts(data) {
//     const sortedData = data.slice().sort((a,b) => a.date - b.date);
//     const chartMap = {};
//     sortedData.forEach(t => {
//         const d = t.date.toLocaleDateString('en-US', {month: 'short', day: 'numeric'});
//         chartMap[d] = (chartMap[d] || 0) + 1;
//     });
//     const labels = Object.keys(chartMap).slice(-7);
//     const values = Object.values(chartMap).slice(-7);
    
//     if(volumeChartInstance) {
//         volumeChartInstance.data.labels = labels;
//         volumeChartInstance.data.datasets[0].data = values;
//         volumeChartInstance.update();
//     }

//     let cash = 0, gcash = 0, card = 0;
//     data.forEach(t => {
//         const m = (t.method || t.paymentMethod || 'cash').toLowerCase();
//         if(m.includes('gcash')) gcash++;
//         else if(m.includes('card')) card++;
//         else cash++;
//     });

//     if(methodChartInstance) {
//         methodChartInstance.data.datasets[0].data = [cash, gcash, card];
//         methodChartInstance.update();
//     }
// }

// function setupFilters() {
//     document.getElementById('applyFilterBtn').addEventListener('click', () => {
//         const search = document.getElementById('searchInput').value.toLowerCase();
//         const status = document.getElementById('statusFilter').value.toLowerCase();
//         const method = document.getElementById('methodFilter').value.toLowerCase();
//         const dateVal = document.getElementById('dateFilter').value;

//         const filtered = allTransactions.filter(t => {
//             const matchSearch = (t.orderId||'').toLowerCase().includes(search) || (t.customer||'').toLowerCase().includes(search);
//             const matchStatus = status === 'all' || (t.status||'completed').toLowerCase() === status;
//             const matchMethod = method === 'all' || (t.method||t.paymentMethod||'cash').toLowerCase().includes(method);
//             let matchDate = true;
//             if(dateVal) matchDate = t.date.toDateString() === new Date(dateVal).toDateString();
//             return matchSearch && matchStatus && matchMethod && matchDate;
//         });
//         updateDashboard(filtered);
//         showToast(`Found ${filtered.length} transactions`);
//     });

//     document.getElementById('resetFilterBtn').addEventListener('click', () => {
//         document.getElementById('searchInput').value = '';
//         document.getElementById('statusFilter').value = 'all';
//         document.getElementById('methodFilter').value = 'all';
//         document.getElementById('dateFilter').value = '';
//         updateDashboard(allTransactions);
//         showToast("Filters reset");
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




import { 
    db, collection, query, orderBy, onSnapshot, doc, updateDoc 
} from './firebase.js';

let allTransactions = [];
let volumeChartInstance = null;
let methodChartInstance = null;

document.addEventListener('DOMContentLoaded', () => {
    // 1. Dark Mode Init
    initTheme();

    const dateEl = document.getElementById('currentDate');
    if(dateEl) dateEl.innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    initCharts();

    // 2. Real-time Listener
    const q = query(collection(db, "transactions"), orderBy("date", "desc"));
    
    onSnapshot(q, (snapshot) => {
        allTransactions = [];
        snapshot.forEach((doc) => {
            const data = doc.data();
            // Handle Firestore Timestamp vs Date string
            if (data.date && data.date.toDate) {
                data.date = data.date.toDate();
            } else if (data.date) {
                data.date = new Date(data.date);
            }
            allTransactions.push({ id: doc.id, ...data });
        });

        updateDashboard(allTransactions);
    });

    setupModal();
    setupFilters();
});

// --- THEME INIT ---
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

function updateDashboard(data) {
    renderTable(data);
    updateCharts(data);
}

function renderTable(data) {
    const tbody = document.getElementById('transactionsTableBody');
    tbody.innerHTML = '';

    if (data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 30px; color:var(--text-grey);">No transactions found</td></tr>';
        document.getElementById('showingText').innerText = 'Showing 0 entries';
        return;
    }

    const displayData = data.slice(0, 15);

    displayData.forEach(t => {
        const dateStr = t.date ? t.date.toLocaleDateString() : '--';
        
        let itemsSummary = '';
        if(t.items && t.items.length > 0) {
            itemsSummary = t.items.map(i => `${i.name} (x${i.qty})`).join(', ');
            if(itemsSummary.length > 25) itemsSummary = itemsSummary.substring(0, 25) + '...';
        } else {
            itemsSummary = 'No items';
        }

        // Display Name AND Phone
        const name = t.customerName || 'Walk-in Customer';
        const phone = t.customerPhone || '';
        const customerHtml = `
            <div style="line-height:1.2;">
                <span style="font-weight:600; color:var(--navy);">${name}</span>
                ${phone ? `<br><small style="color:var(--text-grey); font-size:11px;">${phone}</small>` : ''}
            </div>
        `;

        // Handle different field names for method
        let method = t.paymentMethod || t.method || 'Cash';
        method = method.charAt(0).toUpperCase() + method.slice(1);

        const status = t.status || 'Completed';
        
        let statusClass = 'completed';
        if(status.toLowerCase() === 'refunded') statusClass = 'refunded';
        if(status.toLowerCase() === 'cancelled') statusClass = 'cancelled';
        if(status.toLowerCase() === 'partial') statusClass = 'partial'; 

        const row = `
            <tr>
                <td style="font-weight:600; color:var(--primary);">#${t.orderId || t.id.substring(0,6)}</td>
                <td>${dateStr}</td>
                <td>${customerHtml}</td>
                <td style="color:var(--text-grey); font-size:12px;">${itemsSummary}</td>
                <td style="font-weight:700;">₱${parseFloat(t.totalAmount || 0).toLocaleString()}</td>
                <td><span class="method-badge">${method}</span></td>
                <td><span class="status ${statusClass}">${status}</span></td>
                <td>
                    <button class="btn-action" onclick="window.viewDetails('${t.id}')"><i class="fas fa-eye"></i></button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });

    document.getElementById('showingText').innerText = `Showing ${displayData.length} of ${data.length} entries`;
}

// --- ACTIONS ---

window.settleBalance = async function(id) {
    const input = document.getElementById('settleAmountInput');
    const amount = parseFloat(input.value);
    
    if(!amount || amount <= 0) {
        showToast("Enter a valid amount", "error");
        return;
    }

    const t = allTransactions.find(x => x.id === id);
    if (!t) return;

    if(amount > t.balance) {
        showToast("Amount exceeds balance!", "error");
        return;
    }

    const newPaid = (t.amountPaid || 0) + amount;
    const newBalance = t.balance - amount;
    const newStatus = newBalance <= 0 ? 'Completed' : 'Partial';

    try {
        await updateDoc(doc(db, "transactions", id), {
            amountPaid: newPaid,
            balance: newBalance,
            status: newStatus
        });
        showToast("Payment recorded successfully", "success");
        window.closeModal();
    } catch(e) {
        showToast(e.message, "error");
    }
};

window.updateStatus = async function(id, newStatus) {
    try {
        await updateDoc(doc(db, "transactions", id), { status: newStatus });
        showToast(`Transaction marked as ${newStatus}`, "success");
        window.closeModal();
    } catch (e) {
        showToast(e.message, "error");
    }
};

window.revertStatus = async function(id) {
    try {
        await updateDoc(doc(db, "transactions", id), { status: 'Completed' });
        showToast("Status reverted to Completed", "success");
        window.closeModal();
    } catch (e) {
        showToast(e.message, "error");
    }
};

// --- MODAL DETAILS ---

window.viewDetails = function(id) {
    const t = allTransactions.find(x => x.id === id);
    if(!t) return;

    const modal = document.getElementById('detailsModal');
    const body = document.getElementById('modalBody');
    const footer = document.querySelector('#detailsModal .modal-footer');
    
    let itemsHtml = '<ul style="list-style:none; padding:0; margin:10px 0; background:var(--bg-body); padding:10px; border-radius:8px;">';
    if(t.items) t.items.forEach(i => {
        itemsHtml += `<li style="display:flex; justify-content:space-between; margin-bottom:5px; font-size:13px; color:var(--navy);">
            <span>${i.name} x${i.qty}</span>
            <span>₱${(i.price * i.qty).toLocaleString()}</span>
        </li>`;
    });
    itemsHtml += '</ul>';

    const status = t.status || 'Completed';
    const statusLower = status.toLowerCase();
    
    let balanceHtml = '';
    if (t.balance > 0) {
        balanceHtml = `
            <div style="background:rgba(255, 152, 0, 0.1); padding:15px; border-radius:10px; margin-top:15px; border:1px solid rgba(255, 152, 0, 0.3);">
                <p style="color:#e65100; font-weight:700; margin-bottom:10px; display:flex; justify-content:space-between;">
                    <span>Balance Due:</span> <span>₱${t.balance.toLocaleString()}</span>
                </p>
                <div style="display:flex; gap:10px;">
                    <input type="number" id="settleAmountInput" placeholder="Amount" style="padding:8px; border:1px solid var(--border-color); border-radius:5px; flex:1; background:var(--bg-card); color:var(--navy);">
                    <button class="btn-primary" onclick="window.settleBalance('${t.id}')">Pay</button>
                </div>
            </div>
        `;
    }

    const paidAmount = t.amountPaid || t.totalAmount; 

    body.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
            <h2 style="font-size:24px; color:var(--primary);">₱${parseFloat(t.totalAmount).toLocaleString()}</h2>
            <span class="status ${statusLower}" style="text-transform:uppercase; font-size:11px; padding:4px 10px; border-radius:12px;">${status}</span>
        </div>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 13px; margin-bottom:15px;">
            <div>
                <p style="color:var(--text-grey);">Order ID</p>
                <p><strong>${t.orderId || t.id}</strong></p>
            </div>
            <div>
                <p style="color:var(--text-grey);">Date</p>
                <p><strong>${t.date.toLocaleString()}</strong></p>
            </div>
            <div>
                <p style="color:var(--text-grey);">Customer</p>
                <p><strong>${t.customerName || 'Walk-in'}</strong></p>
            </div>
            <div>
                <p style="color:var(--text-grey);">Contact</p>
                <p><strong>${t.customerPhone || 'N/A'}</strong></p>
            </div>
            <div>
                <p style="color:var(--text-grey);">Payment Method</p>
                <p><strong>${t.paymentMethod || t.method || 'Cash'}</strong></p>
            </div>
            <div>
                <p style="color:var(--text-grey);">Ref No.</p>
                <p><strong>${t.referenceNumber || 'N/A'}</strong></p>
            </div>
        </div>
        <hr style="border:0; border-top:1px dashed var(--border-color); margin:10px 0;">
        <p style="font-weight:600; color:var(--text-grey);">Items Purchased:</p>
        ${itemsHtml}
        ${balanceHtml}
    `;

    // Dynamic Footer Buttons
    let footerHtml = `<button class="btn-outline" onclick="window.closeModal()">Close</button>`;
    
    if (statusLower === 'completed' || statusLower === 'partial') {
        footerHtml += `<button class="btn-warning" onclick="window.updateStatus('${t.id}', 'Refunded')">Refund</button>`;
        footerHtml += `<button class="btn-danger" onclick="window.updateStatus('${t.id}', 'Cancelled')">Cancel</button>`;
    } else if (statusLower === 'refunded' || statusLower === 'cancelled') {
        footerHtml += `<button class="btn-info" onclick="window.revertStatus('${t.id}')"><i class="fas fa-undo"></i> Undo ${status}</button>`;
    }
    
    footerHtml += `<button class="btn-primary" onclick="window.print()"><i class="fas fa-print"></i></button>`;
    footer.innerHTML = footerHtml;

    modal.style.display = 'flex';
};

function setupModal() {
    const modal = document.getElementById('detailsModal');
    window.closeModal = () => modal.style.display = 'none';
    window.onclick = (e) => { if (e.target == modal) modal.style.display = 'none'; };
}

// --- CHARTS & FILTERS ---
function initCharts() {
    const ctxVol = document.getElementById('volumeChart').getContext('2d');
    const gradient = ctxVol.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, '#ff4e00'); gradient.addColorStop(1, 'rgba(255, 78, 0, 0.4)');

    volumeChartInstance = new Chart(ctxVol, {
        type: 'bar',
        data: { labels: [], datasets: [{ label: 'Transactions', data: [], backgroundColor: gradient, borderRadius: 6, barThickness: 25 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { beginAtZero: true, grid: { borderDash: [5,5] } } } }
    });

    // UPDATED: Chart Labels to match your logic
    const ctxMethod = document.getElementById('methodChart').getContext('2d');
    methodChartInstance = new Chart(ctxMethod, {
        type: 'doughnut',
        data: { labels: ['Cash', 'GCash', 'Card'], datasets: [{ data: [0, 0, 0], backgroundColor: ['#4caf50', '#2196f3', '#ff9800'], borderWidth: 0 }] },
        options: { responsive: true, maintainAspectRatio: false, cutout: '70%', plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8 } } } }
    });
}

function updateCharts(data) {
    // 1. Volume Chart
    const sortedData = data.slice().sort((a,b) => a.date - b.date);
    const chartMap = {};
    sortedData.forEach(t => {
        const d = t.date.toLocaleDateString('en-US', {month: 'short', day: 'numeric'});
        chartMap[d] = (chartMap[d] || 0) + 1;
    });
    const labels = Object.keys(chartMap).slice(-7);
    const values = Object.values(chartMap).slice(-7);
    
    if(volumeChartInstance) {
        volumeChartInstance.data.labels = labels;
        volumeChartInstance.data.datasets[0].data = values;
        volumeChartInstance.update();
    }

    // 2. Method Chart (FIXED LOGIC)
    let cash = 0, gcash = 0, card = 0;
    data.forEach(t => {
        // Fallback to 'cash' if undefined, then convert to lowercase for comparison
        const m = (t.paymentMethod || t.method || 'cash').toLowerCase();
        
        if(m.includes('gcash')) {
            gcash++;
        } else if(m.includes('card') || m.includes('debit') || m.includes('credit')) {
            card++;
        } else {
            // Default to cash if it's not GCash or Card
            cash++;
        }
    });

    if(methodChartInstance) {
        methodChartInstance.data.datasets[0].data = [cash, gcash, card];
        methodChartInstance.update();
    }
}

function setupFilters() {
    document.getElementById('applyFilterBtn').addEventListener('click', () => {
        const search = document.getElementById('searchInput').value.toLowerCase();
        const status = document.getElementById('statusFilter').value.toLowerCase();
        const method = document.getElementById('methodFilter').value.toLowerCase();
        const dateVal = document.getElementById('dateFilter').value;

        const filtered = allTransactions.filter(t => {
            const matchSearch = (t.orderId||'').toLowerCase().includes(search) || (t.customerName||'').toLowerCase().includes(search);
            const matchStatus = status === 'all' || (t.status||'completed').toLowerCase() === status;
            
            // Fixed filter matching logic
            const tMethod = (t.paymentMethod || t.method || 'cash').toLowerCase();
            const matchMethod = method === 'all' || tMethod.includes(method);
            
            let matchDate = true;
            if(dateVal) matchDate = t.date.toDateString() === new Date(dateVal).toDateString();
            
            return matchSearch && matchStatus && matchMethod && matchDate;
        });
        updateDashboard(filtered);
        showToast(`Found ${filtered.length} transactions`);
    });

    document.getElementById('resetFilterBtn').addEventListener('click', () => {
        document.getElementById('searchInput').value = '';
        document.getElementById('statusFilter').value = 'all';
        document.getElementById('methodFilter').value = 'all';
        document.getElementById('dateFilter').value = '';
        updateDashboard(allTransactions);
        showToast("Filters reset");
    });
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}