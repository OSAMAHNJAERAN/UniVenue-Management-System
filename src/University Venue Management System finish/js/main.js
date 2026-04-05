// Main JavaScript - main.js

// DOM Elements
const header = document.querySelector('.header');
const navMenu = document.querySelector('.nav-menu');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const venuesGrid = document.getElementById('venuesGrid');
const showcaseVenues = document.getElementById('showcaseVenues');

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    console.log('MMU Venue Management System Initialized');
    
    // Initialize components
    initializeNavigation();
    initializeSmoothScroll();
    initializeAnimations();
    
    // Load venues after venue manager is ready
    setTimeout(() => {
        loadVenues();
        loadShowcaseVenues();
    }, 100);
    
    // Set minimum date to today for date inputs
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    dateInputs.forEach(input => {
        input.setAttribute('min', today);
    });
});

// Navigation Functions
function initializeNavigation() {
    // Sticky header on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    if (navMenu) {
        navMenu.classList.toggle('active');
        if (mobileMenuBtn) {
            mobileMenuBtn.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
        }
    }
}

// Smooth Scrolling
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu && navMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            }
        });
    });
}

// Animation Observer
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Add staggered animation to children
                const children = entry.target.querySelectorAll('.venue-item, .feature-card');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    // Observe sections
    document.querySelectorAll('.features, .venue-listing, .reveal').forEach(section => {
        observer.observe(section);
    });
}

// Filter Venues
function filterVenues() {
    const type = document.getElementById('filterType')?.value;
    const capacity = document.getElementById('filterCapacity')?.value;
    const date = document.getElementById('filterDate')?.value;
    
    if (venuesGrid) {
        // Show loading state
        venuesGrid.classList.add('loading');
        
        // Simulate API call
        setTimeout(() => {
            loadVenues({ type, capacity, date });
            venuesGrid.classList.remove('loading');
            showToast('Filters applied successfully!', 'success');
        }, 500);
    }
}

// Show Toast Notification
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    // Add toast styles
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        transform: translateX(400px);
        transition: transform 0.3s ease-out;
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        toast.style.transform = 'translateX(400px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Format Date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Format Time
function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

// Debounce Function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Utility Functions
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateUniversityEmail(email) {
    return email.endsWith('.edu') || email.endsWith('.ac.uk') || email.endsWith('.edu.my') || email.endsWith('.mmu.edu.my');
}

// Error Handler
function handleError(error) {
    console.error('Error:', error);
    showToast('An error occurred. Please try again.', 'error');
}

// Loading State
function setLoading(element, isLoading) {
    if (element) {
        if (isLoading) {
            element.classList.add('loading');
            element.setAttribute('disabled', 'disabled');
            element.style.opacity = '0.6';
            element.style.cursor = 'not-allowed';
        } else {
            element.classList.remove('loading');
            element.removeAttribute('disabled');
            element.style.opacity = '1';
            element.style.cursor = 'pointer';
        }
    }
}

// Export functions for use in other modules
window.UniVenue = {
    showToast,
    formatDate,
    formatTime,
    debounce,
    generateId,
    validateEmail,
    validateUniversityEmail,
    handleError,
    setLoading
};