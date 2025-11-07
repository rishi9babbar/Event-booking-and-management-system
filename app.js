// EventMaker's Professional Event Booking Platform
// Complete JavaScript Application with Dynamic Functionality

class EventMakersApp {
  constructor() {
    // Application state
    this.currentUser = null;
    this.currentPage = 'home';
    this.events = [];
    this.categories = [];
    this.users = [];
    this.bookings = [];
    this.reviews = [];
    this.stats = {};
    this.filteredEvents = [];
    this.currentEventId = null;
    this.bookingData = {};
    this.currentStep = 1;
    
    // Initialize the application
    this.init();
  }

  // Initialize application
  init() {
    this.loadData();
    this.bindEvents();
    this.renderHomePage();
    this.updateStats();
  }

  // Load mock data (simulating MongoDB)
  loadData() {
    // Events data
    this.events = [
      {
        id: 1,
        title: "Tech Innovation Summit 2025",
        category: "Conference",
        date: "2025-11-15",
        time: "09:00",
        location: "San Francisco Convention Center",
        city: "San Francisco",
        state: "CA",
        price: 299,
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
        organizer: "TechEvents Inc",
        description: "Join industry leaders for a day of innovation, networking, and cutting-edge technology discussions. This summit brings together the brightest minds in technology to share insights, explore emerging trends, and build meaningful connections.",
        capacity: 500,
        booked: 342,
        rating: 4.8,
        features: ["Networking", "Workshops", "Keynote Speakers", "Lunch Included"]
      },
      {
        id: 2,
        title: "Digital Marketing Masterclass",
        category: "Workshop",
        date: "2025-11-20",
        time: "14:00",
        location: "Business Center Downtown",
        city: "New York",
        state: "NY",
        price: 149,
        image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800",
        organizer: "Marketing Pros",
        description: "Learn advanced digital marketing strategies from industry experts. Master SEO, social media marketing, content creation, and analytics to grow your business.",
        capacity: 50,
        booked: 38,
        rating: 4.9,
        features: ["Hands-on Training", "Certificate", "Materials Included", "Q&A Session"]
      },
      {
        id: 3,
        title: "Jazz Under the Stars",
        category: "Concert",
        date: "2025-11-25",
        time: "19:30",
        location: "Central Park Amphitheater",
        city: "New York",
        state: "NY",
        price: 89,
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800",
        organizer: "City Music Events",
        description: "An enchanting evening of jazz music under the starlit sky. Experience world-class performances in a magical outdoor setting.",
        capacity: 200,
        booked: 156,
        rating: 4.7,
        features: ["Outdoor Venue", "Food Trucks", "Bar Service", "Parking"]
      },
      {
        id: 4,
        title: "Startup Pitch Competition",
        category: "Corporate",
        date: "2025-12-01",
        time: "10:00",
        location: "Innovation Hub",
        city: "Austin",
        state: "TX",
        price: 0,
        image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800",
        organizer: "Startup Accelerator",
        description: "Watch promising startups pitch their ideas to top investors. Network with entrepreneurs and learn about the latest innovation trends.",
        capacity: 300,
        booked: 87,
        rating: 4.6,
        features: ["Free Event", "Networking", "Prize Money", "Investor Panel"]
      },
      {
        id: 5,
        title: "Wedding Expo 2025",
        category: "Wedding",
        date: "2025-12-08",
        time: "11:00",
        location: "Grand Ballroom Hotel",
        city: "Las Vegas",
        state: "NV",
        price: 25,
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800",
        organizer: "Bridal Events Co",
        description: "Discover the latest trends in wedding planning and meet top vendors. Get inspired and plan your perfect wedding day.",
        capacity: 400,
        booked: 210,
        rating: 4.5,
        features: ["Vendor Booths", "Fashion Show", "Giveaways", "Catering Samples"]
      }
    ];

    // Categories data
    this.categories = [
      {
        name: "Conference",
        icon: "🎯",
        description: "Professional conferences and business events",
        count: 1
      },
      {
        name: "Workshop",
        icon: "🛠️",
        description: "Hands-on learning and skill development sessions",
        count: 1
      },
      {
        name: "Concert",
        icon: "🎵",
        description: "Music performances and entertainment events",
        count: 1
      },
      {
        name: "Corporate",
        icon: "🏢",
        description: "Business networking and corporate events",
        count: 1
      },
      {
        name: "Wedding",
        icon: "💒",
        description: "Wedding-related events and bridal shows",
        count: 1
      }
    ];

    // Users data
    this.users = [
      {
        id: 1,
        name: "John Smith",
        email: "john@example.com",
        role: "attendee",
        joinDate: "2025-10-01",
        bookings: [1, 3],
        favorites: [2, 4]
      },
      {
        id: 2,
        name: "Sarah Johnson",
        email: "sarah@example.com",
        role: "organizer",
        joinDate: "2025-09-15",
        eventsCreated: [1, 2],
        totalRevenue: 15480
      }
    ];

    // Reviews data
    this.reviews = [
      {
        eventId: 1,
        userId: 1,
        rating: 5,
        comment: "Amazing conference with great speakers!",
        date: "2025-10-20"
      },
      {
        eventId: 2,
        userId: 1,
        rating: 4,
        comment: "Very informative workshop, learned a lot.",
        date: "2025-10-18"
      }
    ];

    // Stats data
    this.stats = {
      totalEvents: 1250,
      totalUsers: 45000,
      totalBookings: 89000,
      totalRevenue: 2450000
    };

    this.filteredEvents = [...this.events];
  }

  // Bind event listeners
  bindEvents() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = e.target.getAttribute('data-page');
        this.navigateToPage(page);
      });
    });

    // Mobile navigation toggle
    const navToggle = document.getElementById('nav-toggle');
    if (navToggle) {
      navToggle.addEventListener('click', () => {
        const navMenu = document.getElementById('nav-menu');
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
      });
    }

    // Auth buttons
    document.getElementById('login-btn').addEventListener('click', () => {
      this.showModal('login-modal');
    });

    document.getElementById('signup-btn').addEventListener('click', () => {
      this.showModal('signup-modal');
    });

    document.getElementById('logout-btn')?.addEventListener('click', () => {
      this.logout();
    });

    document.getElementById('profile-btn')?.addEventListener('click', () => {
      this.navigateToPage('profile');
    });

    // Hero actions
    document.querySelector('[data-action="browse-events"]')?.addEventListener('click', () => {
      this.navigateToPage('events');
    });

    document.querySelector('[data-action="create-event"]')?.addEventListener('click', () => {
      if (this.currentUser && this.currentUser.role === 'organizer') {
        this.showModal('create-event-modal');
      } else {
        this.showModal('login-modal');
      }
    });

    // Modal events
    this.bindModalEvents();

    // Form events
    this.bindFormEvents();

    // Search and filter events
    this.bindSearchEvents();

    // Category clicks
    document.addEventListener('click', (e) => {
      if (e.target.closest('.category-card')) {
        const category = e.target.closest('.category-card').dataset.category;
        this.navigateToPage('events');
        setTimeout(() => {
          document.getElementById('category-filter').value = category;
          this.filterEvents();
        }, 100);
      }
    });

    // Event card clicks
    document.addEventListener('click', (e) => {
      if (e.target.closest('.event-card')) {
        const eventId = parseInt(e.target.closest('.event-card').dataset.eventId);
        this.showEventDetails(eventId);
      }
    });

    // Dashboard tabs
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('tab-btn')) {
        const tabId = e.target.getAttribute('data-tab');
        this.switchTab(tabId);
      }
    });

    // Create event button
    document.getElementById('create-event-btn')?.addEventListener('click', () => {
      this.showModal('create-event-modal');
    });
  }

  // Modal event bindings
  bindModalEvents() {
    // Close modal buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const modal = e.target.closest('.modal');
        this.hideModal(modal.id);
      });
    });

    // Modal backdrop click
    document.querySelectorAll('.modal').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          this.hideModal(modal.id);
        }
      });
    });

    // Switch between login/signup
    document.getElementById('show-signup').addEventListener('click', (e) => {
      e.preventDefault();
      this.hideModal('login-modal');
      this.showModal('signup-modal');
    });

    document.getElementById('show-login').addEventListener('click', (e) => {
      e.preventDefault();
      this.hideModal('signup-modal');
      this.showModal('login-modal');
    });
  }

  // Form event bindings
  bindFormEvents() {
    // Login form
    document.getElementById('login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleLogin();
    });

    // Signup form
    document.getElementById('signup-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSignup();
    });

    // Create event form
    document.getElementById('create-event-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleCreateEvent();
    });
  }

  // Search event bindings
  bindSearchEvents() {
    const searchInput = document.getElementById('event-search');
    const searchBtn = document.getElementById('search-btn');
    const categoryFilter = document.getElementById('category-filter');
    const locationFilter = document.getElementById('location-filter');
    const priceFilter = document.getElementById('price-filter');
    const dateFilter = document.getElementById('date-filter');

    if (searchInput) {
      searchInput.addEventListener('input', () => this.filterEvents());
    }
    if (searchBtn) {
      searchBtn.addEventListener('click', () => this.filterEvents());
    }
    if (categoryFilter) {
      categoryFilter.addEventListener('change', () => this.filterEvents());
    }
    if (locationFilter) {
      locationFilter.addEventListener('change', () => this.filterEvents());
    }
    if (priceFilter) {
      priceFilter.addEventListener('change', () => this.filterEvents());
    }
    if (dateFilter) {
      dateFilter.addEventListener('change', () => this.filterEvents());
    }

    // View toggle
    document.getElementById('grid-view')?.addEventListener('click', () => {
      this.toggleView('grid');
    });

    document.getElementById('list-view')?.addEventListener('click', () => {
      this.toggleView('list');
    });
  }

  // Navigation
  navigateToPage(page) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    
    // Show target page
    const targetPage = document.getElementById(`${page}-page`);
    if (targetPage) {
      targetPage.classList.add('active');
      this.currentPage = page;
      
      // Update navigation
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
      });
      
      document.querySelector(`[data-page="${page}"]`)?.classList.add('active');
      
      // Render page content
      this.renderPageContent(page);
    }
  }

  // Render page content
  renderPageContent(page) {
    switch (page) {
      case 'home':
        this.renderHomePage();
        break;
      case 'events':
        this.renderEventsPage();
        break;
      case 'organizer':
        this.renderOrganizerPage();
        break;
      case 'profile':
        this.renderProfilePage();
        break;
    }
  }

  // Render home page
  renderHomePage() {
    this.renderFeaturedEvents();
    this.renderCategories();
    this.updateStats();
  }

  // Update stats display
  updateStats() {
    document.getElementById('total-events').textContent = this.formatNumber(this.stats.totalEvents);
    document.getElementById('total-users').textContent = this.formatNumber(this.stats.totalUsers);
    document.getElementById('total-bookings').textContent = this.formatNumber(this.stats.totalBookings);
    document.getElementById('total-revenue').textContent = `$${this.formatNumber(this.stats.totalRevenue / 1000000, 2)}M`;
  }

  // Render featured events
  renderFeaturedEvents() {
    const container = document.getElementById('featured-carousel');
    if (!container) return;

    const featuredEvents = this.events.slice(0, 3);
    container.innerHTML = featuredEvents.map(event => this.createEventCard(event)).join('');
  }

  // Render categories
  renderCategories() {
    const container = document.getElementById('categories-grid');
    if (!container) return;

    container.innerHTML = this.categories.map(category => `
      <div class="category-card" data-category="${category.name}">
        <div class="category-icon">${category.icon}</div>
        <h3>${category.name}</h3>
        <p>${category.description}</p>
      </div>
    `).join('');
  }

  // Render events page
  renderEventsPage() {
    this.setupFilters();
    this.renderEventsList();
  }

  // Setup filter dropdowns
  setupFilters() {
    // Category filter
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
      categoryFilter.innerHTML = '<option value="">All Categories</option>' +
        this.categories.map(cat => `<option value="${cat.name}">${cat.name}</option>`).join('');
    }

    // Location filter
    const locationFilter = document.getElementById('location-filter');
    if (locationFilter) {
      const cities = [...new Set(this.events.map(event => `${event.city}, ${event.state}`))];
      locationFilter.innerHTML = '<option value="">All Locations</option>' +
        cities.map(city => `<option value="${city}">${city}</option>`).join('');
    }
  }

  // Filter events
  filterEvents() {
    const searchTerm = document.getElementById('event-search')?.value.toLowerCase() || '';
    const categoryFilter = document.getElementById('category-filter')?.value || '';
    const locationFilter = document.getElementById('location-filter')?.value || '';
    const priceFilter = document.getElementById('price-filter')?.value || '';
    const dateFilter = document.getElementById('date-filter')?.value || '';

    this.filteredEvents = this.events.filter(event => {
      // Search filter
      const matchesSearch = !searchTerm || 
        event.title.toLowerCase().includes(searchTerm) ||
        event.description.toLowerCase().includes(searchTerm) ||
        event.location.toLowerCase().includes(searchTerm);

      // Category filter
      const matchesCategory = !categoryFilter || event.category === categoryFilter;

      // Location filter
      const matchesLocation = !locationFilter || 
        `${event.city}, ${event.state}` === locationFilter;

      // Price filter
      let matchesPrice = true;
      if (priceFilter) {
        if (priceFilter === 'free') {
          matchesPrice = event.price === 0;
        } else if (priceFilter === '0-50') {
          matchesPrice = event.price > 0 && event.price <= 50;
        } else if (priceFilter === '50-100') {
          matchesPrice = event.price > 50 && event.price <= 100;
        } else if (priceFilter === '100+') {
          matchesPrice = event.price > 100;
        }
      }

      // Date filter
      const matchesDate = !dateFilter || event.date === dateFilter;

      return matchesSearch && matchesCategory && matchesLocation && matchesPrice && matchesDate;
    });

    this.renderEventsList();
  }

  // Toggle view (grid/list)
  toggleView(view) {
    const gridBtn = document.getElementById('grid-view');
    const listBtn = document.getElementById('list-view');
    const eventsGrid = document.getElementById('events-grid');

    if (view === 'grid') {
      gridBtn.classList.add('active');
      listBtn.classList.remove('active');
      eventsGrid.classList.remove('list-view');
    } else {
      listBtn.classList.add('active');
      gridBtn.classList.remove('active');
      eventsGrid.classList.add('list-view');
    }
  }

  // Render events list
  renderEventsList() {
    const container = document.getElementById('events-grid');
    if (!container) return;

    if (this.filteredEvents.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <h3>No events found</h3>
          <p>Try adjusting your search criteria or browse all events.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.filteredEvents.map(event => this.createEventCard(event)).join('');
  }

  // Create event card HTML
  createEventCard(event) {
    const availableSeats = event.capacity - event.booked;
    const availabilityText = availableSeats > 0 ? 
      `${availableSeats} seats available` : 'Sold Out';
    
    const priceText = event.price === 0 ? 'Free' : `$${event.price}`;
    
    return `
      <div class="event-card" data-event-id="${event.id}">
        <img src="${event.image}" alt="${event.title}">
        <div class="event-card-content">
          <div class="event-card-header">
            <div>
              <h3>${event.title}</h3>
              <div class="event-category">${event.category}</div>
            </div>
          </div>
          <div class="event-details">
            <div class="event-detail">
              <i class="fas fa-calendar"></i>
              <span>${this.formatDate(event.date)} at ${this.formatTime(event.time)}</span>
            </div>
            <div class="event-detail">
              <i class="fas fa-map-marker-alt"></i>
              <span>${event.location}</span>
            </div>
            <div class="event-detail">
              <i class="fas fa-user"></i>
              <span>${event.organizer}</span>
            </div>
            <div class="event-detail">
              <i class="fas fa-star"></i>
              <span>${event.rating} rating</span>
            </div>
          </div>
          <div class="event-card-footer">
            <div class="event-availability">${availabilityText}</div>
            <div class="event-price">${priceText}</div>
          </div>
        </div>
      </div>
    `;
  }

  // Show event details
  showEventDetails(eventId) {
    const event = this.events.find(e => e.id === eventId);
    if (!event) return;

    this.currentEventId = eventId;
    const container = document.getElementById('event-details-content');
    
    const availableSeats = event.capacity - event.booked;
    const priceText = event.price === 0 ? 'Free' : `$${event.price}`;
    const stars = '★'.repeat(Math.floor(event.rating)) + '☆'.repeat(5 - Math.floor(event.rating));
    
    container.innerHTML = `
      <div class="event-header">
        <div class="event-image">
          <img src="${event.image}" alt="${event.title}">
        </div>
        <div class="event-info">
          <h1>${event.title}</h1>
          <div class="event-category">${event.category}</div>
          <div class="event-rating">
            <span class="stars">${stars}</span>
            <span>${event.rating} (${this.getReviewCount(eventId)} reviews)</span>
          </div>
          <div class="event-meta">
            <div class="event-detail">
              <i class="fas fa-calendar"></i>
              <span>${this.formatDate(event.date)} at ${this.formatTime(event.time)}</span>
            </div>
            <div class="event-detail">
              <i class="fas fa-map-marker-alt"></i>
              <span>${event.location}, ${event.city}, ${event.state}</span>
            </div>
            <div class="event-detail">
              <i class="fas fa-user"></i>
              <span>Organized by ${event.organizer}</span>
            </div>
            <div class="event-detail">
              <i class="fas fa-users"></i>
              <span>${availableSeats} of ${event.capacity} seats available</span>
            </div>
          </div>
          <div class="event-price">${priceText}</div>
          <div class="event-features">
            ${event.features.map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
          </div>
          <button class="btn btn-primary btn-lg" onclick="app.startBooking(${eventId})">
            ${availableSeats > 0 ? 'Book Now' : 'Join Waitlist'}
          </button>
        </div>
      </div>
      <div class="event-description">
        <h3>About This Event</h3>
        <p>${event.description}</p>
      </div>
    `;
    
    this.navigateToPage('event-details');
  }

  // Start booking process
  startBooking(eventId) {
    if (!this.currentUser) {
      this.showModal('login-modal');
      return;
    }
    
    this.currentEventId = eventId;
    this.currentStep = 1;
    this.bookingData = { eventId, tickets: 1, userDetails: {}, paymentDetails: {} };
    this.showModal('booking-modal');
    this.renderBookingStep();
  }

  // Render booking step
  renderBookingStep() {
    const event = this.events.find(e => e.id === this.currentEventId);
    const container = document.getElementById('booking-content');
    
    // Update step indicators
    document.querySelectorAll('.step').forEach(step => {
      step.classList.remove('active');
    });
    document.querySelector(`[data-step="${this.currentStep}"]`).classList.add('active');
    
    switch (this.currentStep) {
      case 1:
        container.innerHTML = this.renderTicketSelection(event);
        this.insertstep1(event , this.currentStep , this.currentUser);
        break;
      case 2:
        container.innerHTML = this.renderUserDetails();
        this.insertstep2(event , this.currentStep , this.currentUser);
        break;
      case 3:
        container.innerHTML = this.renderPaymentDetails(event);
                break;
      case 4:
        container.innerHTML = this.renderBookingConfirmation(event);
        this.insertfinalstep( event , this.currentStep );
        break;
    }
  }
    async insertstep1(event, step, user) {    
    const booked_by = user.email;
    const event_name = event.title;
    const ticket = this.bookingData.tickets;
    const event_location = event.location;
    const event_date = event.date;
    const price = event.price;
    const bookingstep = step;
    const booking_id = this.currentEventId;
    const bookingfirststep = {

    booked_by,
    event_name,
    ticket,
    event_location, 
    event_date,
    price,
    bookingstep,
    booking_id 

}
     try {
    // 🔥 API call to Python backend
    const response = await fetch("http://localhost:5000/api/booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(bookingfirststep)
    });

      
  } catch (error) {
    
  }
  }
   async insertstep2(event, step, user) {    
    const phn_no = document.getElementById('phone').value;
    const spl_req = document.getElementById('special-requirements').value;
    const booking_id = this.currentEventId;
     const bookingstep = step;
    const bookingsecondstep = {

    phn_no,
    spl_req,
    booking_id 
    ,bookingstep

}
     try {
    // 🔥 API call to Python backend
    const response = await fetch("http://localhost:5000/api/booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(bookingsecondstep)
    });

      
  } catch (error) {
    
  }
  }

   async insertfinalstep(event, step) {    
    
    const booking_id = this.currentEventId;
     const bookingstep = step;
    const bookingfinalstep = {

    
    booking_id , bookingstep

}
     try {
    // 🔥 API call to Python backend
    const response = await fetch("http://localhost:5000/api/booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(bookingfinalstep)
    });

      
  } catch (error) {
    
  }
  }
  // Render ticket selection step
  renderTicketSelection(event) {
    const priceText = event.price === 0 ? 'Free' : `$${event.price}`;
    const availableSeats = event.capacity - event.booked;
    
    return `
      <div class="booking-step">
        <h4>Select Tickets</h4>
        <div class="event-summary">
          <h5>${event.title}</h5>
          <p>${this.formatDate(event.date)} at ${this.formatTime(event.time)}</p>
          <p>${event.location}</p>
        </div>
        <div class="ticket-selection">
          <label class="form-label">Number of Tickets</label>
          <select class="form-control" id="ticket-quantity">
            ${Array.from({length: Math.min(availableSeats, 10)}, (_, i) => 
              `<option value="${i + 1}" ${i === 0 ? 'selected' : ''}>${i + 1} ticket${i > 0 ? 's' : ''}</option>`
            ).join('')}
          </select>
          <div class="ticket-price">
            <p>Price per ticket: ${priceText}</p>
            <p><strong>Total: <span id="total-price">${priceText}</span></strong></p>
          </div>
        </div>
        <div class="booking-actions">
          <button class="btn btn-primary" onclick="app.nextBookingStep()">Continue</button>
        </div>
      </div>
    `;
  }

  // Render user details step
  renderUserDetails() {
    return `
      <div class="booking-step">
        <h4>Your Details</h4>
        <form id="booking-details-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">First Name</label>
              <input type="text" class="form-control" id="first-name" value="${this.currentUser.name.split(' ')[0]}" required>
            </div>
            <div class="form-group">
              <label class="form-label">Last Name</label>
              <input type="text" class="form-control" id="last-name" value="${this.currentUser.name.split(' ')[1] || ''}" required>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" id="email" value="${this.currentUser.email}" required>
          </div>
          <div class="form-group">
            <label class="form-label">Phone Number</label>
            <input type="tel" class="form-control" id="phone" required>
          </div>
          <div class="form-group">
            <label class="form-label">Special Requirements (Optional)</label>
            <textarea class="form-control" id="special-requirements" rows="3"></textarea>
          </div>
        </form>
        <div class="booking-actions">
          <button class="btn btn-outline" onclick="app.previousBookingStep()">Back</button>
          <button class="btn btn-primary" onclick="app.nextBookingStep()">Continue</button>
        </div>
      </div>
    `;
  }

  // Render payment details step
  renderPaymentDetails(event) {
    const total = this.bookingData.tickets * event.price;
    const totalText = event.price === 0 ? 'Free' : `$${total}`;
    
    if (event.price === 0) {
      return `
        <div class="booking-step">
          <h4>Complete Registration</h4>
          <p>This is a free event. No payment required.</p>
          <div class="booking-summary">
            <h5>Registration Summary</h5>
            <p>Event: ${event.title}</p>
            <p>Tickets: ${this.bookingData.tickets}</p>
            <p>Total: Free</p>
          </div>
          <div class="booking-actions">
            <button class="btn btn-outline" onclick="app.previousBookingStep()">Back</button>
            <button class="btn btn-primary" onclick="app.nextBookingStep()">Complete Registration</button>
          </div>
        </div>
      `;
    }
    
    return `
      <div class="booking-step">
        <h4>Payment Details</h4>
        <div class="booking-summary">
          <h5>Order Summary</h5>
          <p>Event: ${event.title}</p>
          <p>Tickets: ${this.bookingData.tickets} × $${event.price} = ${totalText}</p>
          <p><strong>Total: ${totalText}</strong></p>
        </div>
        <form id="payment-form">
          <div class="form-group">
            <label class="form-label">Card Number</label>
            <input type="text" class="form-control" id="card-number" placeholder="1234 5678 9012 3456" required>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Expiry Date</label>
              <input type="text" class="form-control" id="expiry" placeholder="MM/YY" required>
            </div>
            <div class="form-group">
              <label class="form-label">CVC</label>
              <input type="text" class="form-control" id="cvc" placeholder="123" required>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Cardholder Name</label>
            <input type="text" class="form-control" id="cardholder-name" required>
          </div>
          <div class="form-group">
            <label class="form-label">Billing Address</label>
            <input type="text" class="form-control" id="billing-address" required>
          </div>
        </form>
        <div class="booking-actions">
          <button class="btn btn-outline" onclick="app.previousBookingStep()">Back</button>
          <button class="btn btn-primary" onclick="app.nextBookingStep()">Pay ${totalText}</button>
        </div>
      </div>
    `;
  }

  // Render booking confirmation
  renderBookingConfirmation(event) {
    const bookingId = Math.random().toString(36).substr(2, 9).toUpperCase();
    const total = this.bookingData.tickets * event.price;
    const totalText = event.price === 0 ? 'Free' : `$${total}`;
    
    return `
      <div class="booking-step text-center">
        <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--color-success); margin-bottom: 1rem;"></i>
        <h4>Booking Confirmed!</h4>
        <p>Your booking has been successfully confirmed.</p>
        <div class="booking-summary">
          <h5>Booking Details</h5>
          <p><strong>Booking ID:</strong> ${bookingId}</p>
          <p><strong>Event:</strong> ${event.title}</p>
          <p><strong>Date:</strong> ${this.formatDate(event.date)} at ${this.formatTime(event.time)}</p>
          <p><strong>Location:</strong> ${event.location}</p>
          <p><strong>Tickets:</strong> ${this.bookingData.tickets}</p>
          <p><strong>Total:</strong> ${totalText}</p>
        </div>
        <p>A confirmation email has been sent to your email address.</p>
        <div class="booking-actions">
          <button class="btn btn-primary" onclick="app.closeBookingModal()">Done</button>
        </div>
      </div>
    `;
  }

  // Next booking step
  nextBookingStep() {
    if (this.currentStep === 1) {
      this.bookingData.tickets = parseInt(document.getElementById('ticket-quantity').value);
      const event = this.events.find(e => e.id === this.currentEventId);
      this.updateTicketPrice(event);
    } else if (this.currentStep === 2) {
      // Validate user details
      const firstName = document.getElementById('first-name').value;
      const lastName = document.getElementById('last-name').value;
      const email = document.getElementById('email').value;
      const phone = document.getElementById('phone').value;
      
      if (!firstName || !lastName || !email || !phone) {
        alert('Please fill in all required fields.');
        return;
      }
      
      this.bookingData.userDetails = { firstName, lastName, email, phone };
    } else if (this.currentStep === 3) {
      // Process payment (simulated)
      this.processPayment();
    }
    
    if (this.currentStep < 4) {
      this.currentStep++;
      this.renderBookingStep();
    }
  }

  // Previous booking step
  previousBookingStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.renderBookingStep();
    }
  }

  // Update ticket price display
  updateTicketPrice(event) {
    const quantity = document.getElementById('ticket-quantity')?.value || 1;
    const total = quantity * event.price;
    const totalText = event.price === 0 ? 'Free' : `$${total}`;
    
    const totalPriceElement = document.getElementById('total-price');
    if (totalPriceElement) {
      totalPriceElement.textContent = totalText;
    }
  }

  // Process payment (simulated)
  processPayment() {
    // Simulate payment processing
    this.showLoading();
    
    setTimeout(() => {
      this.hideLoading();
      // Add booking to user's bookings
      if (this.currentUser) {
        this.currentUser.bookings = this.currentUser.bookings || [];
        this.currentUser.bookings.push(this.currentEventId);
      }
      
      // Update event booking count
      const event = this.events.find(e => e.id === this.currentEventId);
      if (event) {
        event.booked += this.bookingData.tickets;
      }
    }, 2000);
  }

  // Close booking modal
  closeBookingModal() {
    this.hideModal('booking-modal');
    this.currentStep = 1;
    this.bookingData = {};
    this.renderEventsList(); // Refresh the events list to show updated booking counts
  }

  // Render organizer page
  renderOrganizerPage() {
    if (!this.currentUser || this.currentUser.role !== 'organizer') {
      document.getElementById('organizer-page').innerHTML = `
        <div class="container text-center">
          <h2>Access Restricted</h2>
          <p>You need to be logged in as an organizer to access this page.</p>
          <button class="btn btn-primary" onclick="app.showModal('login-modal')">Login</button>
        </div>
      `;
      return;
    }
    
    this.updateOrganizerStats();
    this.renderOrganizerEvents();
  }

  // Update organizer stats
  updateOrganizerStats() {
    const userEvents = this.events.filter(event => 
      this.currentUser.eventsCreated?.includes(event.id)
    );
    
    const totalBookings = userEvents.reduce((sum, event) => sum + event.booked, 0);
    const totalRevenue = userEvents.reduce((sum, event) => sum + (event.booked * event.price), 0);
    
    document.getElementById('organizer-events').textContent = userEvents.length;
    document.getElementById('organizer-bookings').textContent = totalBookings;
    document.getElementById('organizer-revenue').textContent = `$${this.formatNumber(totalRevenue)}`;
  }

  // Render organizer events
  renderOrganizerEvents() {
    const container = document.getElementById('organizer-events-list');
    if (!container) return;
    
    const userEvents = this.events.filter(event => 
      this.currentUser.eventsCreated?.includes(event.id)
    );
    
    if (userEvents.length === 0) {
      container.innerHTML = `
        <div class="text-center">
          <h4>No Events Created Yet</h4>
          <p>Start creating your first event to see it here.</p>
          <button class="btn btn-primary" onclick="app.showModal('create-event-modal')">Create Event</button>
        </div>
      `;
      return;
    }
    
    container.innerHTML = userEvents.map(event => `
      <div class="event-manage-card">
        <div class="event-manage-info">
          <h4>${event.title}</h4>
          <p>${this.formatDate(event.date)} at ${this.formatTime(event.time)}</p>
          <p>${event.location}</p>
        </div>
        <div class="event-manage-stats">
          <div class="stat">
            <strong>${event.booked}</strong>
            <span>Booked</span>
          </div>
          <div class="stat">
            <strong>${event.capacity - event.booked}</strong>
            <span>Available</span>
          </div>
          <div class="stat">
            <strong>$${this.formatNumber(event.booked * event.price)}</strong>
            <span>Revenue</span>
          </div>
        </div>
        <div class="event-manage-actions">
          <button class="btn btn-outline btn-sm">Edit</button>
          <button class="btn btn-primary btn-sm" onclick="app.showEventDetails(${event.id})">View</button>
        </div>
      </div>
    `).join('');
  }

  // Switch dashboard tabs
  switchTab(tabId) {
    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
    
    // Add active class to selected tab
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
    document.getElementById(`${tabId}-tab`).classList.add('active');
    
    // Load tab-specific content
    if (tabId === 'analytics') {
      this.renderAnalyticsChart();
    }
  }

  // Render analytics chart
  renderAnalyticsChart() {
    const ctx = document.getElementById('analytics-chart');
    if (!ctx || !window.Chart) return;
    
    // Clear existing chart
    if (window.orgChart) {
      window.orgChart.destroy();
    }
    
    const userEvents = this.events.filter(event => 
      this.currentUser.eventsCreated?.includes(event.id)
    );
    
    window.orgChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: userEvents.map(event => event.title),
        datasets: [{
          label: 'Bookings',
          data: userEvents.map(event => event.booked),
          backgroundColor: '#1FB8CD',
          borderColor: '#21A0AC',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }

  // Render profile page
  renderProfilePage() {
    if (!this.currentUser) {
      this.showModal('login-modal');
      return;
    }
    
    const profileDetails = document.getElementById('profile-details');
    const bookingHistory = document.getElementById('booking-history-list');
    console.log("Rendering profile for user:", this.currentUser);
    console.log("User joindate:", this.currentUser.join_date);
    if (profileDetails) {
      profileDetails.innerHTML = `
        <div class="profile-card">
          <h4>${this.currentUser.name}</h4>
          <p>Email: ${this.currentUser.email}</p>
          <p>Role: ${this.currentUser.role}</p>
          <p>Member since: ${this.formatDate(this.currentUser.join_date)}</p>
        </div>
      `;
    }
    
    this.currentUser.bookings=[(this.getBookingsByUser(this.currentUser.email))];
   // this.getBookingsByUser(this.currentUser.email);
   console.log("User bookings:", this.currentUser.bookings);
    if (bookingHistory && this.currentUser.bookings) {
      const userBookings = this.events.filter(event => 
        this.currentUser.bookings.includes(event.id)
      );
      
      bookingHistory.innerHTML = userBookings.map(event => `
        <div class="booking-history-item">
          <div class="booking-event-info">
            <h5>${event.title}</h5>
            <p>${this.formatDate(event.date)} at ${this.formatTime(event.time)}</p>
            <p>${event.location}</p>
          </div>
          <div class="booking-status">
            <span class="status status--success">Confirmed</span>
          </div>
        </div>
      `).join('');
    }
  }
async getBookingsByUser(email) {
const user = {  
    email
}

 try {
    // 🔥 API call to Python backend
    const response = await fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(user)
      
    });
    const result = await response.json();
    const bookinglist = result.bookings;
    return bookinglist;
  } catch (error) {
    
  }

}
  // Authentication methods
  async handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    if (!email || !password) {
      alert('Please fill in all fields.');
      return;
    }
    const authUser = {
   
    email,
    password // include password for backend
   
  };
    // Simulate login (find user by email)
    //const user = this.users.find(u => u.email === email);
    try {
    // 🔥 API call to Python backend
    const response = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(authUser)
    });

    if (!response.ok) {
      /*throw new Error(`Server error: ${response.status}`);*/
      alert(response.json().error || "Signup failed! Please try again later.");
    }

    const result = await response.json();

    // You can handle success response here
    console.log("logged in success :", result);

    // Update frontend state
    //this.users.push(newUser);
    this.currentUser = result.user;
    //this.updateAuthUI();
    //this.hideModal('signup-modal');
      //this.currentUser = authUser;
      this.updateAuthUI();
      this.hideModal('login-modal');
      alert(`Welcome back, ${result.user.name}!`);
    //alert(`Welcome to EventMaker's, ${name}!`);

  } catch (error) {
    console.error("login  failed:", error);
        alert('Invalid email or password.');
  }
   
  }
  async handleSignup() {
  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;
  const role = document.getElementById('signup-role').value;

  if (!name || !email || !password || !role) {
    alert('Please fill in all fields.');
    return;
  }

  // Check if user already exists (local check)
 

  // Create new user object
  const newUser = {
    id: this.users.length + 1,
    name,
    email,
    password, // include password for backend
    role,
    joinDate: new Date().toISOString().split('T')[0],
    bookings: [],
    favorites: [],
    eventsCreated: [],
    totalRevenue: 0
  };

  try {
    // 🔥 API call to Python backend
    const response = await fetch("http://localhost:5000/api/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newUser)
    });

    if (!response.ok) {
      /*throw new Error(`Server error: ${response.status}`);*/
      alert(response.json().error || "Signup failed! Please try again later.");
    }

    const result = await response.json();

    // You can handle success response here
    console.log("Signup Success:", result);

    // Update frontend state
    this.users.push(newUser);
    this.currentUser = newUser;
    this.updateAuthUI();
    this.hideModal('signup-modal');

    alert(`Welcome to EventMaker's, ${name}!`);

  } catch (error) {
    console.error("Signup failed:", error);
    alert("Signup failed! Please try again later.");
  }
}

 /* handleSignup() {
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const role = document.getElementById('signup-role').value;
    
    if (!name || !email || !password || !role) {
      alert('Please fill in all fields.');
      return;
    }
    
    // Check if user already exists
    if (this.users.find(u => u.email === email)) {
      alert('An account with this email already exists.');
      return;
    }
    
    // Create new user
    const newUser = {
      id: this.users.length + 1,
      name,
      email,
      role,
      joinDate: new Date().toISOString().split('T')[0],
      bookings: [],
      favorites: [],
      eventsCreated: [],
      totalRevenue: 0
    };
    
    this.users.push(newUser);
    this.currentUser = newUser;
    this.updateAuthUI();
    this.hideModal('signup-modal');
    alert(`Welcome to EventMaker's, ${name}!`);
  }*/

  logout() {
    this.currentUser = null;
    this.updateAuthUI();
    this.navigateToPage('home');
    alert('You have been logged out.');
  }

  updateAuthUI() {
    const loginBtn = document.getElementById('login-btn');
    const signupBtn = document.getElementById('signup-btn');
    const userMenu = document.getElementById('user-menu');
    const userName = document.getElementById('user-name');
    
    if (this.currentUser) {
      loginBtn.style.display = 'none';
      signupBtn.style.display = 'none';
      userMenu.classList.remove('hidden');
      userName.textContent = this.currentUser.name;
    } else {
      loginBtn.style.display = 'inline-flex';
      signupBtn.style.display = 'inline-flex';
      userMenu.classList.add('hidden');
    }
  }

  // Handle create event
  handleCreateEvent() {
    if (!this.currentUser || this.currentUser.role !== 'organizer') {
      alert('Only organizers can create events.');
      return;
    }
    
    const title = document.getElementById('event-title').value;
    const category = document.getElementById('event-category').value;
    const description = document.getElementById('event-description').value;
    const date = document.getElementById('event-date').value;
    const time = document.getElementById('event-time').value;
    const location = document.getElementById('event-location').value;
    const city = document.getElementById('event-city').value;
    const price = parseFloat(document.getElementById('event-price').value);
    const capacity = parseInt(document.getElementById('event-capacity').value);
    
    if (!title || !category || !description || !date || !time || !location || !city || isNaN(price) || isNaN(capacity)) {
      alert('Please fill in all fields.');
      return;
    }
    
    // Create new event
    const newEvent = {
      id: this.events.length + 1,
      title,
      category,
      date,
      time,
      location,
      city,
      state: 'NY', // Default state
      price,
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800", // Default image
      organizer: this.currentUser.name,
      description,
      capacity,
      booked: 0,
      rating: 4.5, // Default rating
      features: ["Professional Event", "Networking", "Refreshments"]
    };
    
    this.events.push(newEvent);
    this.filteredEvents = [...this.events];
    
    // Add to user's created events
    this.currentUser.eventsCreated = this.currentUser.eventsCreated || [];
    this.currentUser.eventsCreated.push(newEvent.id);
    
    this.hideModal('create-event-modal');
    alert('Event created successfully!');
    
    // Reset form
    document.getElementById('create-event-form').reset();
    
    // Refresh current page
    this.renderPageContent(this.currentPage);
  }

  // Utility methods
  showModal(modalId) {
    document.getElementById(modalId).classList.remove('hidden');
  }

  hideModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
  }

  showLoading() {
    document.getElementById('loading-overlay').classList.remove('hidden');
  }

  hideLoading() {
    document.getElementById('loading-overlay').classList.add('hidden');
  }

  formatDate(dateString) {
    console.log ("Formatting date:", dateString);
    const date = new Date(dateString);
    console.log ("Formatting date:", date);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const time = new Date();
    time.setHours(parseInt(hours), parseInt(minutes));
    return time.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  }

  formatNumber(num, decimals = 0) {
    return num.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  getReviewCount(eventId) {
    return this.reviews.filter(review => review.eventId === eventId).length;
  }
}

// Initialize the application when DOM is loaded
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new EventMakersApp();
});

// Event listeners for dynamic content
document.addEventListener('change', (e) => {
  if (e.target.id === 'ticket-quantity') {
    const eventId = app.currentEventId;
    const event = app.events.find(e => e.id === eventId);
    if (event) {
      app.updateTicketPrice(event);
    }
  }
});

// Add CSS for additional styles not covered by the design system
const additionalCSS = `
.event-manage-card {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: var(--space-16);
  padding: var(--space-16);
  background: var(--color-surface);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-base);
  margin-bottom: var(--space-16);
  align-items: center;
}

.event-manage-stats {
  display: flex;
  gap: var(--space-16);
}

.event-manage-stats .stat {
  text-align: center;
}

.event-manage-stats .stat strong {
  display: block;
  font-size: var(--font-size-lg);
  color: var(--color-primary);
}

.event-manage-stats .stat span {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.event-manage-actions {
  display: flex;
  gap: var(--space-8);
  justify-content: flex-end;
}

.booking-history-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-16);
  background: var(--color-surface);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-base);
  margin-bottom: var(--space-12);
}

.profile-card {
  padding: var(--space-24);
  background: var(--color-surface);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-lg);
}

.no-results {
  text-align: center;
  padding: var(--space-48);
  color: var(--color-text-secondary);
}

.booking-summary {
  background: var(--color-bg-1);
  padding: var(--space-16);
  border-radius: var(--radius-base);
  margin: var(--space-16) 0;
}

.ticket-selection {
  margin: var(--space-24) 0;
}

.ticket-price {
  margin-top: var(--space-16);
  padding-top: var(--space-16);
  border-top: 1px solid var(--color-border);
}

.booking-actions {
  display: flex;
  gap: var(--space-12);
  justify-content: flex-end;
  margin-top: var(--space-24);
  padding-top: var(--space-24);
  border-top: 1px solid var(--color-border);
}

.event-summary {
  background: var(--color-bg-2);
  padding: var(--space-16);
  border-radius: var(--radius-base);
  margin-bottom: var(--space-24);
}

.analytics-content {
  height: 400px;
}

#analytics-chart {
  height: 100% !important;
}
`;

// Inject additional CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalCSS;
document.head.appendChild(styleSheet);
