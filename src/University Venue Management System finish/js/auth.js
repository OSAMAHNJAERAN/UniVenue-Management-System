// Authentication System - auth.js

// Auth Class
class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.users = [];
        this.loadFromStorage();
    }
    
    loadFromStorage() {
        // Check if we're in a browser environment
        if (typeof Storage !== "undefined") {
            const savedUsers = localStorage.getItem('users');
            const currentUserId = localStorage.getItem('currentUserId');
            
            if (savedUsers) {
                this.users = JSON.parse(savedUsers);
            }
            
            if (currentUserId) {
                this.currentUser = this.users.find(u => u.id === currentUserId);
            }
        }
    }
    
    saveToStorage() {
        // Check if we're in a browser environment
        if (typeof Storage !== "undefined") {
            localStorage.setItem('users', JSON.stringify(this.users));
            if (this.currentUser) {
                localStorage.setItem('currentUserId', this.currentUser.id);
            } else {
                localStorage.removeItem('currentUserId');
            }
        }
    }
    
    register(userData) {
        // Check if user already exists
        if (this.users.find(u => u.email === userData.email)) {
            throw new Error('User with this email already exists');
        }
        
        const newUser = {
            ...userData,
            id: window.UniVenue.generateId(),
            password: this.hashPassword(userData.password),
            createdAt: new Date().toISOString(),
            isActive: true
        };
        
        this.users.push(newUser);
        this.saveToStorage();
        
        return newUser;
    }
    
    login(email, password, userType) {
        const user = this.users.find(u => 
            u.email === email && 
            u.userType === userType &&
            u.isActive
        );
        
        if (!user) {
            throw new Error('Invalid credentials');
        }
        
        if (!this.verifyPassword(password, user.password)) {
            throw new Error('Invalid credentials');
        }
        
        this.currentUser = user;
        this.saveToStorage();
        
        return user;
    }
    
    logout() {
        this.currentUser = null;
        if (typeof Storage !== "undefined") {
            localStorage.removeItem('currentUserId');
        }
        window.location.href = 'index.html';
    }
    
    isAuthenticated() {
        return this.currentUser !== null;
    }
    
    hasRole(role) {
        return this.currentUser && this.currentUser.userType === role;
    }
    
    getCurrentUser() {
        return this.currentUser;
    }
    
    updateProfile(updates) {
        if (!this.currentUser) {
            throw new Error('Not authenticated');
        }
        
        const index = this.users.findIndex(u => u.id === this.currentUser.id);
        if (index !== -1) {
            this.users[index] = {
                ...this.users[index],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            this.currentUser = this.users[index];
            this.saveToStorage();
        }
        
        return this.currentUser;
    }
    
    // Simple password hashing (in production, use proper hashing like bcrypt)
    hashPassword(password) {
        return btoa(password);
    }
    
    verifyPassword(password, hash) {
        return btoa(password) === hash;
    }
}

// Initialize auth system
const authSystem = new AuthSystem();

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    
    if (!validateForm(form)) {
        return;
    }
    
    const formData = new FormData(form);
    const email = formData.get('email');
    const password = formData.get('password');
    const userType = formData.get('userType');
    
    window.UniVenue.setLoading(submitButton, true);
    
    // Simulate API call
    setTimeout(() => {
        try {
            // For demo purposes, accept any university email with password "demo123"
            if (window.UniVenue.validateUniversityEmail(email) && password === 'demo123') {
                // Create user session
                const user = {
                    id: window.UniVenue.generateId(),
                    email: email,
                    userType: userType,
                    fullName: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase())
                };
                
                authSystem.currentUser = user;
                authSystem.saveToStorage();
                
                window.UniVenue.showToast(`Welcome, ${user.fullName}!`, 'success');
                closeModal('login');
                
                // Update UI for authenticated user
                updateAuthUI();
                
                // Redirect based on user type
                if (user.userType === 'admin') {
                    window.location.href = 'admin-dashboard.html';
                } else if (user.userType === 'faculty') {
                    window.location.href = 'faculty-dashboard.html';
                } else {
                    window.location.href = 'dashboard.html';
                }
            } else {
                throw new Error('Invalid credentials. Use any .edu email and password "demo123"');
            }
        } catch (error) {
            window.UniVenue.showToast(error.message, 'error');
        } finally {
            window.UniVenue.setLoading(submitButton, false);
        }
    }, 1000);
}

// Handle signup form submission
function handleSignup(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    
    if (!validateForm(form)) {
        return;
    }
    
    const formData = new FormData(form);
    const userData = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        password: formData.get('password'),
        userType: formData.get('userType')
    };
    
    // Additional validation
    const passwordStrength = checkPasswordStrength(userData.password);
    if (passwordStrength < 3) {
        window.UniVenue.showToast('Please choose a stronger password', 'error');
        return;
    }
    
    window.UniVenue.setLoading(submitButton, true);
    
    // Simulate API call
    setTimeout(() => {
        try {
            const user = authSystem.register(userData);
            
            window.UniVenue.showToast('Account created successfully! Please login.', 'success');
            closeModal('signup');
            
            // Open login modal
            setTimeout(() => {
                openModal('login');
            }, 500);
        } catch (error) {
            window.UniVenue.showToast(error.message, 'error');
        } finally {
            window.UniVenue.setLoading(submitButton, false);
        }
    }, 1000);
}

// Handle demo form submission
function handleDemo(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    
    if (!validateForm(form)) {
        return;
    }
    
    const formData = new FormData(form);
    const demoData = {
        name: formData.get('name'),
        university: formData.get('university'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        preferredDate: formData.get('preferredDate')
    };
    
    window.UniVenue.setLoading(submitButton, true);
    
    // Simulate API call
    setTimeout(() => {
        try {
            // Save demo request (in production, send to server)
            if (typeof Storage !== "undefined") {
                const demoRequests = JSON.parse(localStorage.getItem('demoRequests') || '[]');
                demoRequests.push({
                    ...demoData,
                    id: window.UniVenue.generateId(),
                    createdAt: new Date().toISOString()
                });
                localStorage.setItem('demoRequests', JSON.stringify(demoRequests));
            }
            
            window.UniVenue.showToast('Demo request submitted! We\'ll contact you within 24 hours.', 'success');
            closeModal('demo');
        } catch (error) {
            window.UniVenue.handleError(error);
        } finally {
            window.UniVenue.setLoading(submitButton, false);
        }
    }, 1000);
}

// Update UI for authenticated users
function updateAuthUI() {
    const authButtons = document.querySelector('.auth-buttons');
    const dashboardLink = document.getElementById('dashboardLink');
    const user = authSystem.getCurrentUser();
    
    if (user && authButtons) {
        authButtons.innerHTML = `
            <span class="user-name">Welcome, ${user.fullName}</span>
            <button class="btn btn-secondary" onclick="authSystem.logout()">Logout</button>
        `;
        
        // Show dashboard link
        if (dashboardLink) {
            dashboardLink.style.display = 'block';
        }
        
        // Add appropriate dashboard button
        if (user.userType === 'admin') {
            authButtons.innerHTML = `
                <a href="admin-dashboard.html" class="btn btn-primary">Admin Panel</a>
                ${authButtons.innerHTML}
            `;
        } else if (user.userType === 'faculty') {
            authButtons.innerHTML = `
                <a href="faculty-dashboard.html" class="btn btn-primary">Faculty Dashboard</a>
                ${authButtons.innerHTML}
            `;
        } else {
            authButtons.innerHTML = `
                <a href="dashboard.html" class="btn btn-primary">My Dashboard</a>
                ${authButtons.innerHTML}
            `;
        }
    }
}

// Check auth status on page load
document.addEventListener('DOMContentLoaded', function() {
    if (authSystem.isAuthenticated()) {
        updateAuthUI();
    }
});

// Export auth system for use in other modules
window.authSystem = authSystem;