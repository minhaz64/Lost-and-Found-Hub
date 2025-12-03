// Main JavaScript for Lost & Found Hub

// Mobile menu toggle
document.getElementById('mobileMenuBtn')?.addEventListener('click', function() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('hidden');
});

// Animate statistics counter
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// Initialize counters when in viewport
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseInt(counter.getAttribute('data-count'));
            animateCounter(counter, target);
            observer.unobserve(counter);
        }
    });
}, observerOptions);

// Observe all stat counters
document.querySelectorAll('[data-count]').forEach(counter => {
    observer.observe(counter);
});

// Fetch and display recent items on homepage
async function loadRecentItems() {
    const container = document.getElementById('recentItemsContainer');
    if (!container) return;

    try {
        const response = await fetch('php/get-items.php?type=all&limit=6');
        const data = await response.json();

        if (data.success && data.items.length > 0) {
            container.innerHTML = '';
            
            data.items.slice(0, 6).forEach((item, index) => {
                const card = createItemCard(item);
                container.appendChild(card);
                
                // Animate card appearance
                setTimeout(() => {
                    card.classList.add('fade-in');
                }, index * 100);
            });
        } else {
            container.innerHTML = '<div class="col-span-3 text-center text-gray-500 dark:text-gray-400">No items found yet</div>';
        }
    } catch (error) {
        console.error('Error loading recent items:', error);
        container.innerHTML = '<div class="col-span-3 text-center text-red-500">Failed to load items</div>';
    }
}

// Create item card
function createItemCard(item) {
    const card = document.createElement('div');
    card.className = 'bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 opacity-0';
    
    const typeColor = item.type === 'lost' 
        ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' 
        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    
    const statusBadge = item.status === 'returned' 
        ? '<span class="bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 px-2 py-1 rounded-full text-xs font-semibold uppercase ml-2">Returned</span>'
        : '';
    
    card.innerHTML = `
        ${item.image_path ? `
            <img src="${item.image_path}" alt="${item.item_name}" class="w-full h-48 object-cover">
        ` : `
            <div class="w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
                <svg class="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
            </div>
        `}
        <div class="p-6">
            <div class="flex items-center mb-3">
                <span class="${typeColor} px-3 py-1 rounded-full text-xs font-semibold uppercase">${item.type}</span>
                ${statusBadge}
            </div>
            
            <h3 class="text-xl font-bold text-gray-800 dark:text-white mb-2">${item.item_name}</h3>
            <p class="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">${item.description}</p>
            
            <div class="space-y-2 text-sm">
                <div class="flex items-center text-gray-600 dark:text-gray-400">
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    <span>${item.location}</span>
                </div>
                
                <div class="flex items-center text-gray-600 dark:text-gray-400">
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                    <span>${new Date(item.date).toLocaleDateString()}</span>
                </div>
            </div>
        </div>
    `;
    
    // Store item in recently viewed
    card.addEventListener('click', () => {
        storeRecentlyViewed(item);
    });
    
    return card;
}

// Store recently viewed items
function storeRecentlyViewed(item) {
    let recentItems = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    
    // Remove if already exists
    recentItems = recentItems.filter(i => i.id !== item.id || i.type !== item.type);
    
    // Add to beginning
    recentItems.unshift({
        id: item.id,
        type: item.type,
        item_name: item.item_name,
        viewedAt: new Date().toISOString()
    });
    
    // Keep only last 10
    recentItems = recentItems.slice(0, 10);
    
    localStorage.setItem('recentlyViewed', JSON.stringify(recentItems));
}

// Smooth scroll animation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Load recent items on homepage
if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
    loadRecentItems();
}

// Button hover animation
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05) translateY(-2px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) translateY(0)';
    });
});