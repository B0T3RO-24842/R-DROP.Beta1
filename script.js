// Product data (simulated)
const products = [
    {
        id: 1,
        name: "BAPE Shark Hoodie",
        description: "Camuflaje completo, talla M",
        price: 249.99,
        images: [
            "https://via.placeholder.com/300x400/000000/FFFFFF?text=BAPE+Hoodie",
            "https://via.placeholder.com/300x400/222222/FFFFFF?text=Back+View"
        ]
    },
    {
        id: 2,
        name: "BAPE Classic Tee",
        description: "Algodón 100%, talla L",
        price: 99.99,
        images: [
            "https://via.placeholder.com/300x400/000000/FFFFFF?text=BAPE+T-Shirt",
            "https://via.placeholder.com/300x400/222222/FFFFFF?text=Back+View"
        ]
    },
    {
        id: 3,
        name: "BAPE Shark Cap",
        description: "Ajustable, única",
        price: 79.99,
        images: [
            "https://via.placeholder.com/300x400/000000/FFFFFF?text=BAPE+Caps",
            "https://via.placeholder.com/300x400/222222/FFFFFF?text=Side+View"
        ]
    },
    {
        id: 4,
        name: "BAPE STA Sneakers",
        description: "Edición limitada, talla 42",
        price: 349.99,
        images: [
            "https://via.placeholder.com/300x400/000000/FFFFFF?text=BAPE+Sneakers",
            "https://via.placeholder.com/300x400/222222/FFFFFF?text=Side+View"
        ]
    },
    {
        id: 5,
        name: "BAPE Camo Shorts",
        description: "Verano 2023, talla M",
        price: 129.99,
        images: [
            "https://via.placeholder.com/300x400/000000/FFFFFF?text=BAPE+Shorts",
            "https://via.placeholder.com/300x400/222222/FFFFFF?text=Back+View"
        ]
    },
    {
        id: 6,
        name: "BAPE Zip-Up Jacket",
        description: "Temporada Otoño, talla L",
        price: 299.99,
        images: [
            "https://via.placeholder.com/300x400/000000/FFFFFF?text=BAPE+Jacket",
            "https://via.placeholder.com/300x400/222222/FFFFFF?text=Back+View"
        ]
    },
    {
        id: 7,
        name: "BAPE Swim Shorts",
        description: "Edición playa, talla M",
        price: 89.99,
        images: [
            "https://via.placeholder.com/300x400/000000/FFFFFF?text=BAPE+Swim",
            "https://via.placeholder.com/300x400/222222/FFFFFF?text=Back+View"
        ]
    },
    {
        id: 8,
        name: "BAPE Headphones",
        description: "Colaboración especial",
        price: 199.99,
        images: [
            "https://via.placeholder.com/300x400/000000/FFFFFF?text=BAPE+Audio",
            "https://via.placeholder.com/300x400/222222/FFFFFF?text=Side+View"
        ]
    },
    {
        id: 9,
        name: "BAPE Backpack",
        description: "Capacidad 20L, resistente",
        price: 179.99,
        images: [
            "https://via.placeholder.com/300x400/000000/FFFFFF?text=BAPE+Bag",
            "https://via.placeholder.com/300x400/222222/FFFFFF?text=Inside+View"
        ]
    },
    {
        id: 10,
        name: "BAPE Socks Pack",
        description: "Pack de 3 pares, talla única",
        price: 39.99,
        images: [
            "https://via.placeholder.com/300x400/000000/FFFFFF?text=BAPE+Socks",
            "https://via.placeholder.com/300x400/222222/FFFFFF?text=Package"
        ]
    },
    {
        id: 11,
        name: "BAPE Winter Beanie",
        description: "Lana premium, talla única",
        price: 59.99,
        images: [
            "https://via.placeholder.com/300x400/000000/FFFFFF?text=BAPE+Beanie",
            "https://via.placeholder.com/300x400/222222/FFFFFF?text=Side+View"
        ]
    },
    {
        id: 12,
        name: "BAPE Phone Case",
        description: "Para iPhone/Android, protección premium",
        price: 49.99,
        images: [
            "https://via.placeholder.com/300x400/000000/FFFFFF?text=BAPE+Case",
            "https://via.placeholder.com/300x400/222222/FFFFFF?text=Back+View"
        ]
    }
];

// Shopping cart functionality
let cart = [];
let cartCount = 0;

// DOM Elements
const productsContainer = document.getElementById('products-container');
const paginationContainer = document.getElementById('pagination');
const cartIcon = document.getElementById('cart-icon');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartCountElement = document.querySelector('.cart-count');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mainNav = document.getElementById('main-nav');
const searchToggle = document.getElementById('search-toggle');
const searchHero = document.querySelector('.search-hero');

// Pagination variables
const productsPerPage = 8;
let currentPage = 1;

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    setupPagination();
    setupEventListeners();
    initImageSearch();
});

// Set up event listeners
function setupEventListeners() {
    // Cart functionality
    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        cartSidebar.classList.add('active');
    });
    
    closeCart.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
    });
    
    // Mobile menu toggle
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }
    
    // Search toggle for mobile
    if (searchToggle && searchHero) {
        searchToggle.addEventListener('click', () => {
            searchHero.classList.toggle('active');
            searchToggle.textContent = searchHero.classList.contains('active') ? 
                '✖ Ocultar buscador' : '🔍 Mostrar buscador';
        });
    }
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('¡Gracias por suscribirte a nuestra newsletter!');
            newsletterForm.reset();
        });
    }
}

// Image search functionality
function initImageSearch() {
    const imageSearchInput = document.getElementById('image-search-input');
    const imagePreview = document.getElementById('image-preview');
    const mainSearch = document.getElementById('main-search');
    
    if (imageSearchInput) {
        imageSearchInput.addEventListener('change', handleImageUpload);
    }
    
    // Add search button event listener
    const searchBtn = document.querySelector('.search-box .search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    
    // Add enter key event for search input
    if (mainSearch) {
        mainSearch.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

// Handle image upload for search
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!file.type.match('image.*')) {
        alert('Por favor, selecciona solo archivos de imagen.');
        return;
    }
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const imagePreview = document.getElementById('image-preview');
        imagePreview.innerHTML = `<img src="${e.target.result}" alt="Imagen para búsqueda">`;
        imagePreview.style.display = 'block';
        
        // Here you would typically send the image to your backend for processing
        // For this example, we'll simulate a search
        simulateImageSearch(file);
    };
    
    reader.readAsDataURL(file);
}

// Simulate image search (in a real application, this would call an API)
function simulateImageSearch(file) {
    showNotification('Analizando imagen para búsqueda...');
    
    // Simulate API call delay
    setTimeout(() => {
        // This would be replaced with actual search results from your backend
        const simulatedResults = products.filter(product => 
            product.name.toLowerCase().includes('hoodie') || 
            product.name.toLowerCase().includes('camuflaje')
        );
        
        displaySearchResults(simulatedResults, 'Búsqueda por imagen');
    }, 1500);
}

// Perform text search
function performSearch() {
    const mainSearch = document.getElementById('main-search');
    const query = mainSearch.value.trim().toLowerCase();
    
    if (!query) {
        showNotification('Por favor, ingresa un término de búsqueda');
        return;
    }
    
    const results = products.filter(product => 
        product.name.toLowerCase().includes(query) || 
        product.description.toLowerCase().includes(query)
    );
    
    displaySearchResults(results, `Resultados para "${query}"`);
}

// Display search results
function displaySearchResults(results, title) {
    // Clear current products
    productsContainer.innerHTML = '';
    
    // Update section title
    const resultsTitle = document.querySelector('.all-products h2');
    if (resultsTitle) {
        resultsTitle.textContent = title;
    }
    
    // Display results or no results message
    if (results.length > 0) {
        results.forEach(product => {
            const productElement = createProductElement(product);
            productsContainer.appendChild(productElement);
        });
    } else {
        productsContainer.innerHTML = `
            <div class="no-results">
                <p>No se encontraron productos que coincidan con tu búsqueda.</p>
                <button id="reset-search" class="cta-button">Ver todos los productos</button>
            </div>
        `;
        
        // Add event listener to reset button
        document.getElementById('reset-search').addEventListener('click', () => {
            currentPage = 1;
            displayProducts();
            setupPagination();
            const resultsTitle = document.querySelector('.all-products h2');
            if (resultsTitle) {
                resultsTitle.textContent = 'Todos los Productos';
            }
        });
    }
    
    // Hide pagination for search results
    paginationContainer.style.display = 'none';
    
    // Scroll to results
    document.querySelector('.all-products').scrollIntoView({ behavior: 'smooth' });
}

// Display products based on current page
function displayProducts() {
    productsContainer.innerHTML = '';
    paginationContainer.style.display = 'flex';
    
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = products.slice(startIndex, endIndex);
    
    productsToShow.forEach(product => {
        const productElement = createProductElement(product);
        productsContainer.appendChild(productElement);
    });
}

// Create product HTML element
function createProductElement(product) {
    const productDiv = document.createElement('div');
    productDiv.className = 'product-card';
    
    productDiv.innerHTML = `
        <div class="product-image">
            <img src="${product.images[0]}" alt="${product.name}" class="product-front">
            <img src="${product.images[1]}" alt="${product.name} Back" class="product-back">
        </div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <p class="product-desc">${product.description}</p>
            <p class="product-price">€${product.price.toFixed(2)}</p>
            <button class="add-to-cart" data-product-id="${product.id}">Añadir al carrito</button>
        </div>
    `;
    
    // Add event listener to the add to cart button
    const addToCartBtn = productDiv.querySelector('.add-to-cart');
    addToCartBtn.addEventListener('click', () => {
        addToCart(product);
    });
    
    return productDiv;
}

// Setup pagination
function setupPagination() {
    const pageCount = Math.ceil(products.length / productsPerPage);
    paginationContainer.innerHTML = '';
    
    for (let i = 1; i <= pageCount; i++) {
        const pageButton = document.createElement('button');
        pageButton.innerText = i;
        pageButton.classList.add('page-btn');
        if (i === currentPage) {
            pageButton.classList.add('active');
        }
        
        pageButton.addEventListener('click', () => {
            currentPage = i;
            displayProducts();
            
            // Update active class
            document.querySelectorAll('.page-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            pageButton.classList.add('active');
            
            // Scroll to products section
            document.querySelector('.all-products').scrollIntoView({ behavior: 'smooth' });
        });
        
        paginationContainer.appendChild(pageButton);
    }
}

// Add product to cart
function addToCart(product) {
    const existingProduct = cart.find(item => item.id === product.id);
    
    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartCount();
    updateCartSidebar();
    
    // Show notification
    showNotification(`${product.name} añadido al carrito`);
}

// Update cart count in the header
function updateCartCount() {
    cartCount = cart.reduce((total, product) => total + product.quantity, 0);
    cartCountElement.textContent = cartCount;
}

// Update cart sidebar
function updateCartSidebar() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        cartTotalPrice.textContent = '€0.00';
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItemElement = document.createElement('div');
        cartItemElement.className = 'cart-item';
        cartItemElement.innerHTML = `
            <img src="${item.images[0]}" alt="${item.name}">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-price">€${item.price.toFixed(2)} x ${item.quantity}</p>
                <button class="cart-item-remove" data-product-id="${item.id}">Eliminar</button>
            </div>
        `;
        
        const removeBtn = cartItemElement.querySelector('.cart-item-remove');
        removeBtn.addEventListener('click', () => {
            removeFromCart(item.id);
        });
        
        cartItems.appendChild(cartItemElement);
    });
    
    cartTotalPrice.textContent = `€${total.toFixed(2)}`;
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    updateCartSidebar();
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--accent-red);
        color: var(--primary-black);
        padding: 15px 20px;
        border-radius: 4px;
        font-weight: 600;
        z-index: 1002;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        transition: opacity 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}





// Contact page specific functionality
function initContactPage() {
    if (!document.querySelector('.contact-page')) return;
    
    // Initialize search functionality
    const contactSearch = document.querySelector('.contact-search .search-btn');
    if (contactSearch) {
        contactSearch.addEventListener('click', function() {
            const searchInput = this.previousElementSibling;
            if (searchInput.value.trim() !== '') {
                showNotification(`Buscando: ${searchInput.value}`);
                // Here you would implement actual search functionality
            }
        });
    }
    
    // Add event listeners to nav items
    const navItems = document.querySelectorAll('.nav-section a');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification(`Cargando: ${this.textContent}`);
        });
    });
    
    // Add event listeners to category cards
    const categoryLinks = document.querySelectorAll('.category-link');
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification(`Redirigiendo a: ${this.previousElementSibling.previousElementSibling.textContent}`);
        });
    });
}

// Initialize contact page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // ... existing initialization code ...
    initContactPage();
});







// Estimation page functionality
function initEstimationPage() {
    if (!document.querySelector('.estimation-page')) return;
    
    const calculateBtn = document.getElementById('calculate-btn');
    const calculatorResult = document.getElementById('calculator-result');
    
    if (calculateBtn) {
        calculateBtn.addEventListener('click', calculateShipping);
    }
    
    // Initialize form validation
    const formInputs = document.querySelectorAll('.calculator-form select, .calculator-form input');
    formInputs.forEach(input => {
        input.addEventListener('change', validateForm);
    });
}

function validateForm() {
    const origin = document.getElementById('origin').value;
    const destination = document.getElementById('destination').value;
    const weight = document.getElementById('weight').value;
    const service = document.getElementById('service').value;
    const calculateBtn = document.getElementById('calculate-btn');
    
    if (origin && destination && weight && service) {
        calculateBtn.disabled = false;
        calculateBtn.style.opacity = '1';
        calculateBtn.style.cursor = 'pointer';
    } else {
        calculateBtn.disabled = true;
        calculateBtn.style.opacity = '0.7';
        calculateBtn.style.cursor = 'not-allowed';
    }
}

function calculateShipping() {
    const origin = document.getElementById('origin').value;
    const destination = document.getElementById('destination').value;
    const weight = parseFloat(document.getElementById('weight').value);
    const service = document.getElementById('service').value;
    
    // Precios base por kg según servicio
    const baseRates = {
        'express': 25,
        'standard': 15,
        'economy': 8
    };
    
    // Multiplicadores según destino
    const destinationMultipliers = {
        'colombia': 1.0,
        'mexico': 1.2,
        'spain': 1.5,
        'argentina': 1.3
    };
    
    // Tiempos de entrega en días
    const deliveryTimes = {
        'express': '3-5 días',
        'standard': '7-10 días',
        'economy': '15-20 días'
    };
    
    if (!weight || weight <= 0) {
        showNotification('Por favor ingresa un peso válido');
        return;
    }
    
    // Calcular costo base
    let baseCost = baseRates[service] * weight;
    
    // Aplicar multiplicador de destino
    baseCost *= destinationMultipliers[destination];
    
    // Calcular impuestos (19%)
    const taxes = baseCost * 0.19;
    
    // Costo total
    const totalCost = baseCost + taxes;
    
    // Mostrar resultados
    document.getElementById('shipping-cost').textContent = `$${baseCost.toFixed(2)}`;
    document.getElementById('shipping-time').textContent = deliveryTimes[service];
    document.getElementById('taxes').textContent = `$${taxes.toFixed(2)}`;
    document.getElementById('total-cost').textContent = `$${totalCost.toFixed(2)}`;
    
    // Mostrar panel de resultados
    const calculatorResult = document.getElementById('calculator-result');
    calculatorResult.classList.add('active');
    
    // Scroll to results
    calculatorResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    showNotification('Estimación calculada correctamente');
}

// Initialize estimation page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // ... existing initialization code ...
    initEstimationPage();
    validateForm(); // Initial validation
});









// Login page functionality
function initLoginPage() {
    if (!document.querySelector('.login-page')) return;
    
    // Switch between login and signup forms
    const switchToSignup = document.querySelector('.switch-to-signup');
    const switchToLogin = document.querySelector('.switch-to-login');
    const loginForm = document.querySelector('.login-form');
    const signupForm = document.querySelector('.signup-form');
    
    if (switchToSignup && switchToLogin) {
        switchToSignup.addEventListener('click', function(e) {
            e.preventDefault();
            loginForm.classList.remove('active');
            signupForm.classList.add('active');
        });
        
        switchToLogin.addEventListener('click', function(e) {
            e.preventDefault();
            signupForm.classList.remove('active');
            loginForm.classList.add('active');
        });
    }
    
    // Toggle password visibility
    const togglePasswordBtns = document.querySelectorAll('.toggle-password');
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            if (input.type === 'password') {
                input.type = 'text';
                this.textContent = '👁️‍🗨️';
            } else {
                input.type = 'password';
                this.textContent = '👁️';
            }
        });
    });
    
    // Forgot password functionality
    const forgotPasswordLink = document.querySelector('.forgot-password-link');
    const forgotPasswordModal = document.getElementById('forgot-password-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const closeSuccessBtn = document.querySelector('.close-success');
    
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            forgotPasswordModal.classList.add('active');
            resetPasswordSteps();
        });
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            forgotPasswordModal.classList.remove('active');
        });
    }
    
    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', function() {
            forgotPasswordModal.classList.remove('active');
        });
    }
    
    // Password recovery steps
    const nextStepBtns = document.querySelectorAll('.next-step');
    const resetPasswordBtn = document.getElementById('reset-password-btn');
    
    nextStepBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            const currentStep = document.querySelector('.step.active');
            const nextStep = currentStep.nextElementSibling;
            
            if (nextStep && nextStep.classList.contains('step')) {
                currentStep.classList.remove('active');
                nextStep.classList.add('active');
            }
        });
    });
    
    if (resetPasswordBtn) {
        resetPasswordBtn.addEventListener('click', function() {
            const currentStep = document.querySelector('.step.active');
            const nextStep = currentStep.nextElementSibling;
            
            if (nextStep && nextStep.classList.contains('step')) {
                currentStep.classList.remove('active');
                nextStep.classList.add('active');
                
                // Simulate successful password reset
                setTimeout(() => {
                    showNotification('Contraseña cambiada exitosamente');
                }, 1000);
            }
        });
    }
    
    // Verification code input auto-focus
    const codeInputs = document.querySelectorAll('.code-input');
    codeInputs.forEach((input, index) => {
        input.addEventListener('input', function() {
            if (this.value.length === 1 && index < codeInputs.length - 1) {
                codeInputs[index + 1].focus();
            }
        });
        
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && this.value === '' && index > 0) {
                codeInputs[index - 1].focus();
            }
        });
    });
    
    // Form submission
    const authForms = document.querySelectorAll('.auth-form-content');
    authForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.auth-btn');
            submitBtn.classList.add('loading');
            
            // Simulate API call
            setTimeout(() => {
                submitBtn.classList.remove('loading');
                showNotification('Operación completada exitosamente');
                
                if (form.closest('.login-form')) {
                    // Redirect after successful login
                    setTimeout(() => {
                        window.location.href = 'index.html';
                    }, 1000);
                } else if (form.closest('.signup-form')) {
                    // Switch to login after successful signup
                    signupForm.classList.remove('active');
                    loginForm.classList.add('active');
                }
            }, 2000);
        });
    });
}

function resetPasswordSteps() {
    const steps = document.querySelectorAll('.step');
    steps.forEach((step, index) => {
        if (index === 0) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
    
    // Clear inputs
    document.getElementById('recovery-email').value = '';
    document.getElementById('new-password').value = '';
    document.getElementById('confirm-new-password').value = '';
    
    const codeInputs = document.querySelectorAll('.code-input');
    codeInputs.forEach(input => input.value = '');
}

// Initialize login page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // ... existing initialization code ...
    initLoginPage();
});