document.addEventListener('DOMContentLoaded', function() {
    

    // ======================= HOMEPAGE FUNCTIONALITY =======================
    
    // Banner Slider
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let currentSlide = 0;
    
    if (slides.length > 0) {
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            slides[index].classList.add('active');
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        }
        
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);
        
        setInterval(nextSlide, 5000);
    }

    // Order functionality
    const minusBtns = document.querySelectorAll('.minus');
    const plusBtns = document.querySelectorAll('.plus');
    const orderBtn = document.getElementById('order-btn');
    const invoice = document.getElementById('invoice');
    const closeInvoiceBtn = document.getElementById('close-invoice');
    
    if (orderBtn) {
        function updateTotal() {
            let total = 0;
            const orderItems = document.querySelectorAll('.order-item');
            
            orderItems.forEach(item => {
                const price = parseFloat(item.querySelector('.price').textContent.replace('d', ''));
                const quantity = parseInt(item.querySelector('.qty').textContent);
                total += price * quantity;
            });
            
            document.getElementById('total').textContent = total.toFixed(2) + 'd';
        }
        
        minusBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const qtyElement = this.parentElement.querySelector('.qty');
                let qty = parseInt(qtyElement.textContent);
                
                if (qty > 0) {
                    qty--;
                    qtyElement.textContent = qty;
                    updateTotal();
                }
            });
        });
        
        plusBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const qtyElement = this.parentElement.querySelector('.qty');
                let qty = parseInt(qtyElement.textContent);
                
                qty++;
                qtyElement.textContent = qty;
                updateTotal();
            });
        });
        
        orderBtn.addEventListener('click', function() {
            const orderItems = document.querySelectorAll('.order-item');
            const invoiceItems = document.getElementById('invoice-items');
            let invoiceHTML = '';
            let total = 0;
            
            orderItems.forEach(item => {
                const name = item.querySelector('span').textContent;
                const price = parseFloat(item.querySelector('.price').textContent.replace('D', ''));
                const quantity = parseInt(item.querySelector('.qty').textContent);
                
                if (quantity > 0) {
                    const itemTotal = price * quantity;
                    total += itemTotal;
                    
                    invoiceHTML += `
                        <div class="invoice-item">
                            <span>${name} x ${quantity}</span>
                            <span>${itemTotal.toFixed(2)}D</span>
                        </div>
                    `;
                }
            });
            
            if (invoiceHTML) {
                invoiceItems.innerHTML = invoiceHTML;
                document.getElementById('invoice-total').textContent = total.toFixed(2) + 'D';
                invoice.classList.remove('hidden');
            } else {
                alert('Veuillez sélectionner au moins un article');
            }
        });
        
        closeInvoiceBtn.addEventListener('click', function() {
            invoice.classList.add('hidden');
            
            document.querySelectorAll('.qty').forEach(qty => {
                qty.textContent = '0';
            });
            
            updateTotal();
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ======================= MENU PAGE FUNCTIONALITY =======================
    
    // Check if we are on the menu page
    if (document.querySelector('.menu-grid')) {
        
        const filterBtns = document.querySelectorAll('.filter-btn');
        const sortDropdown = document.getElementById('sort');
        const menuItems = document.querySelectorAll('.menu-item');
        
        // Filter functionality
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                menuItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
        
        // Sort functionality
        sortDropdown.addEventListener('change', function() {
            const sortValue = this.value;
            const menuGrid = document.querySelector('.menu-grid');
            const itemsArray = Array.from(menuItems);
            
            itemsArray.sort((a, b) => {
                if (sortValue === 'price-asc') {
                    return parseFloat(a.getAttribute('data-price')) - parseFloat(b.getAttribute('data-price'));
                } else if (sortValue === 'price-desc') {
                    return parseFloat(b.getAttribute('data-price')) - parseFloat(a.getAttribute('data-price'));
                } else if (sortValue === 'name') {
                    return a.getAttribute('data-name').localeCompare(b.getAttribute('data-name'));
                } else {
                    return 0;
                }
            });
            
            itemsArray.forEach(item => menuGrid.appendChild(item));
        });
        
        // Add to cart button functionality
        const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
        
        addToCartBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const itemName = this.closest('.menu-item').querySelector('h3').textContent;
                alert(`"${itemName}" a été ajouté à votre commande !`);
            });
        });
    }

    // ======================= CONTACT PAGE FUNCTIONALITY =======================
    
    // Check if we are on the contact page
    if (document.getElementById('contact-form')) {
        
        const contactForm = document.getElementById('contact-form');
        const formMessage = document.getElementById('form-message');
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('error');
            });
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            let isValid = true;
            
            if (name === '') {
                showError('name', 'Veuillez entrer votre nom');
                isValid = false;
            }
            
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email === '' || !emailPattern.test(email)) {
                showError('email', 'Veuillez entrer une adresse email valide');
                isValid = false;
            }
            
            if (message === '') {
                showError('message', 'Veuillez entrer votre message');
                isValid = false;
            }
            
            if (isValid) {
                formMessage.textContent = 'Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.';
                formMessage.className = 'form-message success';
                formMessage.classList.remove('hidden');
                
                contactForm.reset();
                
                setTimeout(() => {
                    formMessage.classList.add('hidden');
                }, 5000);
            } else {
                formMessage.textContent = 'Veuillez corriger les erreurs dans le formulaire.';
                formMessage.className = 'form-message error';
                formMessage.classList.remove('hidden');
            }
        });
        
        function showError(fieldId, message) {
            const field = document.getElementById(fieldId);
            const formGroup = field.closest('.form-group');
            const errorMessage = formGroup.querySelector('.error-message');
            
            formGroup.classList.add('error');
            errorMessage.textContent = message;
        }
    }

});

// ======================= GOOGLE MAPS FUNCTIONALITY =======================
// This function is called by the Google Maps API script in contact.html
function initMap() {
    const mapElement = document.getElementById('map');
    if (mapElement) {
        // Location of the cafe ( coordinates as example)
        const cafeLocation = { lat: 48.8566, lng: 2.3522 }; 
        
        const map = new google.maps.Map(mapElement, {
            zoom: 15,
            center: cafeLocation
        });
        
        const marker = new google.maps.Marker({
            position: cafeLocation,
            map: map,
            title: 'Café Local'
        });
    }
}
const script = document.createElement('script');
script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap`;
script.async = true;
document.head.appendChild(script);  