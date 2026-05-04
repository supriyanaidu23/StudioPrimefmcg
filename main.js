document.addEventListener('DOMContentLoaded', () => {
    renderClients();
    renderServices();
    renderGallery();
    renderSolutions();
    renderSolutions();
    // initServiceTabs(); // Removed as it was undefined
});

function renderClients() {
    const container = document.querySelector('.client-grid');
    if (!container) return;
    homeData.clients.logos.forEach(client => {
        const img = document.createElement('img');
        img.src = client.image;
        img.alt = client.name;
        img.className = 'client-logo';
        container.appendChild(img);
    });
}

function renderServices() {
    // Desktop Tabs
    const tabsContainer = document.querySelector('.services-tabs');
    if (!tabsContainer) return;

    const firstService = homeData.services.items[0];

    // Initial Active Service Render
    updateActiveService(firstService);

    homeData.services.items.forEach(service => {
        const tab = document.createElement('div');
        tab.className = `service-tab-item ${service.id === firstService.id ? 'active' : ''}`;
        tab.dataset.id = service.id;

        tab.innerHTML = `
            <button class="service-tab-btn" onclick="handleTabClick('${service.id}')">
                <span>${service.name}</span>
                <i data-lucide="chevron-right"></i>
            </button>
        `;
        tabsContainer.appendChild(tab);
    });

    // Mobile Accordion
    const accordionContainer = document.querySelector('.services-accordion');
    homeData.services.items.forEach(service => {
        const item = document.createElement('div');
        item.className = 'service-tab-item'; // repurpose style
        item.innerHTML = `
            <button class="service-tab-btn" onclick="toggleAccordion(this)">
                <span>${service.name}</span>
                <i data-lucide="chevron-down"></i>
            </button>
            <div class="accordion-content" style="display:none;">
                <img src="${service.image}" style="width:100%; border-radius:8px; margin-bottom:1rem;">
                <p>${service.description}</p>
            </div>
        `;
        accordionContainer.appendChild(item);
    });
}

function handleTabClick(id) {
    // Update Tabs UI
    document.querySelectorAll('.service-tab-item').forEach(tab => {
        if (tab.dataset.id === id) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });

    // Update Content
    const service = homeData.services.items.find(s => s.id === id);
    if (service) updateActiveService(service);
}

function updateActiveService(service) {
    const img = document.getElementById('service-active-img');
    const desc = document.getElementById('service-active-desc');

    // Remove animation classes to reset state
    img.classList.remove('content-visible');
    desc.classList.remove('content-visible');

    // Force Reflow to restart animation
    void img.offsetWidth;

    // Immediate Content Swap (No waiting)
    img.src = service.image;
    desc.textContent = service.description;

    // Add animation class to fade in gently
    img.classList.add('content-visible');
    desc.classList.add('content-visible');
}

function toggleAccordion(btn) {
    const parent = btn.parentElement;
    const content = btn.nextElementSibling;
    const isVisible = content.style.display === 'block';

    // Close all others
    document.querySelectorAll('.services-accordion .service-tab-item').forEach(item => {
        item.classList.remove('active');
        const c = item.querySelector('.accordion-content');
        if (c) c.style.display = 'none';

        // Reset icon
        const icon = item.querySelector('[data-lucide="chevron-down"]') || item.querySelector('.lucide-chevron-down');
        if (icon) icon.style.transform = 'rotate(0deg)';
    });

    if (!isVisible) {
        content.style.display = 'block';
        parent.classList.add('active');

        // Rotate icon
        const icon = btn.querySelector('[data-lucide="chevron-down"]') || btn.querySelector('.lucide-chevron-down');
        if (icon) {
            icon.style.transition = 'transform 0.3s';
            icon.style.transform = 'rotate(180deg)';
        }
    }
}

function renderGallery() {
    const container = document.querySelector('.gallery-grid');
    if (!container) return;

    // Determine if we are on the homepage or gallery page
    // Robust detection using body class instead of URL path
    const isGalleryPage = document.body.classList.contains('gallery-page');
    const itemsToRender = isGalleryPage ? homeData.gallery.items : homeData.gallery.items.slice(0, 6);

    itemsToRender.forEach(item => {
        const div = document.createElement('div');
        div.className = 'gallery-card'; // Changed from 'gallery-item'

        // Check for local video override (e.g. L'Oreal)
        if (item.localVideo) {
            div.onclick = () => openModal(item.localVideo, true);
        } else {
            // Default to new tab for YouTube to avoid Error 153
            div.onclick = () => window.open(`https://www.youtube.com/watch?v=${item.videoId}`, '_blank');
        }


        // Handle optional fields safely
        const role = item.role || item.category;
        const desc = item.description || "A showcase of our premium production quality.";
        const tags = item.tags || [item.category];
        const tagsHtml = tags.map(tag => `<span class="gallery-tag">${tag}</span>`).join('');

        div.innerHTML = `
            <div class="gallery-thumb">
                <img src="${item.image}" alt="${item.label}">
                <div class="play-overlay">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polygon points="10 8 16 12 10 16 10 8"></polygon>
                    </svg>
                </div>
            </div>
            <div class="gallery-info">
                <div class="gallery-header">
                    <h3 class="gallery-title">${item.label}</h3>
                    <span class="gallery-role">${role}</span>
                </div>
                <div class="gallery-tags">
                    ${tagsHtml}
                </div>
                <p class="gallery-desc">${desc}</p>
            </div>
        `;
        container.appendChild(div);
    });
}

function renderSolutions() {
    const row1 = document.getElementById('slider-row-1');
    const row2 = document.getElementById('slider-row-2');
    if (!row1 || !row2) return;

    // Clear existing content to prevent duplication on re-renders
    row1.innerHTML = '';
    if (row2) {
        row2.innerHTML = '';
        row2.style.display = 'none';
    }

    // Combine into one unique list for static display
    const allTags = [...new Set(homeData.solutions.pills)];

    // Render duplicates logic is REMOVED. Just render one set.
    allTags.forEach(text => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = text;
        row1.appendChild(span);
    });

    // Hide second row entirely
    if (row2) row2.style.display = 'none';
}



function renderTeam() {
    const container = document.getElementById('team-grid');
    if (!container || !homeData.team) return;

    homeData.team.members.forEach(member => {
        const div = document.createElement('div');
        div.className = 'team-card';
        div.innerHTML = `
            <img src="${member.image}" alt="${member.name}" class="team-img">
            <div class="team-name">${member.name}</div>
            <div class="team-role">${member.role}</div>
        `;
        container.appendChild(div);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Other init logic is handled by script placement at end of body
    // but we can call our safe render functions here or immediately
    renderTeam();
});

// Run immediate renderers (legacy structure support)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderTeam);
} else {
    renderTeam();
}


// Make functions global for onclick events
window.handleTabClick = handleTabClick;
window.toggleAccordion = toggleAccordion;

// Mobile Menu Toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');

    // Prevent scrolling when menu is open
    if (menu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

/* Video Modal Logic */
function openModal(source, isLocal = false) {
    const modal = document.getElementById('videoModal');
    // We target the wrapper to inject content dynamically
    const wrapper = modal.querySelector('.video-wrapper');

    if (isLocal) {
        // Local Video Injection
        wrapper.innerHTML = `
            <video controls autoplay playsinline style="position: absolute; top:0; left:0; width:100%; height:100%; object-fit:cover;">
                <source src="${source}" type="video/mp4">
                Your browser does not support the video tag.
            </video>
        `;
    } else {
        // YouTube Injection (Fallback if needed later)
        const origin = window.location.origin;
        wrapper.innerHTML = `
            <iframe src="https://www.youtube-nocookie.com/embed/${source}?autoplay=1&rel=0&modestbranding=1&origin=${origin}" 
            title="YouTube video player" frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowfullscreen 
            style="position: absolute; top:0; left:0; width:100%; height:100%;"></iframe>
        `;
    }

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('videoModal');
    const wrapper = modal.querySelector('.video-wrapper');

    // Hide modal
    modal.classList.remove('active');

    // Clear content to stop video
    setTimeout(() => {
        wrapper.innerHTML = '';
    }, 300); // Wait for fade out

    // Restore body scroll
    document.body.style.overflow = '';
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// Make global
window.openModal = openModal;
window.closeModal = closeModal;
window.toggleMobileMenu = toggleMobileMenu;
