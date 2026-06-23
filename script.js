document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Midnight Cinematic Particles (Orbs/Stars) ---
    const particlesContainer = document.getElementById('ambient-particles');
    const particleCount = 35;
    const colors = ['#F6F7FB', '#FFB8DF', '#ADC8FF']; 

    for (let i = 0; i < particleCount; i++) {
        const orb = document.createElement('div');
        orb.classList.add('orb');
        
        const size = Math.random() * 4 + 1;
        const leftPosition = Math.random() * 100;
        const animationDuration = Math.random() * 20 + 15;
        const animationDelay = Math.random() * 15;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const blur = Math.random() > 0.5 ? 'blur(1px)' : 'none';

        orb.style.width = `${size}px`;
        orb.style.height = `${size}px`;
        orb.style.left = `${leftPosition}%`;
        orb.style.background = color;
        orb.style.boxShadow = `0 0 ${size * 3}px ${color}`;
        orb.style.filter = blur;
        orb.style.animation = `floatCinematic ${animationDuration}s linear ${animationDelay}s infinite`;

        particlesContainer.appendChild(orb);
    }

    // --- 2. Cinematic Scroll Reveal & Stats Counter ---
    const animateValue = (obj, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            
            obj.innerHTML = Math.floor(easeProgress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end; 
            }
        };
        window.requestAnimationFrame(step);
    };

    const revealOptions = {
        threshold: 0.1, 
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                if(entry.target.classList.contains('stat-card')) {
                    const numElement = entry.target.querySelector('.stat-number');
                    if(numElement && !numElement.classList.contains('counted')) {
                        const target = parseInt(numElement.getAttribute('data-target'));
                        animateValue(numElement, 0, target, 2500);
                        numElement.classList.add('counted');
                    }
                }
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // --- 3. Premium Ripple Effect ---
    const buttons = document.querySelectorAll('.ripple');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            let x = e.clientX - e.target.getBoundingClientRect().left;
            let y = e.clientY - e.target.getBoundingClientRect().top;
            
            let ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            ripples.style.position = 'absolute';
            ripples.style.background = 'rgba(255, 255, 255, 0.15)';
            ripples.style.transform = 'translate(-50%, -50%)';
            ripples.style.borderRadius = '50%';
            ripples.style.pointerEvents = 'none';
            ripples.style.animation = 'dark-ripple 0.8s ease-out';
            
            this.style.position = 'relative';
            this.appendChild(ripples);
            
            setTimeout(() => {
                ripples.remove();
            }, 800);
        });
    });

    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes dark-ripple {
            0% { width: 0px; height: 0px; opacity: 1; }
            100% { width: 600px; height: 600px; opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    // --- 4. DETAILS CART / SIDEBAR LOGIC ---
    const cartTriggers = document.querySelectorAll('.cart-trigger');
    const cartOverlay = document.getElementById('cart-overlay');
    const detailCart = document.getElementById('detail-cart');
    const closeCartBtn = document.getElementById('close-cart');

    // Cart DOM Elements to populate
    const cartImg = document.getElementById('cart-img');
    const cartBadge = document.getElementById('cart-badge');
    const cartTitle = document.getElementById('cart-title');
    const cartPairing = document.getElementById('cart-pairing');
    const cartDates = document.getElementById('cart-dates');
    const cartDesc = document.getElementById('cart-desc');
    const cartTags = document.getElementById('cart-tags');
    const cartLink = document.getElementById('cart-link');

    // Open Cart Function
    cartTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            // Retrieve data attributes
            const title = trigger.getAttribute('data-title');
            const pairing = trigger.getAttribute('data-pairing');
            const dates = trigger.getAttribute('data-dates');
            const status = trigger.getAttribute('data-status');
            const statusClass = trigger.getAttribute('data-status-class');
            const img = trigger.getAttribute('data-img');
            const link = trigger.getAttribute('data-link');
            const desc = trigger.getAttribute('data-desc');
            const tags = trigger.getAttribute('data-tags').split(',');

            // Populate Cart
            cartImg.src = img;
            cartTitle.textContent = title;
            cartPairing.textContent = pairing;
            cartDates.textContent = dates;
            cartDesc.textContent = desc;
            cartLink.href = link;
            
            // Handle Status Badge styling
            cartBadge.textContent = status;
            cartBadge.className = `status-badge ${statusClass}`;
            
            // Handle active styling for ongoing stories
            if(statusClass === 'ongoing') {
                cartPairing.classList.add('active-pairing');
                cartDates.classList.add('active-date');
            } else {
                cartPairing.classList.remove('active-pairing');
                cartDates.classList.remove('active-date');
            }

            // Populate Tags
            cartTags.innerHTML = '';
            tags.forEach(tagText => {
                const span = document.createElement('span');
                span.className = statusClass === 'ongoing' ? 'tag highlight' : 'tag';
                span.textContent = tagText.trim();
                cartTags.appendChild(span);
            });

            // Slide the cart in
            cartOverlay.classList.add('active');
            detailCart.classList.add('active');
            document.body.classList.add('cart-open');
        });
    });

    // Close Cart Function
    const closeCart = () => {
        cartOverlay.classList.remove('active');
        detailCart.classList.remove('active');
        document.body.classList.remove('cart-open');
    };

    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
});