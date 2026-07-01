// === MAIN JS ===

// Check login status
function isLoggedIn() {
    return localStorage.getItem('gacor66_user') !== null;
}

function getUser() {
    return JSON.parse(localStorage.getItem('gacor66_user') || 'null');
}

function setUser(user) {
    localStorage.setItem('gacor66_user', JSON.stringify(user));
}

function logout() {
    localStorage.removeItem('gacor66_user');
    window.location.href = 'index.html';
}

// Update navbar based on login state
function updateNavbar() {
    const navActions = document.getElementById('navActions');
    const navLogged = document.getElementById('navLogged');
    
    if (isLoggedIn()) {
        if (navActions) navActions.style.display = 'none';
        if (navLogged) {
            navLogged.style.display = 'flex';
            const user = getUser();
            const balanceEl = document.getElementById('balanceAmount');
            if (balanceEl && user) {
                balanceEl.textContent = 'Rp ' + (user.balance || 0).toLocaleString();
            }
        }
    } else {
        if (navActions) navActions.style.display = 'flex';
        if (navLogged) navLogged.style.display = 'none';
    }
}

// Mobile menu toggle
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('open');
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    if (backToTop) {
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Pool amount animation
function animatePool() {
    const poolEl = document.getElementById('poolAmount');
    if (!poolEl) return;
    
    let amount = 363597.86;
    setInterval(() => {
        amount += Math.random() * 10;
        poolEl.textContent = amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }, 3000);
}

// Counter animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString() + '+';
            }
        };
        
        updateCounter();
    });
}

// Create particles
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        container.appendChild(particle);
    }
}

// FAQ accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.help-faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.help-faq-question');
        question.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });
}

// Auth forms
function initAuth() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('loginUsername').value;
            const password = document.getElementById('loginPassword').value;
            
            // Demo login
            const users = JSON.parse(localStorage.getItem('gacor66_users') || '[]');
            const user = users.find(u => u.username === username && u.password === password);
            
            if (user) {
                setUser(user);
                window.location.href = 'dashboard.html';
            } else {
                alert('Username atau password salah!');
            }
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('regUsername').value;
            const email = document.getElementById('regEmail').value;
            const password = document.getElementById('regPassword').value;
            const confirm = document.getElementById('regConfirm').value;
            
            if (password !== confirm) {
                alert('Password tidak cocok!');
                return;
            }
            
            const users = JSON.parse(localStorage.getItem('gacor66_users') || '[]');
            
            if (users.find(u => u.username === username)) {
                alert('Username sudah digunakan!');
                return;
            }
            
            const newUser = {
                username,
                email,
                password,
                balance: 50000, // Bonus new member
                joinDate: new Date().toISOString()
            };
            
            users.push(newUser);
            localStorage.setItem('gacor66_users', JSON.stringify(users));
            setUser(newUser);
            
            alert('Registrasi berhasil! Bonus Rp 50.000 telah ditambahkan!');
            window.location.href = 'dashboard.html';
        });
    }
}

// Dashboard data
function initDashboard() {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
        return;
    }
    
    const user = getUser();
    if (user) {
        document.getElementById('dashBalance').textContent = 'Rp ' + (user.balance || 0).toLocaleString();
        document.getElementById('dashUsername').textContent = user.username;
        document.getElementById('dashEmail').textContent = user.email;
        document.getElementById('dashJoinDate').textContent = new Date(user.joinDate).toLocaleDateString('id-ID');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateNavbar();
    animatePool();
    createParticles();
    initFAQ();
    initAuth();
    initDashboard();
    
    // Animate counters when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }
});
