// ================= TAB SWITCHING FOR SIGN IN =================
function switchSignInTab(type) {
    const emailForm = document.getElementById('signInEmailForm');
    const phoneForm = document.getElementById('signInPhoneForm');
    const tabs = document.querySelectorAll('#signInContainer .tab-btn');
    
    clearMessages();
    
    if (type === 'email') {
        emailForm.classList.remove('hidden');
        phoneForm.classList.add('hidden');
        tabs[0].classList.add('active');
        tabs[1].classList.remove('active');
    } else {
        emailForm.classList.add('hidden');
        phoneForm.classList.remove('hidden');
        tabs[0].classList.remove('active');
        tabs[1].classList.add('active');
    }
}

// ================= TAB SWITCHING FOR SIGN UP =================
function switchSignUpTab(type) {
    const emailForm = document.getElementById('signUpEmailForm');
    const phoneForm = document.getElementById('signUpPhoneForm');
    const tabs = document.querySelectorAll('#signUpContainer .tab-btn');
    
    clearMessages();
    
    if (type === 'email') {
        emailForm.classList.remove('hidden');
        phoneForm.classList.add('hidden');
        tabs[0].classList.add('active');
        tabs[1].classList.remove('active');
    } else {
        emailForm.classList.add('hidden');
        phoneForm.classList.remove('hidden');
        tabs[0].classList.remove('active');
        tabs[1].classList.add('active');
    }
}

// ================= TOGGLE BETWEEN SIGN IN AND SIGN UP =================
function showSignUp() {
    document.getElementById('signInContainer').classList.add('hidden');
    document.getElementById('signUpContainer').classList.remove('hidden');
    clearMessages();
    // Reset to email tab
    switchSignUpTab('email');
}

function showSignIn() {
    document.getElementById('signUpContainer').classList.add('hidden');
    document.getElementById('signInContainer').classList.remove('hidden');
    clearMessages();
    // Reset to email tab
    switchSignInTab('email');
}

// ================= TOGGLE PASSWORD VISIBILITY =================
function togglePassword(inputId, icon) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// ================= CLEAR ALL MESSAGES =================
function clearMessages() {
    document.querySelectorAll('.error-message, .success-message').forEach(el => {
        el.classList.remove('show');
        el.textContent = '';
    });
}

// ================= SHOW ERROR MESSAGE =================
function showError(containerId, message) {
    const errorEl = document.getElementById(containerId);
    errorEl.textContent = message;
    errorEl.classList.add('show');
}

// ================= SHOW SUCCESS MESSAGE =================
function showSuccess(containerId, message) {
    const successEl = document.getElementById(containerId);
    successEl.textContent = message;
    successEl.classList.add('show');
}

// ================= VALIDATE PHONE NUMBER =================
function validatePhone(phone) {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone);
}

// ================= VALIDATE EMAIL =================
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ================= SIGN IN EMAIL FORM HANDLER =================
document.getElementById('signInEmailForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    clearMessages();

    const btn = this.querySelector('.btn-primary');
    const email = this.querySelector('input[type="email"]').value;
    const password = this.querySelector('#signInPassword').value;

    if (!validateEmail(email)) {
        showError('signInError', 'Please enter a valid email address.');
        return;
    }

    btn.classList.add('btn-loading');
    btn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            window.location.href = 'analytics.html'; // Change to your dashboard page
        } else {
            showError('signInError', 'Invalid email or password. Please try again.');
        }

        btn.classList.remove('btn-loading');
        btn.disabled = false;
    }, 1500);
});

// ================= SIGN IN PHONE FORM HANDLER =================
document.getElementById('signInPhoneForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    clearMessages();

    const btn = this.querySelector('.btn-primary');
    const phone = this.querySelector('input[type="tel"]').value;
    const password = this.querySelector('#signInPasswordPhone').value;

    if (!validatePhone(phone)) {
        showError('signInError', 'Please enter a valid 10-digit phone number.');
        return;
    }

    btn.classList.add('btn-loading');
    btn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.phone === phone && u.password === password);

        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            window.location.href = 'analytics.html'; // Change to your dashboard page
        } else {
            showError('signInError', 'Invalid phone number or password. Please try again.');
        }

        btn.classList.remove('btn-loading');
        btn.disabled = false;
    }, 1500);
});

// ================= SIGN UP EMAIL FORM HANDLER =================
document.getElementById('signUpEmailForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    clearMessages();

    const btn = this.querySelector('.btn-primary');
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const password = this.querySelector('#signUpPassword').value;
    const confirmPassword = this.querySelector('#confirmPassword').value;

    // Validation
    if (!validateEmail(email)) {
        showError('signUpError', 'Please enter a valid email address.');
        return;
    }

    if (password !== confirmPassword) {
        showError('signUpError', 'Passwords do not match!');
        return;
    }

    if (password.length < 6) {
        showError('signUpError', 'Password must be at least 6 characters long.');
        return;
    }

    btn.classList.add('btn-loading');
    btn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const existingUser = users.find(u => u.email === email);

        if (existingUser) {
            showError('signUpError', 'Email already registered. Please sign in.');
            btn.classList.remove('btn-loading');
            btn.disabled = false;
            return;
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            name: name,
            email: email,
            password: password,
            type: 'email',
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        showSuccess('signUpSuccess', 'Account created successfully! Redirecting to sign in...');
        
        // Reset form
        this.reset();

        // Redirect to sign in after 2 seconds
        setTimeout(() => {
            showSignIn();
        }, 2000);

        btn.classList.remove('btn-loading');
        btn.disabled = false;
    }, 1500);
});

// ================= SIGN UP PHONE FORM HANDLER =================
document.getElementById('signUpPhoneForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    clearMessages();

    const btn = this.querySelector('.btn-primary');
    const name = this.querySelector('input[type="text"]').value;
    const phone = this.querySelector('input[type="tel"]').value;
    const password = this.querySelector('#signUpPasswordPhone').value;
    const confirmPassword = this.querySelector('#confirmPasswordPhone').value;

    // Validation
    if (!validatePhone(phone)) {
        showError('signUpError', 'Please enter a valid 10-digit phone number.');
        return;
    }

    if (password !== confirmPassword) {
        showError('signUpError', 'Passwords do not match!');
        return;
    }

    if (password.length < 6) {
        showError('signUpError', 'Password must be at least 6 characters long.');
        return;
    }

    btn.classList.add('btn-loading');
    btn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const existingUser = users.find(u => u.phone === phone);

        if (existingUser) {
            showError('signUpError', 'Phone number already registered. Please sign in.');
            btn.classList.remove('btn-loading');
            btn.disabled = false;
            return;
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            name: name,
            phone: phone,
            password: password,
            type: 'phone',
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        showSuccess('signUpSuccess', 'Account created successfully! Redirecting to sign in...');
        
        // Reset form
        this.reset();

        // Redirect to sign in after 2 seconds
        setTimeout(() => {
            showSignIn();
        }, 2000);

        btn.classList.remove('btn-loading');
        btn.disabled = false;
    }, 1500);
});

// ================= CHECK IF USER IS ALREADY LOGGED IN =================
window.addEventListener('DOMContentLoaded', () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        // Uncomment to auto-redirect logged in users
         window.location.href = 'analytics.html';
    }
});