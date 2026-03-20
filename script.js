// Global State & Mock Data
const state = {
  currentEventId: null
};

const mockEvents = [
  { id: 1, title: "Sunburn Goa 2026", category: "Music", date: "Dec 27 - 29", time: "4:00 PM", location: "Vagator, Goa", price: "₹2500", image: "https://images.unsplash.com/photo-1540039155732-d68a21d1d86f?auto=format&fit=crop&q=80&w=600&h=400", tags: ["Trending", "EDM"] },
  { id: 2, title: "Tech Innovators Summit", category: "Tech", date: "Apr 15", time: "9:00 AM", location: "BICC, Bangalore", price: "₹1200", image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=600&h=400", tags: ["Startup", "AI"] },
  { id: 3, title: "IPL 2026 Final", category: "Sports", date: "May 29", time: "7:30 PM", location: "Narendra Modi Stadium, Ahmedabad", price: "₹1500", image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=600&h=400", tags: ["Trending", "Cricket"] },
  { id: 4, title: "College Fest: Genesis", category: "College", date: "Mar 20 - 22", time: "10:00 AM", location: "IIT Delhi", price: "Free", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=600&h=400", tags: ["Music", "Dance"] },
  { id: 5, title: "UI/UX Masterclass", category: "Workshops", date: "Apr 05", time: "11:00 AM", location: "Online", price: "₹499", image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&q=80&w=600&h=400", tags: ["Design"] },
  { id: 6, title: "Standup Comedy Night", category: "Entertainment", date: "Mar 25", time: "8:00 PM", location: "Canvas Laugh Club, Mumbai", price: "₹799", image: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&q=80&w=600&h=400", tags: ["Comedy"] }
];

// Navigation logic
function navigateTo(pageId, data = null) {
  // Hide all pages
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => {
    page.classList.remove('active');
  });

  // Handle specific page logic passing data
  if (pageId === 'details' && data && data.eventId) {
    state.currentEventId = data.eventId;
    renderEventDetails(data.eventId);
  }
  
  if (pageId === 'booking' && data && data.eventId) {
    state.currentEventId = data.eventId;
    state.bookingQty = 1;
    renderBookingPage(data.eventId);
  }

  // Show the selected page
  const targetPage = document.getElementById(`page-${pageId}`);
  if (targetPage) {
    targetPage.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    console.error(`Page #page-${pageId} not found`);
  }
}

// Rendering logic for Home Page
function renderEventCard(event) {
  return `
    <div class="card event-card" onclick="navigateTo('details', {eventId: ${event.id}})">
      <img src="${event.image}" alt="${event.title}" class="event-image">
      <div class="event-details">
        <h3 class="event-title">${event.title}</h3>
        <div class="event-meta">
          <span class="material-symbols-outlined">calendar_today</span>
          ${event.date} • ${event.time}
        </div>
        <div class="event-meta">
          <span class="material-symbols-outlined">location_on</span>
          ${event.location}
        </div>
        <div class="event-bottom">
          <div class="event-price">${event.price}</div>
          <div class="event-category">${event.category}</div>
        </div>
      </div>
    </div>
  `;
}

function renderHome() {
  const trendingContainer = document.getElementById('trending-events');
  const upcomingContainer = document.getElementById('upcoming-events');
  
  if (trendingContainer) {
    const trendingList = mockEvents.filter(e => e.tags.includes('Trending'));
    trendingContainer.innerHTML = trendingList.map(renderEventCard).join('');
  }
  
  if (upcomingContainer) {
    // Show top 4 upcoming
    const upcomingList = mockEvents.slice(0, 4);
    upcomingContainer.innerHTML = upcomingList.map(renderEventCard).join('');
  }
}

function renderListing() {
  const listingContainer = document.getElementById('listing-grid');
  if (listingContainer) {
    listingContainer.innerHTML = mockEvents.map(renderEventCard).join('');
  }
}

function renderEventDetails(eventId) {
  const event = mockEvents.find(e => e.id === eventId);
  const container = document.getElementById('details-content');
  if (!container || !event) return;

  container.innerHTML = `
    <div class="details-hero" style="background-image: url('${event.image}')">
      <div class="details-hero-overlay"></div>
    </div>
    <div class="details-container">
      <div class="details-header">
        <div class="details-title">
          <span class="badge">${event.category}</span>
          <h1>${event.title}</h1>
          <div class="details-meta">
            <span><span class="material-symbols-outlined details-meta-icon">calendar_today</span> ${event.date} • ${event.time}</span>
            <span><span class="material-symbols-outlined details-meta-icon">location_on</span> ${event.location}</span>
          </div>
        </div>
      </div>
      <div class="details-grid">
        <div class="details-main">
          <div class="details-section">
            <h3>About Event</h3>
            <p>Join us for an unforgettable experience at ${event.title}. This event brings together the best in ${event.category} for a spectacular time. Ensure you book your tickets early as they sell out fast!</p>
            <p style="margin-top: 1rem;">Location: ${event.location}</p>
          </div>
          <div class="details-section">
            <h3>Organizer</h3>
            <div class="organizer-info">
              <div class="organizer-avatar">
                <span class="material-symbols-outlined">corporate_fare</span>
              </div>
              <div>
                <h4>EventJet Partners</h4>
                <p style="font-size: 0.9rem; color: var(--text-secondary);">Verified Organizer</p>
              </div>
            </div>
          </div>
        </div>
        <div class="details-sidebar">
          <div class="booking-card">
            <h3>Select Tickets</h3>
            <div class="ticket-selector">
              <div class="ticket-option">
                <div>
                  <h4>General Admission</h4>
                  <span style="font-size: 0.85rem; color: var(--text-secondary)">Entry only</span>
                </div>
                <div style="font-weight: bold;">${event.price}</div>
              </div>
              <div class="ticket-option">
                <div>
                  <h4>VIP Access</h4>
                  <span style="font-size: 0.85rem; color: var(--text-secondary)">Front row + Drinks</span>
                </div>
                <div style="font-weight: bold;">₹${parseInt(event.price.replace('₹','')) * 2 || 2000}</div>
              </div>
            </div>
            <button class="btn btn-primary" style="width: 100%; font-size: 1.1rem; padding: 12px;" onclick="navigateTo('booking', {eventId: ${event.id}})">Book Now</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Booking logic
state.bookingQty = 1;

function updateBookingQty(change) {
  if (state.bookingQty + change >= 1) {
    state.bookingQty += change;
    renderBookingPage(state.currentEventId);
  }
}

function renderBookingPage(eventId) {
  const event = mockEvents.find(e => e.id === eventId);
  if (!event) return;
  
  const mainArea = document.getElementById('booking-form-area');
  const summaryArea = document.getElementById('booking-summary-area');
  
  const basePrice = parseInt(event.price.replace('₹','')) || 0;
  const subtotal = basePrice * state.bookingQty;
  const fees = Math.round(subtotal * 0.1); // 10% fee
  const total = subtotal + fees;

  mainArea.innerHTML = `
    <div class="booking-section">
      <h2>1. Ticket Details</h2>
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h3>${event.title}</h3>
          <p style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 4px;">General Admission</p>
        </div>
        <div class="qty-control">
          <button class="qty-btn" onclick="updateBookingQty(-1)"><span class="material-symbols-outlined">remove</span></button>
          <span style="font-weight: 600; min-width: 20px; text-align: center;">${state.bookingQty}</span>
          <button class="qty-btn" onclick="updateBookingQty(1)"><span class="material-symbols-outlined">add</span></button>
        </div>
      </div>
    </div>
    <div class="booking-section">
      <h2>2. Attendee Details</h2>
      <div class="input-group">
        <label>Full Name</label>
        <input type="text" class="input-field" placeholder="John Doe">
      </div>
      <div class="input-group">
        <label>Email Address</label>
        <input type="email" class="input-field" placeholder="john@example.com">
      </div>
      <div class="input-group">
        <label>Phone Number</label>
        <input type="tel" class="input-field" placeholder="+91 9876543210">
      </div>
    </div>
    <div class="booking-section">
      <h2>3. Payment Method</h2>
      <div class="payment-options">
        <label class="payment-method selected">
          <input type="radio" name="payment" checked>
          <span class="material-symbols-outlined">credit_card</span>
          Credit / Debit Card
        </label>
        <label class="payment-method">
          <input type="radio" name="payment">
          <span class="material-symbols-outlined">account_balance</span>
          UPI / Net Banking
        </label>
      </div>
    </div>
  `;

  summaryArea.innerHTML = `
    <div class="booking-section summary-card">
      <h2>Booking Summary</h2>
      <img src="${event.image}" alt="${event.title}" style="width: 100%; height: 120px; object-fit: cover; border-radius: var(--radius-sm); margin-bottom: 1rem;">
      <h3 style="font-size: 1.1rem; margin-bottom: 4px;">${event.title}</h3>
      <p style="color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 1.5rem;">${event.date} • ${event.time}</p>
      
      <div class="summary-item">
        <span>${state.bookingQty}x General Admission</span>
        <span>₹${subtotal}</span>
      </div>
      <div class="summary-item">
        <span>Taxes & Fees</span>
        <span>₹${fees}</span>
      </div>
      
      <div class="summary-total">
        <span>Total</span>
        <span>₹${total}</span>
      </div>
      
      <button class="btn btn-primary" style="width: 100%; margin-top: 1.5rem; font-size: 1.1rem; padding: 14px;" onclick="confirmBooking()">Confirm & Pay</button>
    </div>
  `;
}

function confirmBooking() {
  alert('Booking Confirmed! You can view your tickets in the User Dashboard.');
  navigateTo('user-dashboard');
}

// Dashboard logic
function switchUserTab(tabId) {
  // Update buttons
  const eventTarget = window.event ? window.event.currentTarget : null;
  if(eventTarget) {
     document.querySelectorAll('.dashboard-tabs .tab-btn').forEach(btn => btn.classList.remove('active'));
     eventTarget.classList.add('active');
  }
  
  // Update content
  document.getElementById('tab-bookings').classList.remove('active');
  document.getElementById('tab-saved').classList.remove('active');
  document.getElementById(`tab-${tabId}`).classList.add('active');
  
  // populate saved if selected
  if (tabId === 'saved') {
    const savedContainer = document.getElementById('saved-events-grid');
    if (savedContainer && !savedContainer.innerHTML.trim()) {
       const savedEvents = [mockEvents[2], mockEvents[4]];
       savedContainer.innerHTML = savedEvents.map(renderEventCard).join('');
    }
  }
}

function switchOrgTab(tabId, ev) {
  if(ev) {
     document.querySelectorAll('.org-nav-link').forEach(link => link.classList.remove('active'));
     ev.currentTarget.classList.add('active');
  }
  
  document.getElementById('org-tab-events').classList.remove('active');
  document.getElementById('org-tab-create').classList.remove('active');
  document.getElementById(`org-tab-${tabId}`).classList.add('active');
}

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
  renderHome();
  renderListing();
  // Go to home by default
  navigateTo('home');
});
