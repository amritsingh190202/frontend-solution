// ========== Pet Adoption ==========
const petGrid = document.getElementById('pet-grid');
const emptyState = document.getElementById('empty-state');
const resultsBar = document.getElementById('results-bar');
const resetBtn = document.getElementById('reset-filters');

const pets = [
    { id:1, name:'Buddy', species:'dog', breed:'Golden Retriever', age:'young', ageText:'2 years', gender:'Male', status:'available', image:'https://picsum.photos/300/300?random=1' },
    { id:2, name:'Luna', species:'cat', breed:'Persian', age:'baby', ageText:'6 months', gender:'Female', status:'available', image:'https://picsum.photos/300/300?random=2' },
    { id:3, name:'Max', species:'dog', breed:'German Shepherd', age:'adult', ageText:'4 years', gender:'Male', status:'pending', image:'https://picsum.photos/300/300?random=3' },
    { id:4, name:'Tweety', species:'bird', breed:'Cockatiel', age:'young', ageText:'1.5 years', gender:'Male', status:'available', image:'https://picsum.photos/300/300?random=4' },
    { id:5, name:'Coco', species:'rabbit', breed:'Holland Lop', age:'baby', ageText:'4 months', gender:'Female', status:'available', image:'https://picsum.photos/300/300?random=5' },
    { id:6, name:'Charlie', species:'dog', breed:'Beagle', age:'senior', ageText:'9 years', gender:'Male', status:'available', image:'https://picsum.photos/300/300?random=6' },
    { id:7, name:'Whiskers', species:'cat', breed:'Tabby', age:'adult', ageText:'5 years', gender:'Male', status:'adopted', image:'https://picsum.photos/300/300?random=7' },
    { id:8, name:'Daisy', species:'dog', breed:'Poodle Mix', age:'young', ageText:'1.5 years', gender:'Female', status:'available', image:'https://picsum.photos/300/300?random=8' },
    { id:9, name:'Kiwi', species:'bird', breed:'Budgerigar', age:'baby', ageText:'3 months', gender:'Unknown', status:'available', image:'https://picsum.photos/300/300?random=9' },
    { id:10, name:'Oreo', species:'cat', breed:'Tuxedo', age:'young', ageText:'2 years', gender:'Male', status:'pending', image:'https://picsum.photos/300/300?random=10' },
    { id:11, name:'Thumper', species:'rabbit', breed:'Mini Rex', age:'adult', ageText:'3 years', gender:'Male', status:'available', image:'https://picsum.photos/300/300?random=11' },
    { id:12, name:'Bella', species:'dog', breed:'Labrador', age:'baby', ageText:'8 months', gender:'Female', status:'available', image:'https://picsum.photos/300/300?random=12' },
];

const likedPets = new Set();

function getFilters() {
    const species = [...document.querySelectorAll('.species-filter:checked')].map(c => c.value);
    const ages = [...document.querySelectorAll('.age-filter:checked')].map(c => c.value);
    const statuses = [...document.querySelectorAll('.status-filter:checked')].map(c => c.value);
    return { species, ages, statuses };
}

function renderPets() {
    const { species, ages, statuses } = getFilters();
    const filtered = pets.filter(pet =>
        species.includes(pet.species) &&
        ages.includes(pet.age) &&
        statuses.includes(pet.status)
    );

    resultsBar.innerHTML = `Showing <strong>${filtered.length}</strong> of ${pets.length} pets`;

    if (filtered.length === 0) {
        petGrid.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }

    petGrid.style.display = 'grid';
    emptyState.style.display = 'none';

    petGrid.innerHTML = filtered.map((pet, i) => `
        <div class="pet-card" style="animation-delay:${i * 0.05}s">
            <div class="pet-image-wrapper">
                <img src="${pet.image}" alt="${pet.name}" loading="lazy">
                <span class="pet-status ${pet.status}">${pet.status}</span>
                <button class="pet-love ${likedPets.has(pet.id) ? 'liked' : ''}" data-id="${pet.id}">
                    <i class="${likedPets.has(pet.id) ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
            <div class="pet-body">
                <h3>${pet.name}</h3>
                <p class="pet-breed">${pet.breed}</p>
                <div class="pet-meta">
                    <span class="pet-meta-item"><i class="fas fa-birthday-cake"></i>${pet.ageText}</span>
                    <span class="pet-meta-item"><i class="fas fa-venus-mars"></i>${pet.gender}</span>
                    <span class="pet-meta-item"><i class="fas fa-paw"></i>${pet.species}</span>
                </div>
            </div>
        </div>
    `).join('');

    // Like buttons
    document.querySelectorAll('.pet-love').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            if (likedPets.has(id)) likedPets.delete(id);
            else likedPets.add(id);
            btn.classList.toggle('liked');
            const icon = btn.querySelector('i');
            icon.className = likedPets.has(id) ? 'fas fa-heart' : 'far fa-heart';
            // Pop animation
            btn.style.transform = 'scale(1.3)';
            setTimeout(() => btn.style.transform = '', 200);
        });
    });
}

// Filter change listeners
document.querySelectorAll('.species-filter, .age-filter, .status-filter').forEach(cb => {
    cb.addEventListener('change', renderPets);
});

// Reset
resetBtn.addEventListener('click', () => {
    document.querySelectorAll('.species-filter, .age-filter, .status-filter').forEach(cb => cb.checked = true);
    document.querySelector('.status-filter[value="adopted"]').checked = false;
    renderPets();
});

renderPets();
