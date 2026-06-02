document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    const categoryButtons = document.querySelectorAll('.category-btn');
    const toolCards = document.querySelectorAll('.tool-card');

    // 1. Search Functionality (Instant Filter)
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            filterTools(query, getActiveCategory());
        });

        // Add keyboard shortcut: '/' to focus search input
        document.addEventListener('keydown', (e) => {
            if (e.key === '/' && document.activeElement !== searchInput) {
                e.preventDefault();
                searchInput.focus();
            }
        });
    }

    // 2. Category Filtering Functionality
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const category = button.getAttribute('data-category');
            const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
            filterTools(query, category);
        });
    });

    // Helper: Get currently active category string
    function getActiveCategory() {
        const activeBtn = document.querySelector('.category-btn.active');
        return activeBtn ? activeBtn.getAttribute('data-category') : 'all';
    }

    // Main Filter Engine (SEO friendly since content exists in DOM initially)
    function filterTools(query, category) {
        let visibleCount = 0;
        
        toolCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const desc = card.querySelector('p').textContent.toLowerCase();
            const tags = card.querySelector('.tool-tag').textContent.toLowerCase();
            const cardCategory = card.getAttribute('data-category');
            
            const matchesSearch = title.includes(query) || desc.includes(query) || tags.includes(query);
            const matchesCategory = category === 'all' || cardCategory === category;
            
            if (matchesSearch && matchesCategory) {
                card.style.display = 'flex';
                // Trigger smooth micro-animation
                card.style.opacity = '0';
                card.style.transform = 'translateY(8px)';
                setTimeout(() => {
                    card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Handle "No tools found" state elegantly
        let noResultsMsg = document.getElementById('no-results-message');
        if (visibleCount === 0) {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.id = 'no-results-message';
                noResultsMsg.style.textAlign = 'center';
                noResultsMsg.style.padding = '4rem 0';
                noResultsMsg.style.color = 'hsl(var(--text-muted))';
                noResultsMsg.style.gridColumn = '1 / -1';
                noResultsMsg.innerHTML = `
                    <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
                    <h3>未找到相关工具</h3>
                    <p style="margin-top: 0.5rem;">换个关键词或分类试试吧</p>
                `;
                document.querySelector('.tools-grid').appendChild(noResultsMsg);
            }
        } else if (noResultsMsg) {
            noResultsMsg.remove();
        }
    }
});
