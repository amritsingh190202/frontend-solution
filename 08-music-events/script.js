// ========== Music Events JavaScript ==========
const eventsGrid = document.getElementById('events-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const dateFilter = document.getElementById('date-filter');
const modal = document.getElementById('event-modal');
const modalContent = document.getElementById('modal-content');
const modalBackdrop = document.getElementById('modal-backdrop');

// ===== Event Data =====
const events = [
    { id:1, title:"Neon Pulse Festival", artist:"DJ Aurora & The Synthwave Collective", category:"electronic", date:"2026-06-15", venue:"Metro Arena", city:"New York", time:"8:00 PM", price:75, status:"available", image:"https://picsum.photos/400/250?random=1", description:"An electrifying night of synthwave, house, and techno music featuring top DJs from around the world." },
    { id:2, title:"Blues & Bourbon Night", artist:"The Mississippi Delta Band", category:"jazz", date:"2026-06-20", venue:"The Blue Note", city:"Chicago", time:"9:00 PM", price:45, status:"available", image:"https://picsum.photos/400/250?random=2", description:"Soulful blues and smooth jazz accompanied by premium bourbon tastings in an intimate club setting." },
    { id:3, title:"Thunder Rock Arena", artist:"Steel Phoenix", category:"rock", date:"2026-06-28", venue:"Sunset Stadium", city:"Los Angeles", time:"7:30 PM", price:120, status:"limited", image:"https://picsum.photos/400/250?random=3", description:"The legendary Steel Phoenix returns with their 'Resurrection Tour' — expect pyrotechnics and face-melting guitar solos." },
    { id:4, title:"Pop Stars Live", artist:"Luna Ray", category:"pop", date:"2026-07-05", venue:"Madison Square Garden", city:"New York", time:"7:00 PM", price:95, status:"available", image:"https://picsum.photos/400/250?random=4", description:"Chart-topping pop sensation Luna Ray performs her biggest hits with a spectacular stage production." },
    { id:5, title:"Philharmonic Under Stars", artist:"Vienna Chamber Orchestra", category:"classical", date:"2026-07-12", venue:"Central Park", city:"New York", time:"6:30 PM", price:60, status:"available", image:"https://picsum.photos/400/250?random=5", description:"An enchanting evening of Mozart and Beethoven performed under the open sky in Central Park." },
    { id:6, title:"Midnight Rave", artist:"DJ Cosmos", category:"electronic", date:"2026-07-18", venue:"Underground Club", city:"Miami", time:"11:00 PM", price:55, status:"limited", image:"https://picsum.photos/400/250?random=6", description:"Deep house and techno beats in Miami's most exclusive underground venue. Dress code: futuristic." },
    { id:7, title:"Acoustic Sunset Session", artist:"Ember Folk Trio", category:"rock", date:"2026-07-22", venue:"Rooftop Garden", city:"San Francisco", time:"5:00 PM", price:35, status:"available", image:"https://picsum.photos/400/250?random=7", description:"Intimate acoustic folk-rock performance on a scenic rooftop overlooking the Golden Gate Bridge." },
    { id:8, title:"Jazz Under Moonlight", artist:"The Velvet Keys", category:"jazz", date:"2026-08-03", venue:"Harbor Jazz Club", city:"Boston", time:"8:30 PM", price:50, status:"sold-out", image:"https://picsum.photos/400/250?random=8", description:"Smooth jazz quartet playing standards and originals in Boston's premier waterfront jazz venue." },
    { id:9, title:"Summer Pop Fest", artist:"Multiple Artists", category:"pop", date:"2026-08-10", venue:"Coachella Grounds", city:"Indio, CA", time:"12:00 PM", price:200, status:"limited", image:"https://picsum.photos/400/250?random=9", description:"Three-day pop music festival featuring 20+ artists, food trucks, and interactive art installations." },
    { id:10, title:"Symphony of Light", artist:"London Symphony Orchestra", category:"classical", date:"2026-08-20", venue:"Carnegie Hall", city:"New York", time:"7:00 PM", price:85, status:"available", image:"https://picsum.photos/400/250?random=10", description:"The renowned London Symphony Orchestra performs Tchaikovsky's complete ballet suites." }
];

// ===== Render Events =====
function renderEvents(filteredEvents) {
    if (filteredEvents.length === 0) {
        eventsGrid.innerHTML = '<div class="no-events"><i class="fas fa-calendar-times"></i><p>No events match your filters</p></div>';
        return;
    }
    eventsGrid.innerHTML = filteredEvents.map((event, i) => {
        const d = new Date(event.date);
        const month = d.toLocaleString('en', { month: 'short' }).toUpperCase();
        const day = d.getDate();
        return `
        <div class="event-card" data-id="${event.id}" style="animation-delay:${i * 0.05}s">
            <div class="card-image">
                <img src="${event.image}" alt="${event.title}" loading="lazy">
                <div class="card-date-badge">
                    <span class="month">${month}</span>
                    <span class="day">${day}</span>
                </div>
                <span class="card-category">${event.category}</span>
            </div>
            <div class="card-body">
                <h3>${event.title}</h3>
                <p class="card-artist">${event.artist}</p>
                <div class="card-details">
                    <span class="card-detail"><i class="fas fa-map-marker-alt"></i>${event.venue}, ${event.city}</span>
                    <span class="card-detail"><i class="fas fa-clock"></i>${event.time}</span>
                </div>
                <div class="card-footer">
                    <span class="card-price">$${event.price}</span>
                    <span class="ticket-status ${event.status}">${event.status === 'sold-out' ? 'Sold Out' : event.status === 'limited' ? 'Limited' : 'Available'}</span>
                </div>
            </div>
        </div>`;
    }).join('');

    // Add click listeners
    document.querySelectorAll('.event-card').forEach(card => {
        card.addEventListener('click', () => openModal(parseInt(card.dataset.id)));
    });
}

// ===== Filter Events =====
function getFilteredEvents() {
    const category = document.querySelector('.filter-btn.active').dataset.category;
    const dateRange = dateFilter.value;
    const now = new Date();

    return events.filter(event => {
        if (category !== 'all' && event.category !== category) return false;
        const eventDate = new Date(event.date);
        if (dateRange === 'this-week') {
            const weekEnd = new Date(now);
            weekEnd.setDate(weekEnd.getDate() + 7);
            return eventDate >= now && eventDate <= weekEnd;
        }
        if (dateRange === 'this-month') return eventDate.getMonth() === now.getMonth() && eventDate.getFullYear() === now.getFullYear();
        if (dateRange === 'next-month') {
            const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
            return eventDate.getMonth() === next.getMonth() && eventDate.getFullYear() === next.getFullYear();
        }
        return true;
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderEvents(getFilteredEvents());
    });
});

dateFilter.addEventListener('change', () => renderEvents(getFilteredEvents()));

// ===== Modal =====
function openModal(id) {
    const event = events.find(e => e.id === id);
    if (!event) return;
    const d = new Date(event.date);
    modalContent.innerHTML = `
        <img src="${event.image.replace('400/250','800/400')}" alt="${event.title}" class="modal-image">
        <div class="modal-body">
            <h2>${event.title}</h2>
            <p class="modal-artist">${event.artist}</p>
            <div class="modal-info">
                <div class="modal-info-item"><div class="label">Date</div><div class="value">${d.toLocaleDateString('en',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</div></div>
                <div class="modal-info-item"><div class="label">Time</div><div class="value">${event.time}</div></div>
                <div class="modal-info-item"><div class="label">Venue</div><div class="value">${event.venue}</div></div>
                <div class="modal-info-item"><div class="label">Location</div><div class="value">${event.city}</div></div>
            </div>
            <p class="modal-description">${event.description}</p>
            <div class="modal-actions">
                <button class="btn-buy" ${event.status==='sold-out'?'disabled style="opacity:0.5;cursor:not-allowed"':''}>${event.status==='sold-out'?'Sold Out':'Buy Tickets — $'+event.price}</button>
                <button class="btn-close-modal" onclick="closeModal()">Close</button>
            </div>
        </div>`;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Initial render
renderEvents(events);
