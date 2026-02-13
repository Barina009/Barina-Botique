const headerHTML = `
<header class="site-header">
    <div class="container">
        <a href="index.html" class="logo">BARINA.</a>
        
        <nav class="main-nav">
            <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="shop.html">Shop</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
        </nav>
        
        <div class="header-icons">
            <a href="#" class="icon-btn"><i class="fas fa-search"></i></a>
            <a href="#" class="icon-btn"><i class="fas fa-user"></i></a>
            <a href="#" class="icon-btn"><i class="fas fa-shopping-bag"></i></a>
        </div>
    </div>
</header>

<!-- Search Overlay -->
<div class="search-overlay" id="searchOverlay">
    <div class="search-container">
        <button class="close-btn" id="closeSearch">&times;</button>
        <form action="shop.html">
            <input type="text" placeholder="Search product..." name="q">
            <button type="submit"><i class="fas fa-search"></i></button>
        </form>
    </div>
</div>

<!-- Cart Sidebar -->
<div class="cart-sidebar" id="cartSidebar">
    <div class="cart-header">
        <h3>Shopping Bag (0)</h3>
        <button class="close-btn" id="closeCart">&times;</button>
    </div>
    <div class="cart-body">
        <p class="text-center" style="margin-top: 2rem; color: #999;">Your bag is empty.</p>
        <div class="text-center" style="margin-top: 1rem;">
            <a href="shop.html" class="btn btn-outline" style="padding: 10px 20px;">Start Shopping</a>
        </div>
    </div>
    <div class="cart-footer">
        <div style="display: flex; justify-content: space-between; margin-bottom: 1rem; font-weight: 600;">
            <span>Subtotal</span>
            <span>$0.00</span>
        </div>
        <a href="#" class="btn" style="width: 100%; text-align: center; display: block;">Checkout</a>
    </div>
</div>
<div class="cart-overlay" id="cartOverlay"></div>
`;

const footerHTML = `
<footer class="site-footer">
    <div class="container">
        <div class="footer-grid">
            <div class="footer-col">
                <h4>BARINA.</h4>
                <p>Redefining elegance for the modern individual. Quality, sustainability, and timeless style.</p>
            </div>
            
            <div class="footer-col">
                <h4>Shop</h4>
                <ul>
                    <li><a href="#">New Arrivals</a></li>
                    <li><a href="#">Best Sellers</a></li>
                    <li><a href="#">Accessories</a></li>
                    <li><a href="#">Sale</a></li>
                </ul>
            </div>
            
            <div class="footer-col">
                <h4>Support</h4>
                <ul>
                    <li><a href="#">Contact Us</a></li>
                    <li><a href="#">Shipping & Returns</a></li>
                    <li><a href="#">Size Guide</a></li>
                    <li><a href="#">FAQ</a></li>
                </ul>
            </div>
            
            <div class="footer-col">
                <h4>Newsletter</h4>
                <p>Subscribe to receive updates, access to exclusive deals, and more.</p>
                <form class="newsletter-form">
                    <input type="email" placeholder="Your email address">
                    <button type="submit" class="btn">Subscribe</button>
                </form>
            </div>
        </div>
        
        <div class="footer-bottom">
            <p>&copy; ${new Date().getFullYear()} Barina Boutique. All rights reserved.</p>
        </div>
    </div>
</footer>
`;

function loadComponents() {
    document.body.insertAdjacentHTML('afterbegin', headerHTML);
    document.body.insertAdjacentHTML('beforeend', footerHTML);

    // Highlight active link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.main-nav a');
    links.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.style.color = 'var(--color-secondary)';
        }
    });

    // Re-initialize main.js functionality if needed or just ensure main.js runs after this
}
