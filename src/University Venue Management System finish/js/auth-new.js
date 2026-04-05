// New Authentication System - auth-new.js

class AuthManager {
    constructor() {
        this.currentUser = null;
        this.isLoggedIn = false;
        this.init();
    }
    
    async init() {
        await this.checkAuthStatus();
        this.updateUI();
    }
    
    async checkAuthStatus() {
        try {
            const response = await fetch("php/auth.php?action=check_auth");
            const data = await response.json();
            
            this.isLoggedIn = data.authenticated;
            this.currentUser = data.user;
            
            return data;
        } catch (error) {
            console.error("Auth check failed:", error);
            this.isLoggedIn = false;
            this.currentUser = null;
            return { authenticated: false, user: null };
        }
    }
    
    async register(formData) {
        try {
            const data = new FormData();
            data.append("action", "register");
            data.append("full_name", formData.full_name);
            data.append("email", formData.email);
            data.append("password", formData.password);
            data.append("user_type", formData.user_type);
            data.append("department", formData.department || "");
            data.append("phone", formData.phone || "");
            
            const response = await fetch("php/auth.php", {
                method: "POST",
                body: data
            });
            
            const result = await response.json();
            
            if (result.success) {
                // Auto-login after successful registration
                return await this.login(formData.email, formData.password);
            }
            
            return result;
        } catch (error) {
            console.error("Registration failed:", error);
            return {
                success: false,
                message: "Registration failed. Please try again."
            };
        }
    }
    
    async login(email, password) {
        try {
            const data = new FormData();
            data.append("action", "login");
            data.append("email", email);
            data.append("password", password);
            
            const response = await fetch("php/auth.php", {
                method: "POST",
                body: data
            });
            
            const result = await response.json();
            
            if (result.success) {
                this.isLoggedIn = true;
                this.currentUser = result.user;
                this.updateUI();
            }
            
            return result;
        } catch (error) {
            console.error("Login failed:", error);
            return {
                success: false,
                message: "Login failed. Please try again."
            };
        }
    }
    
    async logout() {
        try {
            const data = new FormData();
            data.append("action", "logout");
            
            const response = await fetch("php/auth.php", {
                method: "POST",
                body: data
            });
            
            const result = await response.json();
            
            if (result.success) {
                this.isLoggedIn = false;
                this.currentUser = null;
                this.updateUI();
                
                // Redirect to home page
                window.location.href = "index.html";
            }
            
            return result;
        } catch (error) {
            console.error("Logout failed:", error);
            return {
                success: false,
                message: "Logout failed. Please try again."
            };
        }
    }
    
    updateUI() {
        // Update auth buttons
        const authButtons = document.querySelector(".auth-buttons");
        
        if (this.isLoggedIn && this.currentUser) {
            // Hide auth buttons and show user info
            if (authButtons) {
                authButtons.innerHTML = `
                    <div class="user-menu">
                        <span class="user-name">Welcome, ${this.currentUser.full_name}</span>
                        <button class="btn btn-logout" onclick="authManager.logout()">Logout</button>
                    </div>
                `;
            }
            
            // Enable booking functionality
            this.enableBookingFeatures();
            
        } else {
            // Show auth buttons
            if (authButtons) {
                authButtons.innerHTML = `
                    <button class="btn btn-login" onclick="openModal(\'login\')">Login</button>
                    <button class="btn btn-signup" onclick="openModal(\'signup\')">Sign Up</button>
                `;
            }
            
            // Disable booking functionality
            this.disableBookingFeatures();
        }
    }
    
    enableBookingFeatures() {
        // Enable all booking buttons
        const bookingButtons = document.querySelectorAll(".book-venue-btn, .btn-book");
        bookingButtons.forEach(btn => {
            btn.disabled = false;
            btn.onclick = function() {
                const venueId = this.getAttribute("data-venue-id");
                if (venueId) {
                    openBookingModal(venueId);
                }
            };
        });
        
        // Remove login requirement messages
        const loginMessages = document.querySelectorAll(".login-required-message");
        loginMessages.forEach(msg => msg.remove());
    }
    
    disableBookingFeatures() {
        // Disable all booking buttons
        const bookingButtons = document.querySelectorAll(".book-venue-btn, .btn-book");
        bookingButtons.forEach(btn => {
            btn.disabled = true;
            btn.onclick = function() {
                alert("Please login to book venues");
                openModal("login");
            };
        });
        
        // Add login requirement messages
        const venueCards = document.querySelectorAll(".venue-card");
        venueCards.forEach(card => {
            if (!card.querySelector(".login-required-message")) {
                const message = document.createElement("div");
                message.className = "login-required-message";
                message.innerHTML = "<small style=\"color: #ff6b6b;\">Login required to book this venue</small>";
                card.appendChild(message);
            }
        });
    }
    
    requireAuth() {
        if (!this.isLoggedIn) {
            alert("Please login to access this feature");
            openModal("login");
            return false;
        }
        return true;
    }
    
    hasRole(role) {
        return this.isLoggedIn && this.currentUser && this.currentUser.user_type === role;
    }
    
    getCurrentUser() {
        return this.currentUser;
    }
    
    isAuthenticated() {
        return this.isLoggedIn;
    }
}

// Initialize auth manager
const authManager = new AuthManager();

// Updated form handlers
async function handleLogin(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    const email = formData.get("email");
    const password = formData.get("password");
    
    if (!email || !password) {
        alert("Please fill in all fields");
        return;
    }
    
    // Show loading
    const submitBtn = form.querySelector("button[type=\"submit\"]");
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Logging in...";
    submitBtn.disabled = true;
    
    try {
        const result = await authManager.login(email, password);
        
        if (result.success) {
            closeModal("login");
            alert("Login successful!");
        } else {
            alert(result.message || "Login failed");
        }
    } catch (error) {
        alert("Login failed. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

async function handleSignup(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");
    
    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }
    
    if (password.length < 6) {
        alert("Password must be at least 6 characters long");
        return;
    }
    
    // Show loading
    const submitBtn = form.querySelector("button[type=\"submit\"]");
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Creating Account...";
    submitBtn.disabled = true;
    
    try {
        const userData = {
            full_name: formData.get("fullName"),
            email: formData.get("email"),
            password: password,
            user_type: formData.get("userType"),
            department: formData.get("department"),
            phone: formData.get("phone")
        };
        
        const result = await authManager.register(userData);
        
        if (result.success) {
            closeModal("signup");
            alert("Account created and logged in successfully!");
        } else {
            alert(result.message || "Registration failed");
        }
    } catch (error) {
        alert("Registration failed. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

// Check auth status on page load
document.addEventListener("DOMContentLoaded", function() {
    authManager.init();
});

// Export for global access
window.authManager = authManager;
window.handleLogin = handleLogin;
window.handleSignup = handleSignup;

