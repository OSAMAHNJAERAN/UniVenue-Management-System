// Booking System - booking.js

// Booking Calendar Class
class BookingCalendar {
    constructor() {
        this.bookings = [];
        this.venues = [];
        this.loadFromStorage();
    }
    
    loadFromStorage() {
        if (typeof Storage !== "undefined") {
            const savedBookings = localStorage.getItem('bookings');
            const savedVenues = localStorage.getItem('venues');
            
            if (savedBookings) {
                this.bookings = JSON.parse(savedBookings);
            }
            
            if (savedVenues) {
                this.venues = JSON.parse(savedVenues);
            }
        }
    }
    
    saveToStorage() {
        if (typeof Storage !== "undefined") {
            localStorage.setItem('bookings', JSON.stringify(this.bookings));
            localStorage.setItem('venues', JSON.stringify(this.venues));
        }
    }
    
    addBooking(booking) {
        const newBooking = {
            ...booking,
            id: window.UniVenue.generateId(),
            createdAt: new Date().toISOString(),
            status: 'confirmed'
        };
        
        this.bookings.push(newBooking);
        this.saveToStorage();
        
        return newBooking;
    }
    
    updateBooking(bookingId, updates) {
        const index = this.bookings.findIndex(b => b.id === bookingId);
        
        if (index !== -1) {
            this.bookings[index] = {
                ...this.bookings[index],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            this.saveToStorage();
            return this.bookings[index];
        }
        
        return null;
    }
    
    cancelBooking(bookingId) {
        return this.updateBooking(bookingId, { status: 'cancelled' });
    }
    
    getBookingsByVenue(venueId, date) {
        return this.bookings.filter(booking => 
            booking.venueId === venueId &&
            booking.date === date &&
            booking.status !== 'cancelled'
        );
    }
    
    getBookingsByUser(userId) {
        return this.bookings.filter(booking => 
            booking.userId === userId
        ).sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    
    checkAvailability(venueId, date, startTime, endTime) {
        const venueBookings = this.getBookingsByVenue(venueId, date);
        
        for (const booking of venueBookings) {
            if (this.timeOverlap(booking.startTime, booking.endTime, startTime, endTime)) {
                return false;
            }
        }
        
        return true;
    }
    
    timeOverlap(start1, end1, start2, end2) {
        const s1 = this.timeToMinutes(start1);
        const e1 = this.timeToMinutes(end1);
        const s2 = this.timeToMinutes(start2);
        const e2 = this.timeToMinutes(end2);
        
        return s1 < e2 && s2 < e1;
    }
    
    timeToMinutes(time) {
        const [hours, minutes] = time.split(':').map(Number);
        return hours * 60 + minutes;
    }
    
    getUpcomingBookings() {
        const today = new Date().toISOString().split('T')[0];
        return this.bookings.filter(booking => 
            booking.date >= today && 
            booking.status === 'confirmed'
        ).sort((a, b) => new Date(a.date) - new Date(b.date));
    }
    
    getBookingStats() {
        const total = this.bookings.length;
        const confirmed = this.bookings.filter(b => b.status === 'confirmed').length;
        const cancelled = this.bookings.filter(b => b.status === 'cancelled').length;
        const today = new Date().toISOString().split('T')[0];
        const todayBookings = this.bookings.filter(b => b.date === today).length;
        
        return {
            total,
            confirmed,
            cancelled,
            todayBookings,
            utilizationRate: total > 0 ? (confirmed / total * 100).toFixed(1) : 0
        };
    }
}

// Initialize booking system
const bookingSystem = new BookingCalendar();

// Handle booking form submission
function handleBooking(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');
    
    if (!validateForm(form)) {
        return;
    }
    
    // Get form data
    const formData = new FormData(form);
    const bookingData = {
        venueId: formData.get('venueId'),
        eventName: formData.get('eventName'),
        date: formData.get('date'),
        startTime: formData.get('startTime'),
        endTime: formData.get('endTime'),
        attendees: parseInt(formData.get('attendees')),
        requirements: formData.get('requirements')
    };
    
    // Validate time
    if (bookingData.startTime >= bookingData.endTime) {
        window.UniVenue.showToast('End time must be after start time', 'error');
        return;
    }
    
    // Check availability (local check first)
    if (!bookingSystem.checkAvailability(
        bookingData.venueId,
        bookingData.date,
        bookingData.startTime,
        bookingData.endTime
    )) {
        window.UniVenue.showToast('This venue is not available at the selected time', 'error');
        return;
    }
    
    // Show loading state
    window.UniVenue.setLoading(submitButton, true);
    
    // Send booking data to PHP script
    fetch('php/save_booking.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Also save to localStorage for local display
            const booking = {
                ...bookingData,
                id: data.booking_id,
                createdAt: new Date().toISOString(),
                status: 'confirmed'
            };
            bookingSystem.addBooking(booking);
            
            window.UniVenue.showToast('Booking confirmed successfully!', 'success');
            closeModal('booking');
            
            // Show booking confirmation details
            showBookingConfirmation(booking, data.booking_details);
            
            // Refresh venue grid if visible
            if (document.getElementById('venuesGrid')) {
                loadVenues();
            }
        } else {
            window.UniVenue.showToast(data.message || 'Booking failed', 'error');
        }
    })
    .catch(error => {
        console.error('Booking error:', error);
        window.UniVenue.showToast('Failed to submit booking. Please try again.', 'error');
    })
    .finally(() => {
        window.UniVenue.setLoading(submitButton, false);
    });
}

// Show booking confirmation
function showBookingConfirmation(booking, bookingDetails = null) {
    const venue = getVenueById(booking.venueId);
    const details = bookingDetails || booking;
    
    const confirmationHtml = `
        <div class="booking-confirmation">
            <div class="success-checkmark">
                <svg viewBox="0 0 52 52">
                    <circle cx="26" cy="26" r="25" fill="none"/>
                    <path fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" stroke="#10b981" stroke-width="4"/>
                </svg>
            </div>
            <h3>Booking Confirmed!</h3>
            <div class="booking-details">
                <p><strong>Booking ID:</strong> ${booking.id}</p>
                <p><strong>Venue:</strong> ${details.venue_name || venue?.name || 'Unknown'}</p>
                <p><strong>Date:</strong> ${window.UniVenue.formatDate(details.date || booking.date)}</p>
                <p><strong>Time:</strong> ${window.UniVenue.formatTime(details.start_time || booking.startTime)} - ${window.UniVenue.formatTime(details.end_time || booking.endTime)}</p>
                <p><strong>Event:</strong> ${details.event_name || booking.eventName}</p>
                <p><strong>Attendees:</strong> ${details.attendees || booking.attendees}</p>
                ${details.total_cost ? `<p><strong>Total Cost:</strong> $${details.total_cost}</p>` : ''}
            </div>
            <p class="confirmation-note">Your booking has been saved to the database successfully!</p>
        </div>
    `;
    
    // Create a temporary modal for confirmation
    const confirmModal = document.createElement('div');
    confirmModal.className = 'modal';
    confirmModal.style.display = 'flex';
    confirmModal.innerHTML = `
        <div class="modal-content">
            ${confirmationHtml}
            <button class="btn btn-primary" onclick="this.closest('.modal').remove()">Close</button>
        </div>
    `;
    
    document.body.appendChild(confirmModal);
}

// Open booking modal with venue data
function openBookingModal(venueId) {
    const venue = getVenueById(venueId);
    
    if (venue) {
        document.getElementById('bookingVenueId').value = venueId;
        openModal('booking');
        
        // Clear any existing venue details before adding new ones
        const existingDetails = document.getElementById("bookingVenueDetails");
        if (existingDetails) {
            existingDetails.remove();
        }

        // Update modal header with venue name and details
        const modalHeader = document.querySelector('#bookingModal .modal-header h2');
        if (modalHeader) {
            modalHeader.textContent = `Book ${venue.name}`;
        }

        const bookingForm = document.getElementById('bookingForm');
        if (bookingForm) {
            // Populate venue details in the booking form or a dedicated display area
            let venueDetailsHtml = `
                <p><strong>Venue Type:</strong> ${venue.type}</p>
                <p><strong>Capacity:</strong> ${venue.capacity}</p>
                <p><strong>Location:</strong> ${venue.location}</p>
                <p><strong>Description:</strong> ${venue.description}</p>
                <p><strong>Price Per Hour:</strong> $${venue.pricePerHour}</p>
            `;
            // Find a suitable place to insert these details, e.g., after the venueId hidden input
            const venueIdInput = document.getElementById('bookingVenueId');
            if (venueIdInput) {
                const venueDetailsDiv = document.createElement('div');
                venueDetailsDiv.id = 'bookingVenueDetails';
                venueDetailsDiv.innerHTML = venueDetailsHtml;
                venueIdInput.parentNode.insertBefore(venueDetailsDiv, venueIdInput.nextSibling);
            }
        }
    }
}

// Get current user ID (placeholder - would come from auth system)
function getCurrentUserId() {
    if (typeof Storage !== "undefined") {
        return localStorage.getItem('currentUserId') || 'guest';
    }
    return 'guest';
}

// Get venue by ID
function getVenueById(venueId) {
    return window.venueManager.getVenueById(venueId);
}

// Export booking system for use in other modules
window.bookingSystem = bookingSystem;