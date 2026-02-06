/* ========================================
   CUFEE - MAIN JAVASCRIPT
   ======================================== */

/* ========================================
   PAGE LOADER
   ======================================== */

// Wait for page to load completely
window.addEventListener('load', function() {
    const loader = document.getElementById('pageLoader');
    
    // Hide loader after 1 second
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1000);
});

/* ========================================
   MOBILE MENU TOGGLE
   ======================================== */

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Animate hamburger to X
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = navMenu.classList.contains('active') 
            ? 'rotate(45deg) translateY(10px)' 
            : 'none';
        spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
        spans[2].style.transform = navMenu.classList.contains('active') 
            ? 'rotate(-45deg) translateY(-10px)' 
            : 'none';
    });
}

/* ========================================
   PRODUCTS PAGE - FLAVOR FILTER
   ======================================== */

const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active to clicked button
            this.classList.add('active');
            
            // Get selected flavor
            const selectedFlavor = this.getAttribute('data-flavor');
            
            // Filter products
            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (selectedFlavor === 'all' || cardCategory === selectedFlavor) {
                    card.classList.remove('hidden');
                    // Add fade-in animation
                    card.style.animation = 'fadeInUp 0.5s ease-out';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

/* ========================================
   ADD TO CART BUTTONS
   ======================================== */

const addToCartButtons = document.querySelectorAll('.btn-add-cart');

addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
        const originalText = this.textContent;
        
        // Change button text
        this.textContent = '✓ Added!';
        this.style.backgroundColor = '#2E7D32';
        
        // Reset after 2 seconds
        setTimeout(() => {
            this.textContent = originalText;
            this.style.backgroundColor = '';
        }, 2000);
    });
});

/* ========================================
   ABOUT PAGE - ANIMATED COUNTER
   ======================================== */

const cupsSavedCounter = document.getElementById('cupsSaved');

if (cupsSavedCounter) {
    // Animate number counting up
    let count = 0;
    const target = 2156483; // Target number
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    
    function updateCounter() {
        count += increment;
        if (count < target) {
            cupsSavedCounter.textContent = Math.floor(count).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            cupsSavedCounter.textContent = target.toLocaleString();
        }
    }
    
    // Start animation when element is in viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateCounter();
                observer.unobserve(entry.target);
            }
        });
    });
    
    observer.observe(cupsSavedCounter);
}

/* ========================================
   CONTACT FORM VALIDATION
   ======================================== */

const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent actual form submission
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Basic validation
        if (name && email && subject && message) {
            // Show success message
            formSuccess.classList.add('show');
            
            // Log form data (in real app, send to server)
            console.log('Form Submitted:', {
                name: name,
                email: email,
                subject: subject,
                message: message
            });
            
            // Reset form
            contactForm.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                formSuccess.classList.remove('show');
            }, 5000);
        }
    });
}

/* ========================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ======================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

/* ========================================
   SCROLL ANIMATIONS FOR ELEMENTS
   ======================================== */

const animateOnScroll = () => {
    const elements = document.querySelectorAll('.feature-box, .product-card, .stat-box');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        observer.observe(element);
    });
};

// Run on page load
animateOnScroll();

/* ========================================
   CONSOLE MESSAGE
   ======================================== */

console.log('%c🌱 CUFEE - Educational Project', 'font-size: 20px; color: #3E2723; font-weight: bold;');
console.log('%cConcepts Demonstrated:', 'font-size: 14px; color: #5D4037;');
console.log('✓ Multi-page navigation');
console.log('✓ Page loaders');
console.log('✓ Responsive design');
console.log('✓ Product filtering');
console.log('✓ Form validation');
console.log('✓ Scroll animations');
console.log('✓ Counter animations');
console.log('%cBuilt with vanilla HTML, CSS, and JavaScript', 'font-size: 12px; font-style: italic;');

/* ========================================
   SHOPPING CART SYSTEM
   ======================================== */

// Cart array to store items
let cart = [];

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cufeeCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cufeeCart', JSON.stringify(cart));
}

// Update cart count badge
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        if (totalItems > 0) {
            cartCount.classList.remove('hidden');
        } else {
            cartCount.classList.add('hidden');
        }
    }
}

// Update cart UI
function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems) return;
    
    // Clear current items (except empty message)
    const existingItems = cartItems.querySelectorAll('.cart-item');
    existingItems.forEach(item => item.remove());
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        if (cartFooter) cartFooter.style.display = 'none';
    } else {
        cartEmpty.style.display = 'none';
        if (cartFooter) cartFooter.style.display = 'block';
        
        // Add each cart item
        cart.forEach((item, index) => {
            const cartItemEl = document.createElement('div');
            cartItemEl.className = 'cart-item';
            cartItemEl.innerHTML = `
                <div class="cart-item-image">
                    <div class="cup-visual ${item.flavor}"></div>
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price}</div>
                    <div class="cart-item-qty">Qty: ${item.quantity}</div>
                </div>
                <button class="cart-item-remove" data-index="${index}">✕</button>
            `;
            cartItems.appendChild(cartItemEl);
        });
        
        // Calculate total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        if (cartTotal) {
            cartTotal.textContent = `$${total.toFixed(2)}`;
        }
        
        // Add remove button listeners
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                removeFromCart(index);
            });
        });
    }
    
    updateCartCount();
}

// Add item to cart
function addToCart(id, name, price, quantity) {
    // Check if item already exists in cart
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        // Determine flavor class from the shop item
        const shopItem = document.querySelector(`.shop-item[data-id="${id}"]`);
        const cupVisual = shopItem.querySelector('.cup-visual');
        let flavor = 'classic';
        
        if (cupVisual.classList.contains('chocolate')) flavor = 'chocolate';
        else if (cupVisual.classList.contains('vanilla')) flavor = 'vanilla';
        else if (cupVisual.classList.contains('hazelnut')) flavor = 'hazelnut';
        else if (cupVisual.classList.contains('cinnamon')) flavor = 'cinnamon';
        else if (cupVisual.classList.contains('coconut')) flavor = 'coconut';
        
        cart.push({
            id: id,
            name: name,
            price: parseFloat(price),
            quantity: quantity,
            flavor: flavor
        });
    }
    
    saveCart();
    updateCartUI();
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
}

// Clear entire cart
function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        updateCartUI();
    }
}

/* ========================================
   QUANTITY CONTROLS
   ======================================== */

// Plus buttons
document.querySelectorAll('.qty-btn.plus').forEach(btn => {
    btn.addEventListener('click', function() {
        const id = this.getAttribute('data-id');
        const input = document.getElementById(`qty-${id}`);
        let value = parseInt(input.value);
        
        if (value < 99) {
            input.value = value + 1;
        }
    });
});

// Minus buttons
document.querySelectorAll('.qty-btn.minus').forEach(btn => {
    btn.addEventListener('click', function() {
        const id = this.getAttribute('data-id');
        const input = document.getElementById(`qty-${id}`);
        let value = parseInt(input.value);
        
        if (value > 1) {
            input.value = value - 1;
        }
    });
});

/* ========================================
   ADD TO CART BUTTONS
   ======================================== */

document.querySelectorAll('.btn-add-to-cart').forEach(btn => {
    btn.addEventListener('click', function() {
        const id = this.getAttribute('data-id');
        const shopItem = this.closest('.shop-item');
        const name = shopItem.getAttribute('data-name');
        const price = shopItem.getAttribute('data-price');
        const quantity = parseInt(document.getElementById(`qty-${id}`).value);
        
        // Add to cart
        addToCart(id, name, price, quantity);
        
        // Visual feedback
        this.textContent = '✓ Added!';
        this.classList.add('added');
        
        setTimeout(() => {
            this.textContent = 'Add to Cart';
            this.classList.remove('added');
        }, 1500);
        
        // Reset quantity
        document.getElementById(`qty-${id}`).value = 1;
    });
});

/* ========================================
   CART SIDEBAR TOGGLE (Mobile)
   ======================================== */

const cartIconBtn = document.getElementById('cartIconBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartCloseBtn = document.getElementById('cartClose');

if (cartIconBtn) {
    cartIconBtn.addEventListener('click', function() {
        if (cartSidebar) {
            cartSidebar.classList.toggle('active');
        }
    });
}

if (cartCloseBtn) {
    cartCloseBtn.addEventListener('click', function() {
        cartSidebar.classList.remove('active');
    });
}

/* ========================================
   CLEAR CART BUTTON
   ======================================== */

const clearCartBtn = document.getElementById('clearCartBtn');
if (clearCartBtn) {
    clearCartBtn.addEventListener('click', clearCart);
}

/* ========================================
   CHECKOUT MODAL
   ======================================== */

const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const modalCloseBtn = document.getElementById('modalClose');
const checkoutForm = document.getElementById('checkoutForm');
const orderSuccess = document.getElementById('orderSuccess');
const continueShoppingBtn = document.getElementById('continueShoppingBtn');

// Open checkout modal
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        // Populate checkout summary
        const checkoutItems = document.getElementById('checkoutItems');
        const checkoutTotal = document.getElementById('checkoutTotal');
        
        checkoutItems.innerHTML = '';
        
        cart.forEach(item => {
            const itemEl = document.createElement('div');
            itemEl.className = 'checkout-item';
            itemEl.innerHTML = `
                <div>
                    <div class="checkout-item-name">${item.name}</div>
                    <div class="checkout-item-qty">Quantity: ${item.quantity}</div>
                </div>
                <div class="checkout-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
            `;
            checkoutItems.appendChild(itemEl);
        });
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        checkoutTotal.textContent = `$${total.toFixed(2)}`;
        
        // Show modal
        checkoutModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

// Close modal
function closeCheckoutModal() {
    checkoutModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeCheckoutModal);
}

// Close modal when clicking outside
if (checkoutModal) {
    checkoutModal.addEventListener('click', function(e) {
        if (e.target === checkoutModal) {
            closeCheckoutModal();
        }
    });
}

// Handle form submission
if (checkoutForm) {
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Hide form, show success message
        checkoutForm.style.display = 'none';
        document.querySelector('.checkout-summary').style.display = 'none';
        orderSuccess.classList.add('show');
        
        // Clear cart
        setTimeout(() => {
            cart = [];
            saveCart();
            updateCartUI();
        }, 1000);
    });
}

// Continue shopping button
if (continueShoppingBtn) {
    continueShoppingBtn.addEventListener('click', function() {
        closeCheckoutModal();
        
        // Reset modal for next use
        setTimeout(() => {
            checkoutForm.style.display = 'block';
            document.querySelector('.checkout-summary').style.display = 'block';
            orderSuccess.classList.remove('show');
            checkoutForm.reset();
        }, 300);
    });
}

/* ========================================
   INITIALIZE CART ON PAGE LOAD
   ======================================== */

// Load cart when page loads
loadCart();


/* ========================================
   IMAGE SLIDER (HOME PAGE)
   ======================================== */

// Get slider elements
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');

if (slides.length > 0) {
    let currentSlide = 0;
    const totalSlides = slides.length;

    // Function to show specific slide
    function showSlide(index) {
        // Remove active class from all slides and dots
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Add active class to current slide and dot
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }

    // Next slide function
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }

    // Previous slide function
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    }

    // Event listeners for arrows
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    // Event listeners for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    // Auto-play slider (changes every 4 seconds)
    let autoPlayInterval = setInterval(nextSlide, 4000);

    // Pause auto-play on hover
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', function() {
            clearInterval(autoPlayInterval);
        });

        sliderContainer.addEventListener('mouseleave', function() {
            autoPlayInterval = setInterval(nextSlide, 4000);
        });
    }
}

/* ========================================
   UPDATE CART TO USE IMAGES
   ======================================== */

// Update the addToCart function to store image path
function addToCart(id, name, price, quantity) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        // Get image path from shop item
        const shopItem = document.querySelector(`.shop-item[data-id="${id}"]`);
        const imgElement = shopItem.querySelector('.shop-item-image img');
        const imagePath = imgElement ? imgElement.src : '';
        
        cart.push({
            id: id,
            name: name,
            price: parseFloat(price),
            quantity: quantity,
            image: imagePath
        });
    }
    
    saveCart();
    updateCartUI();
}

// Update the cart UI to show images
function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems) return;
    
    const existingItems = cartItems.querySelectorAll('.cart-item');
    existingItems.forEach(item => item.remove());
    
    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        if (cartFooter) cartFooter.style.display = 'none';
    } else {
        cartEmpty.style.display = 'none';
        if (cartFooter) cartFooter.style.display = 'block';
        
        cart.forEach((item, index) => {
            const cartItemEl = document.createElement('div');
            cartItemEl.className = 'cart-item';
            cartItemEl.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price}</div>
                    <div class="cart-item-qty">Qty: ${item.quantity}</div>
                </div>
                <button class="cart-item-remove" data-index="${index}">✕</button>
            `;
            cartItems.appendChild(cartItemEl);
        });
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        if (cartTotal) {
            cartTotal.textContent = `$${total.toFixed(2)}`;
        }
        
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                removeFromCart(index);
            });
        });
    }
    
    updateCartCount();
}