// Authentication Module
const auth = {
    currentUser: JSON.parse(localStorage.getItem('currentUser')) || null,
    token: localStorage.getItem('token') || null,
    API_URL: 'http://localhost:3000/api',

    async init() {
    console.log('Auth initializing...');

    if (this.token && this.currentUser) {
        const isValid = await this.verifyToken();
        if (isValid) {
            this.showMainApp();
            this.updateUserInfo();
        } else {
            this.logout();
        }
    } else {
        this.showAuth();
    }

    // Always hide loading screen
    const loader = document.getElementById('loadingScreen');
    if (loader) loader.classList.add('hidden');
    
    // Listen for language changes to update auth page content
    window.addEventListener('languageChanged', () => {
        if (document.getElementById('authPage').style.display !== 'none') {
            if (window.i18n) {
                window.i18n.updateAuthPage();
                window.i18n.updateModals();
            }
        }
    });
},
    

    async verifyToken() {
        try {
            const response = await fetch(`${this.API_URL}/auth/verify`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${this.token}`
                }
            });
            if (!response.ok) return false;
            const data = await response.json();
            return data.valid || false;
        } catch (error) {
            console.error('Token verification failed:', error);
            return false;
        }
    },

    showAuth() {
        const authPage = document.getElementById('authPage');
        const mainApp = document.getElementById('mainApp');
        const loader = document.getElementById('loadingScreen');

        if (authPage) authPage.style.display = 'flex';
        if (mainApp) mainApp.classList.remove('active');
        if (loader) loader.classList.add('hidden');
    },

    showMainApp() {
        const authPage = document.getElementById('authPage');
        const mainApp = document.getElementById('mainApp');
        const loader = document.getElementById('loadingScreen');

        if (authPage) authPage.style.display = 'none';
        if (mainApp) mainApp.classList.add('active');
        if (loader) loader.classList.add('hidden');
    },

    updateUserInfo() {
        if (this.currentUser) {
            const name = this.currentUser.name || 'User';
            const avatar = document.getElementById('userAvatar');
            const userName = document.getElementById('userName');
            if (avatar) avatar.textContent = name.charAt(0).toUpperCase();
            if (userName) userName.textContent = name;
        }
    },

    async login(email, password) {
        try {
            const loader = document.getElementById('loadingScreen');
            if (loader) loader.classList.remove('hidden');

            const response = await fetch(`${this.API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (data.success) {
                this.token = data.token;
                this.currentUser = data.user;
                localStorage.setItem('token', data.token);
                localStorage.setItem('currentUser', JSON.stringify(data.user));
                this.showMainApp();
                this.updateUserInfo();
                showSuccess('loginSuccess', 'Login successful! Welcome back.');
                return true;
            } else {
                showError('loginError', data.message || 'Invalid credentials');
                return false;
            }
        } catch (error) {
            console.error('Login error:', error);
            showError('loginError', 'Cannot connect to server. Make sure backend is running on port 3000.');
            return false;
        } finally {
            const loader = document.getElementById('loadingScreen');
            if (loader) loader.classList.add('hidden');
        }
    },

    async signup(name, email, phone, password, confirmPassword) {
        // Validate passwords match
        if (password !== confirmPassword) {
            showError('signupError', 'Passwords do not match');
            return false;
        }
        if (password.length < 6) {
            showError('signupError', 'Password must be at least 6 characters');
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError('signupError', 'Please enter a valid email address');
            return false;
        }
        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(phone)) {
            showError('signupError', 'Please enter a valid 10-digit phone number');
            return false;
        }

        try {
            const loader = document.getElementById('loadingScreen');
            if (loader) loader.classList.remove('hidden');

            // Default security question/answer
            const securityQuestion = 'pet';
            const securityAnswer = 'demo';

            const response = await fetch(`${this.API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    email,
                    phone,
                    password,
                    securityQuestion,
                    securityAnswer
                })
            });

            const data = await response.json();

            if (data.success) {
                this.token = data.token;
                this.currentUser = data.user;
                localStorage.setItem('token', data.token);
                localStorage.setItem('currentUser', JSON.stringify(data.user));
                this.showMainApp();
                this.updateUserInfo();
                showSuccess('signupSuccess', 'Account created successfully! Welcome to HealthAware+');
                return true;
            } else {
                showError('signupError', data.message || 'Registration failed');
                return false;
            }
        } catch (error) {
            console.error('Signup error:', error);
            showError('signupError', 'Cannot connect to server. Make sure backend is running on port 3000.');
            return false;
        } finally {
            const loader = document.getElementById('loadingScreen');
            if (loader) loader.classList.add('hidden');
        }
    },

    async sendPasswordResetOTP(email) {
        try {
            const loader = document.getElementById('loadingScreen');
            if (loader) loader.classList.remove('hidden');

            const response = await fetch(`${this.API_URL}/auth/forgot-password/send-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });

            const data = await response.json();
            if (data.success) {
                alert(`✅ OTP sent to ${email}! Check your inbox.`);
                return true;
            } else {
                alert(data.message || 'Failed to send OTP');
                return false;
            }
        } catch (error) {
            console.error('Send OTP error:', error);
            alert('Network error. Please try again.');
            return false;
        } finally {
            const loader = document.getElementById('loadingScreen');
            if (loader) loader.classList.add('hidden');
        }
    },

    async verifyOTP(email, otp) {
        try {
            const loader = document.getElementById('loadingScreen');
            if (loader) loader.classList.remove('hidden');

            const response = await fetch(`${this.API_URL}/auth/forgot-password/verify-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp })
            });

            const data = await response.json();
            if (data.success) {
                localStorage.setItem('resetToken', data.resetToken);
                return { success: true, resetToken: data.resetToken };
            } else {
                alert(data.message || 'Invalid OTP');
                return { success: false };
            }
        } catch (error) {
            console.error('Verify OTP error:', error);
            alert('Network error. Please try again.');
            return { success: false };
        } finally {
            const loader = document.getElementById('loadingScreen');
            if (loader) loader.classList.add('hidden');
        }
    },

    async resetPassword(newPassword, resetToken) {
        try {
            const loader = document.getElementById('loadingScreen');
            if (loader) loader.classList.remove('hidden');

            const response = await fetch(`${this.API_URL}/auth/forgot-password/reset`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ resetToken, newPassword })
            });

            const data = await response.json();
            if (data.success) {
                localStorage.removeItem('resetToken');
                return { success: true };
            } else {
                alert(data.message || 'Password reset failed');
                return { success: false };
            }
        } catch (error) {
            console.error('Reset password error:', error);
            alert('Network error. Please try again.');
            return { success: false };
        } finally {
            const loader = document.getElementById('loadingScreen');
            if (loader) loader.classList.add('hidden');
        }
    },

    logout() {
        this.currentUser = null;
        this.token = null;
        localStorage.removeItem('token');
        localStorage.removeItem('currentUser');
        localStorage.removeItem('resetToken');
        this.showAuth();
        showLogin();
    }
};

// ─── Global UI functions ───────────────────────────────────────────────

window.login = function() {
    const email = document.getElementById('loginEmail')?.value?.trim();
    const password = document.getElementById('loginPassword')?.value;

    if (!email || !password) {
        showError('loginError', 'Please fill in all fields');
        return;
    }
    auth.login(email, password);
};

window.signup = function() {
    const nameInput = document.getElementById('signupName');
    const emailInput = document.getElementById('signupEmail');
    const phoneInput = document.getElementById('signupPhone');
    const passwordInput = document.getElementById('signupPassword');
    const confirmPasswordInput = document.getElementById('signupConfirmPassword');

    if (!nameInput || !emailInput || !phoneInput || !passwordInput || !confirmPasswordInput) {
        console.error('Signup form elements not found');
        showError('signupError', 'Form error. Please refresh the page.');
        return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (!name || !email || !phone || !password || !confirmPassword) {
        showError('signupError', 'Please fill in all fields');
        return;
    }

    auth.signup(name, email, phone, password, confirmPassword);
};

window.logout = function() {
    if (confirm('Are you sure you want to logout?')) {
        auth.logout();
    }
};

window.showLogin = function() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    if (loginForm) loginForm.classList.add('active');
    if (signupForm) signupForm.classList.remove('active');
    clearMessages();
};

window.showSignup = function() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    if (loginForm) loginForm.classList.remove('active');
    if (signupForm) signupForm.classList.add('active');
    clearMessages();
};

window.showForgotPassword = function() {
    const modal = document.getElementById('forgotPasswordModal');
    if (modal) {
        modal.style.display = 'block';
        const s1 = document.getElementById('forgotPasswordStep1');
        const s2 = document.getElementById('forgotPasswordStep2');
        const s3 = document.getElementById('forgotPasswordStep3');
        if (s1) s1.style.display = 'block';
        if (s2) s2.style.display = 'none';
        if (s3) s3.style.display = 'none';
    }
};

window.closeForgotPasswordModal = function() {
    const modal = document.getElementById('forgotPasswordModal');
    if (modal) modal.style.display = 'none';
    showLogin();
};

window.closeOtpModal = function() {
    const modal = document.getElementById('otpModal');
    if (modal) modal.style.display = 'none';
    const fpModal = document.getElementById('forgotPasswordModal');
    if (fpModal) fpModal.style.display = 'block';
};

window.sendOtp = async function() {
    const email = document.getElementById('resetEmail')?.value?.trim();
    if (!email) { alert('Please enter your email'); return; }
    const success = await auth.sendPasswordResetOTP(email);
    if (success) {
        const s1 = document.getElementById('forgotPasswordStep1');
        const otpModal = document.getElementById('otpModal');
        if (s1) s1.style.display = 'none';
        if (otpModal) otpModal.style.display = 'block';
    }
};

window.verifyOtp = async function() {
    const email = document.getElementById('resetEmail')?.value?.trim();
    const otp = Array.from({ length: 6 }, (_, i) => {
        const input = document.getElementById(`otp${i + 1}`);
        return input ? input.value : '';
    }).join('');

    if (otp.length !== 6) { alert('Please enter valid 6-digit OTP'); return; }

    const result = await auth.verifyOTP(email, otp);
    if (result.success) {
        const otpModal = document.getElementById('otpModal');
        const fpModal = document.getElementById('forgotPasswordModal');
        const s1 = document.getElementById('forgotPasswordStep1');
        const s2 = document.getElementById('forgotPasswordStep2');
        if (otpModal) otpModal.style.display = 'none';
        if (fpModal) fpModal.style.display = 'block';
        if (s1) s1.style.display = 'none';
        if (s2) s2.style.display = 'block';
    }
};

window.resetPassword = async function() {
    const newPassword = document.getElementById('newPassword')?.value;
    const confirmPassword = document.getElementById('confirmNewPassword')?.value;
    const resetToken = localStorage.getItem('resetToken');

    if (!newPassword || !confirmPassword) { alert('Please fill all fields'); return; }
    if (newPassword !== confirmPassword) { alert('Passwords do not match'); return; }
    if (newPassword.length < 6) { alert('Password must be at least 6 characters'); return; }

    const result = await auth.resetPassword(newPassword, resetToken);
    if (result.success) {
        const s2 = document.getElementById('forgotPasswordStep2');
        const s3 = document.getElementById('forgotPasswordStep3');
        if (s2) s2.style.display = 'none';
        if (s3) s3.style.display = 'block';
    }
};

window.verifySecurity = function() {
    alert('Security question verification is handled via OTP in this version.');
    window.sendOtp();
};

window.moveToNext = function(current, nextId) {
    if (current.value.length === 1) {
        const next = document.getElementById(nextId);
        if (next) next.focus();
    }
};

window.togglePassword = function(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
    input.setAttribute('type', type);
    const button = input.nextElementSibling;
    if (button) {
        const icon = button.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        }
    }
};

// ─── Message display helpers ───────────────────────────────────────────

function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
        setTimeout(() => { element.style.display = 'none'; }, 5000);
    } else {
        alert('Error: ' + message);
    }
}

function showSuccess(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
        setTimeout(() => { element.style.display = 'none'; }, 3000);
    }
}

function clearMessages() {
    document.querySelectorAll('.error-message, .success-message').forEach(el => {
        el.style.display = 'none';
        el.textContent = '';
    });
}

// ─── Initialize auth when DOM is ready ────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing auth...');
    window.auth = auth;

    // Attach form submit listeners programmatically (reliable fallback)
    const loginFormEl = document.getElementById('loginFormEl');
    if (loginFormEl) {
        loginFormEl.addEventListener('submit', function(e) {
            e.preventDefault();
            window.login();
        });
    }

    const signupFormEl = document.getElementById('signupFormEl');
    if (signupFormEl) {
        signupFormEl.addEventListener('submit', function(e) {
            e.preventDefault();
            window.signup();
        });
    }

    auth.init();
});
