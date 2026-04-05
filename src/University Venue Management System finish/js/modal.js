// Modal Management - modal.js

// Modal Functions
function openModal(type) {
    const modal = document.getElementById(type + 'Modal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Focus first input
        setTimeout(() => {
            const firstInput = modal.querySelector('input, select');
            if (firstInput) firstInput.focus();
        }, 100);
    }
}

function closeModal(type) {
    const modal = document.getElementById(type + 'Modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Clear form
        const form = modal.querySelector('form');
        if (form) form.reset();
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        const modalId = event.target.id;
        const modalType = modalId.replace('Modal', '');
        closeModal(modalType);
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (modal.style.display === 'flex') {
                const modalType = modal.id.replace('Modal', '');
                closeModal(modalType);
            }
        });
    }
});

// Form Validation
function validateForm(form) {
    const inputs = form.querySelectorAll('[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            showError(input, 'This field is required');
            isValid = false;
        } else {
            clearError(input);
        }
        
        // Email validation
        if (input.type === 'email' && !window.UniVenue.validateEmail(input.value)) {
            showError(input, 'Please enter a valid email address');
            isValid = false;
        }
        
        // University email validation
        if (input.name === 'email' && form.id !== 'demoForm') {
            if (!window.UniVenue.validateUniversityEmail(input.value)) {
                showError(input, 'Please use a valid university email address');
                isValid = false;
            }
        }
    });
    
    return isValid;
}

function showError(input, message) {
    const formGroup = input.closest('.form-group');
    const existingError = formGroup.querySelector('.error');
    
    if (existingError) {
        existingError.textContent = message;
    } else {
        const error = document.createElement('span');
        error.className = 'error';
        error.textContent = message;
        formGroup.appendChild(error);
    }
    
    input.classList.add('error');
}

function clearError(input) {
    const formGroup = input.closest('.form-group');
    const error = formGroup.querySelector('.error');
    
    if (error) {
        error.remove();
    }
    
    input.classList.remove('error');
}

// Real-time validation
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select');
        
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.hasAttribute('required') && !this.value.trim()) {
                    showError(this, 'This field is required');
                } else {
                    clearError(this);
                }
            });
            
            input.addEventListener('input', function() {
                if (this.value.trim()) {
                    clearError(this);
                }
            });
        });
    });
});

// Password strength checker
function checkPasswordStrength(password) {
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]+/)) strength++;
    if (password.match(/[A-Z]+/)) strength++;
    if (password.match(/[0-9]+/)) strength++;
    if (password.match(/[$@#&!]+/)) strength++;
    
    return strength;
}

// Show password strength indicator
function showPasswordStrength(input) {
    const strength = checkPasswordStrength(input.value);
    const formGroup = input.closest('.form-group');
    let indicator = formGroup.querySelector('.password-strength');
    
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.className = 'password-strength';
        formGroup.appendChild(indicator);
    }
    
    const strengthText = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
    const strengthClass = ['very-weak', 'weak', 'fair', 'good', 'strong'];
    
    indicator.textContent = strengthText[strength];
    indicator.className = 'password-strength ' + strengthClass[strength];
}

// Add password strength checker to password inputs
document.addEventListener('DOMContentLoaded', function() {
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    
    passwordInputs.forEach(input => {
        if (input.name === 'password' && input.closest('#signupForm')) {
            input.addEventListener('input', function() {
                showPasswordStrength(this);
            });
        }
    });
});