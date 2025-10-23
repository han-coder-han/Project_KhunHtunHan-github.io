// Hamburger menu
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function myFunction() {
    const navLinks = document.getElementById("navlinks");
    navLinks.classList.toggle("responsive")
}

// First Time Visitor
function showDiscountModal() {
    if (!localStorage.getItem('visited')) {
        const modal = document.getElementById('discountModal');
        modal.style.display = 'flex';
    }
}
function claimDiscount() {
    const email = document.getElementById('emailInput').value.trim();

    if (email.includes('@')) {
        alert ('Thank you! Your 10% discount code: WELCOME 10');
        localStorage.setItem('visited', 'true');
        closeModal();
    } else {
        alert('Please enter valid email.');
    }
}

function closeModal() {
    document.getElementById('discountModal').style.display = 'none';
}   

// Cart
function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if(existing) {
        existing.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${name} added to cart!`);
    updateCartDisplay();
}

function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
}
function updateQuantity(name, quantity) {
    if (quantity < 1) return removeFromCart(name);

    const item = cart.find(item => item.name === name);
    if (item) {
        item.quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
    }
}
function calculateTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}
function updateCartDisplay(){
const cartBody = document.getElementById('cart-body');
const totalElement = document.getElementById('total');

if (!cartBody) return;

if (cart.length === 0) {
    cartBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">Your cart is empty</td></tr>' ;
    totalElement.textContent = '0.00';
    return;
}

cartBody.innerHTML = '';
cart.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
    <td>${item.name}</td>
    <td>$${item.price}</td>
    <td><input type="number" class="qty-input" value="${item.quantity}" min="1"
    onchange="updateQuantity('${item.name}', parseInt(this.value))"></td>
    <td>$${(item.price * item.quantity).toFixed(2)}</td>
    <td><button class="btn1" onclick="removeFromCart('${item.name}')">Remove</button></td>
    `;
    cartBody.appendChild(row);
});
totalElement.textContent = calculateTotal().toFixed(2);
}

function clearCart() {
    if (cart.length === 0 ) return alert('Cart is empty!');

    if(confirm('Clear entire cart?')) {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        alert('Cart cleared');
    }
}

// function gotoCart() {
//     window.location.href = "cart.html";
// }
function proceedToCheckout() {
    if (cart.length === 0) return alert('Cart is empty!');

    alert(`Thank you! Total: $${calculateTotal().toFixed(2)}`);
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
}

// Search
function initializeSearch() {
    const searchInput = document.getElementById("searchinput");

    if (searchInput){
        searchInput.addEventListener("keyup", function(){
            const searchTerm = this.value.toLowerCase();
            const items = document.querySelectorAll(".sixcol, .col-lg-2");

            items.forEach(item => {
                const title = item.querySelector("h4, h3")?.textContent.toLowerCase() || '';
                item.style.display = title.includes(searchTerm) ? "block" : "none" ;
            });
        });
    }
}

// Events
function registerEvent(eventName) {
    const eventInput = document.getElementById('eventName');
    if (eventInput) eventInput.value = eventName;

    document.getElementById('eventRegistrationForm')?.scrollIntoView({behavior: 'smooth'});
}

function submitEventRegistration() {
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const eventName = document.getElementById('eventName').value;

    if(!firstName || !lastName || !email || !eventName) {
        return alert('Please fill all required fields.');
    }
    alert(`Thank you ${firstName} ${lastName}! Registered for "${eventName}". We will contact you at ${email}.`);
    document.getElementById('eventRegistrationForm').reset();
}

// Offer
function subscribeToPlan(planName) {
    const planSelect = document.getElementById('sub-plan');
    if (planSelect) planSelect.value = planName;

    document.querySelector('.contact')?.scrollIntoView({behavior: 'smooth'});
}
    function submitSubscription(){
    const name = document.getElementById('sub-name').value;
    const email = document.getElementById('sub-email').value;
    const plan = document.getElementById('sub-plan').value;

    if(!name || !email || !plan){
        return alert('Please Fill Name, Email and Plan.');
    }

    alert(`Thank you ${name}! Your ${plan} subscription received. We will contact you at ${email}.`);
    document.getElementById('subscriptionForm').reset();
}




document.addEventListener('DOMContentLoaded', function() {
    initializeSearch();
    updateCartDisplay();

document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function(){
        const name= this.getAttribute('data-name');
        const price= parseFloat(this.getAttribute('data-price'));
        addToCart(name, price);
    });
});
    const clearBtn = document.getElementById('clear-cart');
    if (clearBtn) clearBtn.addEventListener('click', clearCart);

    // document.querySelectorAll('.btn[href="cart.html"]').forEach(btn =>{
    //     btn.addEventListener('click', function(e){
    //         e.preventDefault();
    //         gotoCart();
    //     });
    // });
    const eventForm = document.getElementById('eventRegistrationForm');
    if (eventForm) {
        eventForm.addEventListener('submit', function(e){
            e.preventDefault();
            submitEventRegistration();
        });
    }
    const subForm = document.getElementById('subscriptionForm');
    if (subForm) {
        subForm.addEventListener('submit', function(e){
            e.preventDefault();
            submitSubscription();
        });
    }
    document.querySelectorAll('.subscribe-btn').forEach(btn =>{
        btn.addEventListener('click', function(){
            subscribeToPlan(this.getAttribute('data-plan'));
        });
    });
    document.querySelector('.close')?.addEventListener('click', closeModal);
window.addEventListener('click', function(e) {
    if (e.target === document.getElementById('discountModal')) closeModal();
});

setTimeout(showDiscountModal, 1000);
});







