// ===== WhimsyWord Auth =====
// Standalone auth using localStorage (no backend required)

const WHIMSY_USERS_KEY = 'whimsy_users';
const WHIMSY_SESSION_KEY = 'whimsy_session';

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem(WHIMSY_USERS_KEY)) || {};
    } catch {
        return {};
    }
}

function saveUsers(users) {
    localStorage.setItem(WHIMSY_USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
    const session = JSON.parse(localStorage.getItem(WHIMSY_SESSION_KEY));
    if (!session) return null;
    const users = getUsers();
    return users[session.email] || null;
}

function setSession(user) {
    localStorage.setItem(WHIMSY_SESSION_KEY, JSON.stringify({ email: user.email }));
}

function clearSession() {
    localStorage.removeItem(WHIMSY_SESSION_KEY);
}

function showToast(msg) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2500);
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId + '-page').classList.add('active');
    if (pageId === 'dashboard') initDashboard();
}

function showLogin() {
    document.getElementById('login-page').classList.add('active');
    document.getElementById('register-page').classList.remove('active');
    document.getElementById('landing-page').classList.remove('active');
}

function showRegister() {
    document.getElementById('register-page').classList.add('active');
    document.getElementById('login-page').classList.remove('active');
    document.getElementById('landing-page').classList.remove('active');
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;
    const users = getUsers();
    const user = users[email];

    if (!user || user.password !== password) {
        showToast('Invalid email or password');
        return;
    }

    setSession(user);
    showToast('Welcome back, ' + user.name + '!');
    setTimeout(() => showPage('dashboard'), 500);
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const password = document.getElementById('reg-password').value;

    if (password.length < 6) {
        showToast('Password must be at least 6 characters');
        return;
    }

    const users = getUsers();
    if (users[email]) {
        showToast('An account with this email already exists');
        return;
    }

    users[email] = { name, email, password };
    saveUsers(users);
    setSession({ email });
    showToast('Account created! Welcome, ' + name + '!');
    setTimeout(() => showPage('dashboard'), 500);
}

function handleLogout() {
    clearSession();
    showToast('Logged out successfully');
    setTimeout(() => showPage('landing'), 500);
}
