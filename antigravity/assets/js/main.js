document.addEventListener('DOMContentLoaded', () => {
    // Sticky Header Effect
    const header = document.querySelector('.site-header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            header.style.padding = '0';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Simple interaction for Add to Bag (Mock)
    const cardImages = document.querySelectorAll('.product-image');
    cardImages.forEach(imgContainer => {
        imgContainer.addEventListener('click', () => {
            // In a real app, this would go to product detail
            console.log('Product clicked');
        });
    });

    // Search Toggle
    const searchBtn = document.querySelector('.fa-search').parentElement;
    const searchOverlay = document.getElementById('searchOverlay');
    const closeSearch = document.getElementById('closeSearch');

    if (searchBtn && searchOverlay) {
        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            searchOverlay.classList.add('active');
            searchOverlay.querySelector('input').focus();
        });

        closeSearch.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
        });

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') searchOverlay.classList.remove('active');
        });
    }

    // Cart Toggle
    const cartBtn = document.querySelector('.fa-shopping-bag').parentElement;
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCart = document.getElementById('closeCart');

    if (cartBtn && cartSidebar) {
        function toggleCart(e) {
            e.preventDefault();
            cartSidebar.classList.toggle('active');
            cartOverlay.classList.toggle('active');
        }

        cartBtn.addEventListener('click', toggleCart);
        closeCart.addEventListener('click', toggleCart);
        cartOverlay.addEventListener('click', toggleCart);
    }

    // User Toggle
    const userBtn = document.querySelector('.fa-user').parentElement;
    if (userBtn) {
        userBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('User login feature coming soon!');
        });
    }
});
