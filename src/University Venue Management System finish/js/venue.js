// Venue Management - venue.js

// Expanded venue data with high-quality images (20+ venues)
const venueData = [
    {
        id: '1',
        name: 'MMU Grand Auditorium',
        type: 'auditorium',
        capacity: 1200,
        location: 'Main Campus Block A',
        category: 'Events',
        description: 'Premier auditorium with state-of-the-art audio-visual equipment, perfect for graduations, large conferences, and university events.',
        amenities: ['4K Projection', 'Dolby Surround Sound', 'Stage Lighting', 'Live Streaming', 'VIP Seating', 'Green Room'],
        image: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=800&auto=format&fit=crop',
        pricePerHour: 800,
        status: 'available'
    },
    {
        id: '2',
        name: 'Engineering Lecture Hall A',
        type: 'classroom',
        capacity: 250,
        location: 'Faculty of Engineering Block',
        category: 'Academic',
        description: 'Large tiered lecture hall designed for engineering courses with advanced presentation capabilities.',
        amenities: ['Smart Board', '4K Projector', 'Audio System', 'Document Camera', 'WiFi', 'Recording System'],
        image: 'https://images.unsplash.com/photo-1690079374922-7f50d5c1a102?q=80&w=800&auto=format&fit=crop',
        pricePerHour: 200,
        status: 'available'
    },
    {
        id: '3',
        name: 'Computer Science Lab 1',
        type: 'laboratory',
        capacity: 50,
        location: 'IT & Computing Block',
        category: 'Laboratory',
        description: 'High-spec computer laboratory equipped with latest development tools and software for programming courses.',
        amenities: ['50 Gaming PCs', 'Dual 4K Monitors', 'Development Suite', 'High-Speed Internet', 'Individual Storage'],
        image: 'https://images.unsplash.com/photo-1581492765274-38bb30a15121?q=80&w=800&auto=format&fit=crop',
        pricePerHour: 300,
        status: 'available'
    },
    {
        id: '4',
        name: 'Executive Conference Room',
        type: 'conference',
        capacity: 30,
        location: 'Administration Building',
        category: 'Meetings',
        description: 'Premium conference room with executive furnishing for high-level meetings and board discussions.',
        amenities: ['Video Conferencing', 'Smart Display', 'Wireless Presentation', 'Premium Furniture', 'Coffee Station'],
        image: 'https://images.unsplash.com/photo-1627546928064-7af14fc097d0?q=80&w=800&auto=format&fit=crop',
        pricePerHour: 150,
        status: 'available'
    },
    {
        id: '5',
        name: 'Biotechnology Lab',
        type: 'laboratory',
        capacity: 40,
        location: 'Science Complex',
        category: 'Laboratory',
        description: 'Advanced biotechnology laboratory with specialized equipment for life sciences research and experiments.',
        amenities: ['Biosafety Cabinets', 'Microscopes', 'Centrifuges', 'Incubators', 'Chemical Storage', 'Emergency Systems'],
        image: 'https://images.unsplash.com/photo-1640416639872-93aabd8d91d3?q=80&w=800&auto=format&fit=crop',
        pricePerHour: 250,
        status: 'available'
    },
    {
        id: '6',
        name: 'Creative Arts Studio',
        type: 'classroom',
        capacity: 35,
        location: 'Faculty of Creative Multimedia',
        category: 'Studio',
        description: 'Flexible creative space for multimedia, design, and arts courses with professional equipment.',
        amenities: ['Drawing Tablets', 'Color-Accurate Monitors', 'Studio Lighting', 'Green Screen', 'Audio Recording'],
        image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
        pricePerHour: 180,
        status: 'available'
    },
    {
        id: '7',
        name: 'MMU Sports Complex',
        type: 'sports',
        capacity: 500,
        location: 'Sports & Recreation Center',
        category: 'Sports',
        description: 'Multi-purpose sports hall suitable for basketball, volleyball, badminton, and large sporting events.',
        amenities: ['Basketball Courts', 'Volleyball Nets', 'Badminton Courts', 'Spectator Seating', 'Sound System', 'Scoreboard'],
        image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
        pricePerHour: 200,
        status: 'available'
    },
    {
        id: '8',
        name: 'Library Discussion Room',
        type: 'library',
        capacity: 25,
        location: 'Tan Sri Dato Loh Boon Siew Library',
        category: 'Study',
        description: 'Quiet discussion room perfect for group study sessions, research meetings, and academic discussions.',
        amenities: ['Study Tables', 'Ergonomic Chairs', 'Whiteboard', 'Silent Environment', 'WiFi', 'Power Outlets'],
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
        pricePerHour: 50,
        status: 'available'
    },
    {
        id: '9',
        name: 'Business School Amphitheater',
        type: 'classroom',
        capacity: 180,
        location: 'Faculty of Business',
        category: 'Academic',
        description: 'Modern amphitheater-style classroom ideal for business presentations and case study discussions.',
        amenities: ['Tiered Seating', 'Digital Projector', 'Audio Enhancement', 'Wireless Mic', 'Air Conditioning'],
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
        pricePerHour: 160,
        status: 'booked'
    },
    {
        id: '10',
        name: 'MMU Theater',
        type: 'theater',
        capacity: 400,
        location: 'Cultural Center',
        category: 'Performance',
        description: 'Professional theater space for drama productions, cultural events, and performing arts showcases.',
        amenities: ['Stage', 'Theater Lighting', 'Sound Booth', 'Costume Room', 'Orchestra Pit', 'Backstage Area'],
        image: 'https://images.unsplash.com/photo-1507924538820-ede94a04019d?w=800&q=80',
        pricePerHour: 400,
        status: 'available'
    },
    {
        id: '11',
        name: 'Electronics Engineering Lab',
        type: 'laboratory',
        capacity: 45,
        location: 'Faculty of Engineering',
        category: 'Laboratory',
        description: 'Specialized electronics laboratory with oscilloscopes, function generators, and circuit design tools.',
        amenities: ['Oscilloscopes', 'Function Generators', 'Power Supplies', 'Component Storage', 'PCB Design Station'],
        image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
        pricePerHour: 220,
        status: 'available'
    },
    {
        id: '12',
        name: 'Seminar Room Beta',
        type: 'seminar',
        capacity: 60,
        location: 'Academic Block B',
        category: 'Academic',
        description: 'Flexible seminar room with modular furniture arrangement for workshops and interactive sessions.',
        amenities: ['Modular Furniture', 'Wireless Projection', 'Flipchart Stands', 'Breakout Spaces', 'Natural Lighting'],
        image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
        pricePerHour: 100,
        status: 'available'
    },
    {
        id: '13',
        name: 'Innovation Hub',
        type: 'laboratory',
        capacity: 35,
        location: 'Innovation & Entrepreneurship Center',
        category: 'Innovation',
        description: 'Collaborative innovation space with prototyping tools, 3D printers, and startup incubation facilities.',
        amenities: ['3D Printers', 'Laser Cutters', 'Prototyping Tools', 'Collaboration Boards', 'Startup Mentoring'],
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
        pricePerHour: 180,
        status: 'available'
    },
    {
        id: '14',
        name: 'Medical Simulation Lab',
        type: 'laboratory',
        capacity: 30,
        location: 'Faculty of Medicine',
        category: 'Medical',
        description: 'Advanced medical simulation laboratory with high-fidelity mannequins and clinical training equipment.',
        amenities: ['Medical Mannequins', 'Simulation Software', 'Medical Equipment', 'Debriefing Room', 'Video Recording'],
        image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80',
        pricePerHour: 300,
        status: 'available'
    },
    {
        id: '15',
        name: 'International Conference Hall',
        type: 'conference',
        capacity: 150,
        location: 'International Office Building',
        category: 'Conference',
        description: 'Professional conference hall equipped for international meetings with multi-language support.',
        amenities: ['Translation Booths', 'Multi-Language Audio', 'Live Streaming', 'Diplomatic Seating', 'Catering Area'],
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
        pricePerHour: 350,
        status: 'available'
    },
    {
        id: '16',
        name: 'Digital Media Lab',
        type: 'laboratory',
        capacity: 40,
        location: 'Faculty of Creative Multimedia',
        category: 'Media',
        description: 'Professional digital media laboratory with video editing suites and motion capture technology.',
        amenities: ['Video Editing Suites', 'Motion Capture', 'Sound Recording', 'Color Grading', 'Render Farm'],
        image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80',
        pricePerHour: 280,
        status: 'available'
    },
    {
        id: '17',
        name: 'Lecture Hall C',
        type: 'classroom',
        capacity: 120,
        location: 'Academic Block C',
        category: 'Academic',
        description: 'Medium-sized lecture hall with excellent acoustics and modern teaching facilities.',
        amenities: ['Digital Board', 'Surround Audio', 'Document Camera', 'Student Response System', 'Recording'],
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
        pricePerHour: 140,
        status: 'available'
    },
    {
        id: '18',
        name: 'Robotics Laboratory',
        type: 'laboratory',
        capacity: 35,
        location: 'Faculty of Engineering',
        category: 'Robotics',
        description: 'Advanced robotics lab with industrial robots, sensors, and automation equipment.',
        amenities: ['Industrial Robots', 'Sensor Arrays', 'PLC Systems', 'Safety Barriers', 'Programming Stations'],
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
        pricePerHour: 320,
        status: 'available'
    },
    {
        id: '19',
        name: 'Student Activity Center',
        type: 'conference',
        capacity: 200,
        location: 'Student Affairs Building',
        category: 'Student Activities',
        description: 'Versatile space for student organizations, cultural events, and recreational activities.',
        amenities: ['Flexible Seating', 'Entertainment System', 'Kitchen Facilities', 'Storage Space', 'Dance Floor'],
        image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80',
        pricePerHour: 120,
        status: 'available'
    },
    {
        id: '20',
        name: 'Executive Boardroom',
        type: 'conference',
        capacity: 20,
        location: 'Administration Building - Top Floor',
        category: 'Executive',
        description: 'Premium boardroom for high-level university meetings with panoramic campus views.',
        amenities: ['Mahogany Table', 'Leather Chairs', 'Video Wall', 'Executive Catering', 'Panoramic Views'],
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80',
        pricePerHour: 200,
        status: 'available'
    },
    {
        id: '21',
        name: 'Chemistry Research Lab',
        type: 'laboratory',
        capacity: 30,
        location: 'Faculty of Science',
        category: 'Research',
        description: 'Specialized chemistry research laboratory with fume hoods and analytical instruments.',
        amenities: ['Fume Hoods', 'Analytical Instruments', 'Chemical Storage', 'Emergency Shower', 'Waste Disposal'],
        image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&q=80',
        pricePerHour: 280,
        status: 'available'
    },
    {
        id: '22',
        name: 'MMU Mini Auditorium',
        type: 'auditorium',
        capacity: 350,
        location: 'Student Center',
        category: 'Events',
        description: 'Compact auditorium perfect for departmental events, guest lectures, and cultural programs.',
        amenities: ['Stage Platform', 'Professional Lighting', 'Sound Mixing', 'Recording Capability', 'Green Room'],
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
        pricePerHour: 300,
        status: 'available'
    },
    {
        id: '23',
        name: 'VR/AR Development Lab',
        type: 'laboratory',
        capacity: 25,
        location: 'Faculty of Creative Multimedia',
        category: 'Technology',
        description: 'Cutting-edge virtual and augmented reality development laboratory with latest VR equipment.',
        amenities: ['VR Headsets', 'AR Devices', 'Motion Tracking', 'Development PCs', 'Testing Area'],
        image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc696?w=800&q=80',
        pricePerHour: 350,
        status: 'available'
    },
    {
        id: '24',
        name: 'Multi-Purpose Hall',
        type: 'sports',
        capacity: 300,
        location: 'Recreation Complex',
        category: 'Recreation',
        description: 'Large multi-purpose hall suitable for sports, exhibitions, and large gatherings.',
        amenities: ['Sports Equipment', 'Exhibition Setup', 'Sound System', 'Flexible Layout', 'Storage'],
        image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
        pricePerHour: 180,
        status: 'available'
    }
];

// Venue Management Class
class VenueManager {
    constructor() {
        this.venues = [];
        this.loadVenues();
    }
    
    loadVenues() {
        if (typeof Storage !== "undefined") {
            const savedVenues = localStorage.getItem('venues');
            if (savedVenues) {
                this.venues = JSON.parse(savedVenues);
            } else {
                this.venues = venueData;
                this.saveVenues();
            }
        } else {
            this.venues = venueData;
        }
    }
    
    saveVenues() {
        if (typeof Storage !== "undefined") {
            localStorage.setItem('venues', JSON.stringify(this.venues));
        }
    }
    
    getAllVenues() {
        return this.venues;
    }
    
    getVenueById(id) {
        return this.venues.find(v => v.id === id);
    }
    
    filterVenues(filters) {
        let filtered = [...this.venues];
        
        if (filters.type) {
            filtered = filtered.filter(v => v.type === filters.type);
        }
        
        if (filters.capacity) {
            const cap = parseInt(filters.capacity);
            if (cap === 25) {
                filtered = filtered.filter(v => v.capacity <= 25);
            } else if (cap === 50) {
                filtered = filtered.filter(v => v.capacity > 25 && v.capacity <= 50);
            } else if (cap === 100) {
                filtered = filtered.filter(v => v.capacity > 50 && v.capacity <= 100);
            } else if (cap === 200) {
                filtered = filtered.filter(v => v.capacity > 100 && v.capacity <= 200);
            } else if (cap === 500) {
                filtered = filtered.filter(v => v.capacity > 200 && v.capacity <= 500);
            } else if (cap === 501) {
                filtered = filtered.filter(v => v.capacity > 500);
            }
        }
        
        if (filters.date) {
            filtered = filtered.filter(v => {
                if (window.bookingSystem) {
                    const bookings = window.bookingSystem.getBookingsByVenue(v.id, filters.date);
                    return bookings.length === 0;
                }
                return true;
            });
        }
        
        return filtered;
    }
    
    searchVenues(query) {
        const lowerQuery = query.toLowerCase();
        return this.venues.filter(v => 
            v.name.toLowerCase().includes(lowerQuery) ||
            v.description.toLowerCase().includes(lowerQuery) ||
            v.location.toLowerCase().includes(lowerQuery) ||
            v.category.toLowerCase().includes(lowerQuery)
        );
    }
    
    addVenue(venueData) {
        const newVenue = {
            ...venueData,
            id: window.UniVenue.generateId(),
            createdAt: new Date().toISOString(),
            status: 'available'
        };
        
        this.venues.push(newVenue);
        this.saveVenues();
        
        return newVenue;
    }
    
    updateVenue(id, updates) {
        const index = this.venues.findIndex(v => v.id === id);
        
        if (index !== -1) {
            this.venues[index] = {
                ...this.venues[index],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            this.saveVenues();
            return this.venues[index];
        }
        
        return null;
    }
    
    deleteVenue(id) {
        const index = this.venues.findIndex(v => v.id === id);
        
        if (index !== -1) {
            this.venues.splice(index, 1);
            this.saveVenues();
            return true;
        }
        
        return false;
    }
    
    getVenueStats() {
        const total = this.venues.length;
        const available = this.venues.filter(v => v.status === 'available').length;
        const booked = this.venues.filter(v => v.status === 'booked').length;
        
        const byType = {};
        this.venues.forEach(v => {
            byType[v.type] = (byType[v.type] || 0) + 1;
        });
        
        return {
            total,
            available,
            booked,
            byType,
            utilizationRate: total > 0 ? (booked / total * 100).toFixed(1) : 0
        };
    }
}

// Initialize venue manager
const venueManager = new VenueManager();

// Load venues into grid with enhanced images
function loadVenues(filters = {}) {
    const venuesGrid = document.getElementById('venuesGrid');
    if (!venuesGrid) return;
    
    const venues = filters && Object.keys(filters).length > 0 
        ? venueManager.filterVenues(filters) 
        : venueManager.getAllVenues();
    
    if (venues.length === 0) {
        venuesGrid.innerHTML = `
            <div class="no-venues">
                <p>No venues found matching your criteria.</p>
                <button class="btn btn-primary" onclick="loadVenues()">Clear Filters</button>
            </div>
        `;
        return;
    }
    
    venuesGrid.innerHTML = venues.map(venue => `
        <div class="venue-item" data-venue-id="${venue.id}">
            <div class="venue-image" style="background-image: url(${venue.image}); background-size: cover; background-position: center; min-height: 220px;">
                <span class="venue-status status-${venue.status}">${venue.status === 'available' ? 'Available' : 'Booked'}</span>
            </div>
            <div class="venue-details">
                <h3>${venue.name}</h3>
                <div class="venue-info">
                    <span>👥 ${venue.capacity}</span>
                    <span>📍 ${venue.location}</span>
                    <span>🎯 ${venue.category}</span>
                    <span>🏢 ${venue.type}</span>
                </div>
                <p>${venue.description}</p>
                ${venue.status === 'available' 
                    ? `<button class="book-now" onclick="openBookingModal('${venue.id}')">Book Now</button>`
                    : `<button class="book-now" disabled style="opacity: 0.5;">Not Available</button>`
                }
            </div>
        </div>
    `).join('');
    
    initializeVenueAnimations();
}

function debugVenueLoading() {
    console.log('Total venues in data:', venueManager.getAllVenues().length);
    console.log('Venues data:', venueManager.getAllVenues());
}


// Load showcase venues - making them clickable with popular MMU venues
function loadShowcaseVenues() {
    const showcaseData = [
        { id: '2', name: 'Engineering Lecture Hall A', capacity: 250 },
        { id: '1', name: 'MMU Grand Auditorium', capacity: 1200 },
        { id: '7', name: 'MMU Sports Complex', capacity: 500 },
        { id: '10', name: 'MMU Theater', capacity: 400 }
    ];
    
    const showcaseVenues = document.getElementById('showcaseVenues');
    if (showcaseVenues) {
        showcaseVenues.innerHTML = showcaseData.map(venue => `
            <div class="venue-card clickable-venue" onclick="handleShowcaseClick('${venue.id}')" style="cursor: pointer; transition: all 0.3s;">
                <h4>${venue.name}</h4>
                <p>Capacity: ${venue.capacity}</p>
                <small style="color: #10d97a; font-weight: 700;">Click to book →</small>
            </div>
        `).join('');
    }
}


function handleShowcaseClick(venueId) {
    // Check if user is logged in
    const user = window.authSystem ? window.authSystem.getCurrentUser() : null;
    
    if (!user) {
        // Show login modal first
        if (window.openModal) {
            window.openModal('login');
        }
        return;
    }
    
    // Open booking modal
    if (window.openBookingModal) {
        window.openBookingModal(venueId);
    }
}

// Initialize venue animations
function initializeVenueAnimations() {
    const venueItems = document.querySelectorAll('.venue-item');
    venueItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.6s ease-out';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Search venues
function searchVenues(query) {
    if (!query || query.trim() === '') {
        loadVenues();
        return;
    }
    
    const results = venueManager.searchVenues(query);
    const venuesGrid = document.getElementById('venuesGrid');
    
    if (!venuesGrid) return;
    
    if (results.length === 0) {
        venuesGrid.innerHTML = `
            <div class="no-venues">
                <p>No venues found matching "${query}"</p>
                <button class="btn btn-primary" onclick="document.getElementById('searchInput').value=''; loadVenues()">Clear Search</button>
            </div>
        `;
        return;
    }
    
    venuesGrid.innerHTML = results.map(venue => `
        <div class="venue-item" data-venue-id="${venue.id}">
            <div class="venue-image" style="background-image: url('${venue.image}'); background-size: cover; background-position: center;">
                <span class="venue-status status-${venue.status}">${venue.status === 'available' ? 'Available' : 'Booked'}</span>
            </div>
            <div class="venue-details">
                <h3>${venue.name}</h3>
                <div class="venue-info">
                    <span>👥 ${venue.capacity}</span>
                    <span>📍 ${venue.location}</span>
                    <span>🎯 ${venue.category}</span>
                    <span>🏢 ${venue.type}</span>
                </div>
                <p>${venue.description}</p>
                ${venue.status === 'available' 
                    ? `<button class="book-now" onclick="openBookingModal('${venue.id}')">Book Now</button>`
                    : `<button class="book-now" disabled style="opacity: 0.5;">Not Available</button>`
                }
            </div>
        </div>
    `).join('');
    
    initializeVenueAnimations();
}

// Quick stats for dashboard
function getVenueQuickStats() {
    const stats = venueManager.getVenueStats();
    let bookingStats = { todayBookings: 0 };
    
    if (window.bookingSystem) {
        bookingStats = window.bookingSystem.getBookingStats();
    }
    
    return {
        totalVenues: stats.total,
        availableNow: stats.available,
        todayBookings: bookingStats.todayBookings,
        utilizationRate: stats.utilizationRate
    };
}

// Export venue manager
window.venueManager = venueManager;