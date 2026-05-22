// ====== GX STORE - JavaScript ======
document.addEventListener('DOMContentLoaded', function() {
    
    // ====== STATE ======
    let currentTheme = localStorage.getItem('gxstore_theme') || 'light';

    // ====== DOM ELEMENTS ======
    const pageLoader = document.getElementById('pageLoader');
    const promoPopup = document.getElementById('popupClose');
    const promoPopupEl = document.getElementById('promoPopup');
    const menuToggle = document.getElementById('menuToggle');
    const headerLinks = document.getElementById('headerLinks');
    const themeToggle = document.getElementById('themeToggle');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const cartBtn = document.getElementById('cartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.getElementById('closeCart');
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const wishlistBtn = document.getElementById('wishlistBtn');
    const wishlistSidebar = document.getElementById('wishlistSidebar');
    const closeWishlist = document.getElementById('closeWishlist');
    const wishlistItems = document.getElementById('wishlistItems');
    const wishlistCount = document.getElementById('wishlistCount');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const searchResult = document.getElementById('searchResult');
    const footerYear = document.getElementById('footerYear');
    const headerContainer = document.querySelector('.headerContainer');
    const toastContainer = document.getElementById('toastContainer');

    // Filter elements
    const filterGenre = document.getElementById('filterGenre');
    const filterPrice = document.getElementById('filterPrice');
    const filterRating = document.getElementById('filterRating');
    const sortBy = document.getElementById('sortBy');
    const applyFiltersBtn = document.getElementById('applyFiltersBtn');

    // ====== INITIALIZATION ======
    function init() {
        // Set theme
        document.documentElement.setAttribute('data-theme', currentTheme);
        
        // Set footer year
        if (footerYear) {
            footerYear.textContent = new Date().getFullYear();
        }
        
        // Hide loader - only show once per session
        if (!sessionStorage.getItem('gxstore_loader_shown')) {
            setTimeout(function() {
                if (pageLoader) {
                    pageLoader.classList.add('hidden');
                }
                sessionStorage.setItem('gxstore_loader_shown', 'true');
            }, 2000);
        } else {
            // Already shown in this session, hide immediately
            if (pageLoader) {
                pageLoader.classList.add('hidden');
            }
        }
        
        // Show promo popup only ONCE per session
        if (!hasSeenPopup()) {
            setTimeout(function() {
                if (promoPopupEl) {
                    promoPopupEl.classList.add('active');
                }
            }, 2500);
        }
        
        // Render sections
        renderTrendingGames();
        renderDeals();
        renderComingSoon();
        renderMostPlayed();
        renderCategories();
        renderBlog();
        
        // Update counts
        updateCartCount();
        updateWishlistCount();
        updateCartUI();
        updateWishlistUI();
        
        // Initialize countdown
        initCountdown();
        
        // Initialize scroll animations
        initScrollAnimations();
        
        // Initialize parallax
        initParallax();
        
        // Apply filters on home page - redirect to shop
        if (applyFiltersBtn) {
            applyFiltersBtn.addEventListener('click', function() {
                const genre = filterGenre ? filterGenre.value : 'all';
                const price = filterPrice ? filterPrice.value : 'all';
                const rating = filterRating ? filterRating.value : 'all';
                const sort = sortBy ? sortBy.value : 'popular';
                let url = 'pages/shop.html?';
                if (genre !== 'all') url += 'genre=' + genre + '&';
                if (price !== 'all') url += 'price=' + price + '&';
                if (rating !== 'all') url += 'rating=' + rating + '&';
                if (sort !== 'popular') url += 'sort=' + sort + '&';
                window.location.href = url.replace(/&$/, '');
            });
        }
        
        // Initialize event listeners
        initEventListeners();
    }

    // ====== EVENT LISTENERS ======
    function initEventListeners() {
        // Mobile menu toggle
        if (menuToggle) {
            menuToggle.addEventListener('click', function() {
                this.classList.toggle('active');
                headerLinks.classList.toggle('active');
            });
        }
        
        // Theme toggle
        if (themeToggle) {
            themeToggle.addEventListener('click', toggleTheme);
        }
        
        // Popup close
        if (promoPopup) {
            promoPopup.addEventListener('click', function() {
                promoPopupEl.classList.remove('active');
                markPopupSeen();
            });
        }
        
        // Close popup on outside click
        if (promoPopupEl) {
            promoPopupEl.addEventListener('click', function(e) {
                if (e.target === promoPopupEl) {
                    promoPopupEl.classList.remove('active');
                    markPopupSeen();
                }
            });
        }
        
        // Copy promo code
        const copyCode = document.getElementById('copyCode');
        if (copyCode) {
            copyCode.addEventListener('click', function() {
                navigator.clipboard.writeText('WELCOME20');
                this.textContent = 'Copied!';
                setTimeout(function() {
                    copyCode.textContent = 'Copy';
                }, 2000);
            });
        }
        
        // Cart sidebar
        if (cartBtn) {
            cartBtn.addEventListener('click', function() {
                cartSidebar.classList.toggle('active');
            });
        }
        
        if (closeCart) {
            closeCart.addEventListener('click', function() {
                cartSidebar.classList.remove('active');
            });
        }
        
        // Wishlist sidebar
        if (wishlistBtn) {
            wishlistBtn.addEventListener('click', function() {
                wishlistSidebar.classList.toggle('active');
            });
        }
        
        if (closeWishlist) {
            closeWishlist.addEventListener('click', function() {
                wishlistSidebar.classList.remove('active');
            });
        }
        
        // Checkout button
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', function() {
                const cart = getCart();
                if (cart.length === 0) {
                    showToast('Your cart is empty!', 'error');
                    return;
                }
                window.location.href = 'pages/checkout.html';
            });
        }
        
        // View All buttons
        const viewAllTrending = document.getElementById('viewAllTrending');
        if (viewAllTrending) {
            viewAllTrending.addEventListener('click', function() {
                window.location.href = 'pages/shop.html';
            });
        }
        
        const viewAllMost = document.getElementById('viewAllMost');
        if (viewAllMost) {
            viewAllMost.addEventListener('click', function() {
                window.location.href = 'pages/shop.html';
            });
        }
        
        // Search button → go to shop with query
        if (searchBtn && searchInput) {
            searchBtn.addEventListener('click', function() {
                const q = searchInput.value.trim();
                if (q) window.location.href = 'pages/shop.html?q=' + encodeURIComponent(q);
                else performSearch();
            });
        }
        
        // Modal close
        if (modalClose) {
            modalClose.addEventListener('click', function() {
                modalOverlay.classList.remove('active');
            });
        }
        
        if (modalOverlay) {
            modalOverlay.addEventListener('click', function(e) {
                if (e.target === modalOverlay) {
                    modalOverlay.classList.remove('active');
                }
            });
        }
    }
    
    // ====== SEARCH DROPDOWN ======
    const searchDropdown = document.getElementById('searchDropdown');
    let dropdownFocusIndex = -1;

    function highlight(text, query) {
        if (!query) return text;
        const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return text.replace(new RegExp('(' + escaped + ')', 'gi'), '<span class="searchHighlight">$1</span>');
    }

    function openDropdown(results, query) {
        if (!searchDropdown) return;
        dropdownFocusIndex = -1;

        if (!query) {
            closeDropdown();
            return;
        }

        if (results.length === 0) {
            searchDropdown.innerHTML =
                '<div class="searchDropEmpty">' +
                    '<span class="emptyIcon">🔍</span>' +
                    '<p>No results for "<strong>' + query + '</strong>"</p>' +
                    '<small>Try a different game name or genre</small>' +
                '</div>';
            searchDropdown.classList.add('open');
            if (searchResult) {
                searchResult.innerHTML = '✗ No games found for "<strong>' + query + '</strong>"';
                searchResult.className = 'searchResult noResultsText';
            }
            return;
        }

        const shown = results.slice(0, 8);
        const itemsHtml = shown.map(function(game, i) {
            const price = game.price === 0
                ? '<span class="searchDropItemPrice free">Free</span>'
                : '<span class="searchDropItemPrice">$' + game.price.toFixed(2) + '</span>';
            return '<div class="searchDropItem" data-index="' + i + '" data-id="' + game.id + '">' +
                '<img src="' + game.image + '" alt="' + game.name + '" onerror="handleImageError(this)">' +
                '<div class="searchDropItemInfo">' +
                    '<h4>' + highlight(game.name, query) + '</h4>' +
                    '<span>' + game.category + ' · ' + game.platform + '</span>' +
                '</div>' +
                price +
            '</div>';
        }).join('');

        const footerHtml = results.length > 0
            ? '<div class="searchDropFooter"><a href="pages/shop.html?q=' + encodeURIComponent(query) + '">View all ' + results.length + ' result' + (results.length > 1 ? 's' : '') + ' →</a></div>'
            : '';

        searchDropdown.innerHTML =
            '<div class="searchDropHeader">🎮 ' + results.length + ' game' + (results.length > 1 ? 's' : '') + ' found</div>' +
            itemsHtml +
            footerHtml;

        searchDropdown.classList.add('open');

        // Click on item → go to game page
        searchDropdown.querySelectorAll('.searchDropItem').forEach(function(item) {
            item.addEventListener('mousedown', function(e) {
                e.preventDefault();
                const id = this.dataset.id;
                window.location.href = 'pages/game.html?id=' + id;
            });
        });

        if (searchResult) {
            const names = shown.slice(0, 3).map(function(g) { return g.name; }).join(', ');
            const more = results.length > 3 ? ' +' + (results.length - 3) + ' more' : '';
            searchResult.innerHTML = '✓ Found <strong>' + results.length + '</strong> game' + (results.length > 1 ? 's' : '') + ': ' + names + more;
            searchResult.className = 'searchResult hasResults';
        }
    }

    function closeDropdown() {
        if (searchDropdown) searchDropdown.classList.remove('open');
        dropdownFocusIndex = -1;
    }

    function performSearch() {
        const query = searchInput.value.trim();
        const q = query.toLowerCase();
        if (!q) {
            closeDropdown();
            if (searchResult) { searchResult.textContent = ''; searchResult.className = 'searchResult'; }
            return;
        }
        const results = gamesData.filter(function(game) {
            return game.name.toLowerCase().includes(q) ||
                   game.category.toLowerCase().includes(q) ||
                   game.developer.toLowerCase().includes(q);
        });
        openDropdown(results, query);
    }

    // Live search on every keystroke
    if (searchInput) {
        searchInput.addEventListener('input', performSearch);

        // Keyboard navigation
        searchInput.addEventListener('keydown', function(e) {
            const items = searchDropdown ? searchDropdown.querySelectorAll('.searchDropItem') : [];
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                dropdownFocusIndex = Math.min(dropdownFocusIndex + 1, items.length - 1);
                items.forEach(function(el, i) { el.classList.toggle('focused', i === dropdownFocusIndex); });
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                dropdownFocusIndex = Math.max(dropdownFocusIndex - 1, -1);
                items.forEach(function(el, i) { el.classList.toggle('focused', i === dropdownFocusIndex); });
            } else if (e.key === 'Enter') {
                if (dropdownFocusIndex >= 0 && items[dropdownFocusIndex]) {
                    e.preventDefault();
                    window.location.href = 'pages/game.html?id=' + items[dropdownFocusIndex].dataset.id;
                } else {
                    const q = searchInput.value.trim();
                    if (q) window.location.href = 'pages/shop.html?q=' + encodeURIComponent(q);
                }
            } else if (e.key === 'Escape') {
                closeDropdown();
            }
        });

        searchInput.addEventListener('focus', function() {
            if (this.value.trim()) performSearch();
        });

        document.addEventListener('click', function(e) {
            if (!e.target.closest('.searchBarWrapper')) closeDropdown();
        });
    }

    // ====== RENDER FUNCTIONS ======
    function renderTrendingGames() {
        const container = document.getElementById('trendingCard');
        if (!container) return;
        
        // Get top rated games for trending
        const trendingGames = gamesData.slice().sort(function(a, b) { return b.rating - a.rating; }).slice(0, 8);
        
        container.innerHTML = trendingGames.map(function(game) {
            const isInWishlistResult = isInWishlist(game.id);
            const stars = renderStars(game.rating);
            const priceDisplay = game.price === 0 ? '<span style="color: var(--success-color);">Free to Play</span>' : '$' + game.price.toFixed(2);
            
            return '<div class="card" data-id="' + game.id + '">' +
                '<button class="cardWishlist ' + (isInWishlistResult ? 'active' : '') + '" data-id="' + game.id + '" title="Add to Wishlist">' +
                    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
                        '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>' +
                    '</svg>' +
                '</button>' +
                '<span class="platformBadge">' + game.platform + '</span>' +
                '<img src="' + game.image + '" alt="' + game.name + '" onerror="handleImageError(this)">' +
                '<div class="cardInfo">' +
                    '<div class="cardName">' +
                        '<p>' + game.category + '</p>' +
                        '<h3>' + game.name + '</h3>' +
                        '<div class="cardRating">' +
                            '<span class="stars">' + stars + '</span>' +
                            '<span>(' + game.rating + ')</span>' +
                        '</div>' +
                        '<p class="cardPrice">' + priceDisplay + '</p>' +
                    '</div>' +
                '</div>' +
                '<div class="cardActions">' +
                    '<button class="btn addToCartBtn" data-id="' + game.id + '">' + (game.price === 0 ? 'Get Now' : 'Add to Cart') + '</button>' +
                '</div>' +
            '</div>';
        }).join('');
        
        attachCardEvents();
    }

    function renderDeals() {
        const container = document.getElementById('dealsCards');
        if (!container) return;
        
        container.innerHTML = dealsData.map(function(deal) {
            return '<div class="dealCard" data-id="' + deal.id + '">' +
                '<span class="discountBadge">-' + deal.discount + '%</span>' +
                '<span class="platformBadge">' + deal.platform + '</span>' +
                '<img src="' + deal.image + '" alt="' + deal.name + '" onerror="handleImageError(this)">' +
                '<div class="dealCardInfo">' +
                    '<h3>' + deal.name + '</h3>' +
                    '<div class="prices">' +
                        '<span class="originalPrice">$' + deal.originalPrice.toFixed(2) + '</span>' +
                        '<span class="salePrice">$' + deal.salePrice.toFixed(2) + '</span>' +
                    '</div>' +
                    '<div class="dealCardActions">' +
                        '<button class="btn addToCartBtn" data-id="deal-' + deal.id + '" data-price="' + deal.salePrice + '" data-name="' + deal.name + '" data-image="' + deal.image + '">Add to Cart</button>' +
                    '</div>' +
                '</div>' +
            '</div>';
        }).join('');
        
        attachDealEvents();
    }

    function renderComingSoon() {
        const container = document.getElementById('comingSoonCards');
        if (!container) return;
        
        container.innerHTML = comingSoonData.map(function(game) {
            const releaseDate = new Date(game.releaseDate);
            const formattedDate = releaseDate.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
            
            return '<div class="comingSoonCard">' +
                '<span class="comingSoonBadge">Coming Soon</span>' +
                '<span class="platformBadge">' + game.platform + '</span>' +
                '<img src="' + game.image + '" alt="' + game.name + '" onerror="handleImageError(this)">' +
                '<div class="comingSoonCardInfo">' +
                    '<h3>' + game.name + '</h3>' +
                    '<p>' + game.description + '</p>' +
                    '<div class="releaseDate">' +
                        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
                            '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>' +
                            '<line x1="16" y1="2" x2="16" y2="6"></line>' +
                            '<line x1="8" y1="2" x2="8" y2="6"></line>' +
                            '<line x1="3" y1="10" x2="21" y2="10"></line>' +
                        '</svg>' +
                        formattedDate +
                    '</div>' +
                    '<button class="btn preorderBtn" data-name="' + game.name + '">Pre-Order</button>' +
                '</div>' +
            '</div>';
        }).join('');
        
        // Attach preorder events
        container.querySelectorAll('.preorderBtn').forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const name = this.dataset.name || 'this game';
                showToast('Pre-order for "' + name + '" registered! We\'ll notify you on launch. 🚀', 'success');
                this.textContent = 'Pre-Ordered ✓';
                this.style.background = 'var(--success-color)';
                this.disabled = true;
            });
        });
    }

    function renderMostPlayed() {
        const container = document.getElementById('mostCards');
        if (!container) return;
        
        const mostPlayedGames = gamesData.slice().sort(function(a, b) { return b.rating - a.rating; }).slice(0, 6);
        
        container.innerHTML = mostPlayedGames.map(function(game) {
            const isInWishlistResult = isInWishlist(game.id);
            
            return '<div class="card" data-id="' + game.id + '">' +
                '<button class="cardWishlist ' + (isInWishlistResult ? 'active' : '') + '" data-id="' + game.id + '" title="Add to Wishlist">' +
                    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
                        '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>' +
                    '</svg>' +
                '</button>' +
                '<div class="cardImg">' +
                    '<img src="' + game.image + '" alt="' + game.name + '" onerror="handleImageError(this)">' +
                '</div>' +
                '<div class="cardInfo">' +
                    '<span class="genre">' + game.category + '</span>' +
                    '<h3 class="cardName">' + game.name + '</h3>' +
                    '<button class="btn addToCartBtn" data-id="' + game.id + '">' + (game.price === 0 ? 'Get Now' : '$' + game.price.toFixed(2)) + '</button>' +
                '</div>' +
            '</div>';
        }).join('');
        
        attachCardEvents();
    }

    function renderCategories() {
        const container = document.getElementById('categoryCards');
        if (!container) return;
        
        container.innerHTML = categoriesData.map(function(cat) {
            return '<div class="card" onclick="window.location.href=\'pages/shop.html?genre=' + cat.name.toLowerCase() + '\'">' +
                '<span class="genre">' + cat.name + '</span>' +
                '<div class="cardImg">' +
                    '<img src="' + cat.image + '" alt="' + cat.name + '" onerror="handleImageError(this)">' +
                '</div>' +
            '</div>';
        }).join('');
    }

    function renderBlog() {
        const container = document.getElementById('blogGrid');
        if (!container) return;
        
        container.innerHTML = blogData.map(function(post) {
            return '<div class="blogCard">' +
                '<img src="' + post.image + '" alt="' + post.title + '" onerror="handleImageError(this)">' +
                '<div class="blogCardInfo">' +
                    '<div class="meta">' +
                        '<span>' + post.category + '</span>' +
                        '<span>' + post.date + '</span>' +
                    '</div>' +
                    '<h3>' + post.title + '</h3>' +
                    '<p>' + post.excerpt + '</p>' +
                    '<a href="#" class="readMore">Read More →</a>' +
                '</div>' +
            '</div>';
        }).join('');
    }

    // ====== ATTACH EVENTS (scoped to container to avoid duplicates) ======
    function attachCardEvents() {
        // Use event delegation on each container instead of per-button listeners
        const containers = [
            document.getElementById('trendingCard'),
            document.getElementById('mostCards')
        ];
        
        containers.forEach(function(container) {
            if (!container || container._eventsAttached) return;
            container._eventsAttached = true;
            
            container.addEventListener('click', function(e) {
                // Add to cart
                const cartBtn = e.target.closest('.addToCartBtn');
                if (cartBtn) {
                    e.stopPropagation();
                    const id = cartBtn.dataset.id;
                    const game = gamesData.find(function(g) { return g.id == id; });
                    if (game) addToCart(game);
                    updateCartUI();
                    return;
                }
                
                // Wishlist
                const wlBtn = e.target.closest('.cardWishlist');
                if (wlBtn) {
                    e.stopPropagation();
                    const id = parseInt(wlBtn.dataset.id);
                    const game = gamesData.find(function(g) { return g.id === id; });
                    if (game) {
                        toggleWishlist(game);
                        wlBtn.classList.toggle('active');
                        updateWishlistUI();
                    }
                    return;
                }
            });
        });
    }

    function attachDealEvents() {
        const container = document.getElementById('dealsCards');
        if (!container || container._eventsAttached) return;
        container._eventsAttached = true;
        
        container.addEventListener('click', function(e) {
            const btn = e.target.closest('.addToCartBtn');
            if (!btn) return;
            e.stopPropagation();
            const id = btn.dataset.id.replace('deal-', '');
            const deal = dealsData.find(function(d) { return d.id == id; });
            if (deal) {
                addToCart({
                    id: 'deal-' + deal.id,
                    name: deal.name,
                    price: deal.salePrice,
                    image: deal.image
                });
                updateCartUI();
            }
        });
    }

    // ====== CART & WISHLIST UI ======
    function updateCartUI() {
        const cartItemsEl = document.getElementById('cartItems');
        const cartTotalEl = document.getElementById('cartTotal');
        if (!cartItemsEl) return;
        
        const currentCart = getCart();
        
        if (currentCart.length === 0) {
            cartItemsEl.innerHTML = '<div class="emptyCart">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">' +
                    '<circle cx="9" cy="21" r="1"></circle>' +
                    '<circle cx="20" cy="21" r="1"></circle>' +
                    '<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>' +
                '</svg>' +
                '<p>Your cart is empty</p>' +
            '</div>';
        } else {
            cartItemsEl.innerHTML = currentCart.map(function(item) {
                let imgHtml;
                if (item.isGiftCard) {
                    imgHtml = '<div class="cartItemGiftIcon">🎁</div>';
                } else if (item.id && String(item.id).startsWith('plan-')) {
                    imgHtml = '<div class="cartItemGiftIcon">💎</div>';
                } else {
                    imgHtml = '<img src="' + item.image + '" alt="' + item.name + '" onerror="handleImageError(this)">';
                }
                return '<div class="cartItem">' +
                    imgHtml +
                    '<div class="cartItemInfo">' +
                        '<h4>' + item.name + '</h4>' +
                        '<span class="price">$' + item.price.toFixed(2) + '</span>' +
                        '<div class="cartItemQty">' +
                            '<button onclick="updateItemQty(\'' + item.id + '\', -1)">-</button>' +
                            '<span>' + item.quantity + '</span>' +
                            '<button onclick="updateItemQty(\'' + item.id + '\', 1)">+</button>' +
                        '</div>' +
                    '</div>' +
                    '<button class="removeItem" onclick="removeCartItem(\'' + item.id + '\')" title="Remove item">×</button>' +
                '</div>';
            }).join('');
        }
        
        if (cartTotalEl) {
            cartTotalEl.textContent = '$' + getCartTotal().toFixed(2);
        }
    }

    function updateWishlistUI() {
        const wishlistItemsEl = document.getElementById('wishlistItems');
        if (!wishlistItemsEl) return;
        
        const currentWishlist = getWishlist();
        
        if (currentWishlist.length === 0) {
            wishlistItemsEl.innerHTML = '<div class="emptyWishlist">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">' +
                    '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>' +
                '</svg>' +
                '<p>Your wishlist is empty</p>' +
            '</div>';
        } else {
            wishlistItemsEl.innerHTML = currentWishlist.map(function(item) {
                return '<div class="wishlistItem">' +
                    '<img src="' + item.image + '" alt="' + item.name + '" onerror="handleImageError(this)">' +
                    '<div class="wishlistItemInfo">' +
                        '<h4>' + item.name + '</h4>' +
                        '<span class="price">' + formatPrice(item.price) + '</span>' +
                    '</div>' +
                    '<button class="removeItem" onclick="removeWishlistItem(' + item.id + ')" title="Remove">×</button>' +
                '</div>';
            }).join('');
        }
    }

    // Global functions for cart/wishlist actions
    window.updateItemQty = function(id, change) {
        let currentCart = getCart();
        const item = currentCart.find(function(i) { return String(i.id) === String(id); });
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                currentCart = currentCart.filter(function(i) { return String(i.id) !== String(id); });
            }
            saveCart(currentCart);
            updateCartUI();
        }
    };

    window.removeCartItem = function(id) {
        let currentCart = getCart();
        currentCart = currentCart.filter(function(item) { return String(item.id) !== String(id); });
        saveCart(currentCart);
        updateCartCount();
        updateCartUI();
    };

    window.removeWishlistItem = function(id) {
        let currentWishlist = getWishlist();
        currentWishlist = currentWishlist.filter(function(item) { return item.id !== id; });
        saveWishlist(currentWishlist);
        updateWishlistUI();
    };

    // ====== COUNTDOWN TIMER ======
    function initCountdown() {
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        
        if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;
        
        // Set end date to 7 days from now
        const endDate = new Date();
        endDate.setDate(endDate.getDate() + 7);
        
        function updateCountdown() {
            const now = new Date();
            const diff = endDate - now;
            
            if (diff <= 0) {
                daysEl.textContent = '00';
                hoursEl.textContent = '00';
                minutesEl.textContent = '00';
                secondsEl.textContent = '00';
                return;
            }
            
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            
            daysEl.textContent = String(days).padStart(2, '0');
            hoursEl.textContent = String(hours).padStart(2, '0');
            minutesEl.textContent = String(minutes).padStart(2, '0');
            secondsEl.textContent = String(seconds).padStart(2, '0');
        }
        
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // ====== SCROLL ANIMATIONS ======
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.card, .dealCard, .comingSoonCard, .blogCard, .planCard, .giftCard').forEach(function(el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    // ====== HEADER SCROLL SHADOW + BACK TO TOP ======
    (function() {
        // Add back-to-top button to DOM
        const btt = document.createElement('button');
        btt.className = 'backToTop';
        btt.innerHTML = '↑';
        btt.title = 'Back to top';
        document.body.appendChild(btt);
        
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            // Header shadow
            const hc = document.querySelector('.headerContainer');
            if (hc) {
                if (scrolled > 50) hc.classList.add('scrolled');
                else hc.classList.remove('scrolled');
            }
            // Back to top visibility
            if (scrolled > 400) btt.classList.add('visible');
            else btt.classList.remove('visible');
        });
        
        btt.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    })();

    // ====== PARALLAX ======
    function initParallax() {
        const parallaxBg = document.querySelector('.parallaxBg');
        if (!parallaxBg) return;
        
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            parallaxBg.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
        });
    }

    // ====== NEWSLETTER ======
    const newsletterBtn = document.getElementById('newsletterBtn');
    const newsletterEmail = document.getElementById('newsletterEmail');
    
    if (newsletterBtn && newsletterEmail) {
        newsletterBtn.addEventListener('click', function() {
            const email = newsletterEmail.value.trim();
            if (email && email.includes('@')) {
                showToast('Thank you for subscribing!', 'success');
                newsletterEmail.value = '';
            } else {
                showToast('Please enter a valid email address', 'error');
            }
        });
    }

    // ====== GIFT CARDS ======
    document.querySelectorAll('.addGiftToCartBtn').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const card = this.closest('.giftCard');
            const amount = card.dataset.amount;

            if (amount === 'custom') {
                const input = document.getElementById('customGiftAmount');
                const val = parseFloat(input ? input.value : 0);
                if (!val || val < 5 || val > 500) {
                    showToast('Please enter a valid amount between $5 and $500', 'error');
                    if (input) input.focus();
                    return;
                }
                const giftItem = {
                    id: 'gc-custom-' + val,
                    name: 'GX Gift Card ($' + val.toFixed(2) + ')',
                    price: val,
                    image: 'https://via.placeholder.com/80x80/11998e/ffffff?text=GX',
                    quantity: 1,
                    isGiftCard: true
                };
                addToCartRaw(giftItem);
                if (input) input.value = '';
            } else {
                const numAmount = parseFloat(amount);
                const giftItem = {
                    id: 'gc-' + amount,
                    name: 'GX Gift Card ($' + numAmount.toFixed(2) + ')',
                    price: numAmount,
                    image: 'https://via.placeholder.com/80x80/ee626b/ffffff?text=GX',
                    quantity: 1,
                    isGiftCard: true
                };
                addToCartRaw(giftItem);
            }
        });
    });

    // ====== SUBSCRIPTION PLANS ======
    const planPrices = { basic: 9.99, pro: 19.99, ultimate: 29.99 };
    document.querySelectorAll('.planBtn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const plan = this.dataset.plan;
            const planNames = { basic: 'Basic', pro: 'Pro', ultimate: 'Ultimate' };
            const price = planPrices[plan];
            const planItem = {
                id: 'plan-' + plan,
                name: 'GX ' + planNames[plan] + ' Plan (1 Month)',
                price: price,
                image: '',
                quantity: 1,
                isGiftCard: false,
                category: 'Subscription'
            };
            addToCartRaw(planItem);
        });
    });

    // Initialize
    init();
});
