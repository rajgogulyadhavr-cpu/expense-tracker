const API_BASE = 'http://localhost:5000/api';

let token = localStorage.getItem('token');
let chart;

// Page switching
document.getElementById('show-register').addEventListener('click', () => {
  document.getElementById('login-page').classList.remove('active');
  document.getElementById('register-page').classList.add('active');
});

document.getElementById('show-login').addEventListener('click', () => {
  document.getElementById('register-page').classList.remove('active');
  document.getElementById('login-page').classList.add('active');
});

document.getElementById('nav-login').addEventListener('click', () => showPage('login-page'));
document.getElementById('nav-expense-tracker').addEventListener('click', () => showPage('expense-tracker-page'));
document.getElementById('nav-history').addEventListener('click', () => showPage('history-page'));
document.getElementById('nav-pie-chart').addEventListener('click', () => showPage('pie-chart-page'));

// Login
document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  if (res.ok) {
    token = data.token;
    localStorage.setItem('token', token);
    showDashboard();
  } else {
    alert(data.error);
  }
});

// Register
document.getElementById('register-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('register-username').value;
  const email = document.getElementById('register-email').value;
  const password = document.getElementById('register-password').value;

  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password })
  });

  const data = await res.json();
  if (res.ok) {
    alert('Registration successful! Please login.');
    document.getElementById('register-page').classList.remove('active');
    document.getElementById('login-page').classList.add('active');
  } else {
    alert(data.error);
  }
});

// Logout
document.getElementById('logout-btn').addEventListener('click', () => {
  token = null;
  localStorage.removeItem('token');
  showLogin();
});

// Add Expense
document.getElementById('add-expense-btn').addEventListener('click', async () => {
  const amount = document.getElementById('amount').value;
  const category = document.getElementById('category').value;
  const date = document.getElementById('date').value;
  const description = document.getElementById('description').value;

  const res = await fetch(`${API_BASE}/expenses`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ amount, category, date, description })
  });

  if (res.ok) {
    loadExpenses();
    document.getElementById('amount').value = '';
    document.getElementById('category').value = '';
    document.getElementById('date').value = '';
    document.getElementById('description').value = '';
  } else {
    alert('Error adding expense');
  }
});

// Load Expenses
async function loadExpenses() {
  const res = await fetch(`${API_BASE}/expenses`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });

  const expenses = await res.json();
  const expensesList = document.getElementById('expenses');
  expensesList.innerHTML = '';

  expenses.forEach(expense => {
    const li = document.createElement('li');
    li.textContent = `${expense.category}: $${expense.amount} on ${new Date(expense.date).toLocaleDateString()}`;
    expensesList.appendChild(li);
  });

  renderChart(expenses);
}

// Render Chart
function renderChart(expenses) {
  const ctx = document.getElementById('expense-chart').getContext('2d');
  const categories = {};
  expenses.forEach(expense => {
    categories[expense.category] = (categories[expense.category] || 0) + expense.amount;
  });

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: Object.keys(categories),
      datasets: [{
        data: Object.values(categories),
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF']
      }]
    }
  });
}

// Show Page
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  if (pageId !== 'login-page' && pageId !== 'register-page') {
    document.getElementById('header').style.display = 'block';
  } else {
    document.getElementById('header').style.display = 'none';
  }
}

// Show Dashboard
function showDashboard() {
  showPage('expense-tracker-page');
  loadExpenses();
}

// Show Login
function showLogin() {
  showPage('login-page');
}

// Set default date to today
document.getElementById('date').valueAsDate = new Date();

// Trigger welcome animation on page load
document.addEventListener('DOMContentLoaded', () => {
  // Set random directions for particles
  const particles = document.querySelectorAll('.particle');
  particles.forEach((particle, index) => {
    const angle = (index * 36) * (Math.PI / 180); // 36 degrees apart
    const distance = Math.random() * 200 + 100; // Random distance
    particle.style.setProperty('--x', Math.cos(angle) * distance / 100);
    particle.style.setProperty('--y', Math.sin(angle) * distance / 100);
  });
});

// Check if logged in
if (token) {
  showDashboard();
} else {
  showLogin();
}
