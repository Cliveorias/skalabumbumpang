document.addEventListener('DOMContentLoaded', () => {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeBtn = document.getElementById('close-btn');
    const sideNav = document.getElementById('side-nav');
    const overlay = document.getElementById('overlay');

    // Function to open menu
    const openMenu = () => {
        sideNav.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    };

    // Function to close menu
    const closeMenu = () => {
        sideNav.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto'; 
    };

    hamburgerBtn?.addEventListener('click', openMenu);
    closeBtn?.addEventListener('click', closeMenu);
    overlay?.addEventListener('click', closeMenu);

    // Initial Badge update (kung may laman ang cart)
    const updateBadge = () => {
        const cart = JSON.parse(localStorage.getItem('myCart')) || [];
        const total = cart.reduce((sum, item) => sum + item.qty, 0);
        const badge = document.getElementById('cart-badge');
        if (badge) badge.innerText = total;
    };
    updateBadge();

    // =========================================
    // SCROLL REVEAL - IntersectionObserver
    // =========================================
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Stop observing once visible (animate-once)
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,       // trigger when 8% of element is visible
        rootMargin: '0px'      // no offset — ensures bottom elements always fire
    });

    // Observe all scroll-reveal elements
    document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
        revealObserver.observe(el);
    });
});