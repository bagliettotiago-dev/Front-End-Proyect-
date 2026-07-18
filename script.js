const apiDestinos = [
    {
        id: 1,
        title: "Escapada a Bariloche",
        desc: "Disfrutá de 5 días en la nieve y lagos de la Patagonia. Incluye hotel 4 estrellas y pases.",
        price: 1309000,
        img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/6d/ec/3b/alojamiento-en-bariloche.jpg?w=900&h=-1&s=1"
    },
    {
        id: 2,
        title: "Sol y Playa en Cancún",
        desc: "7 noches todo incluido frente al Mar Caribe en hotel ALL INCLUSIVE. Vuelos directos y traslados incluidos.",
        price: 2752220,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGV5kp99dXMiqwlYT-Cv7s8Msf---wiZzhTbUEpHzDpOMP-7J6tRrKQoU&s=10"
    },
    {
        id: 3,
        title: "Fin de semana CARIOCA, Rio de Janeiro",
        desc: "Fin de semana largo en Copacabana. Desayuno buffet y tour guiado al Cristo Redentor.",
        price: 448000,
        img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/23/22/12/7d/caption.jpg?w=500&h=400&s=1"
    },
    {
        id: 4,
        title: "Noche Magica, Ciudad de Buenos Aires",
        desc: "7 noches de Locura total en Capital Federal. Ideal para una escapada en la ciudad que no duerme.",
        price: 720000,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCU88VSMZkrseIapNC_O0dMyjd2BIM1IVj93BpcvYA1g&s=10"
    },
    {
        id: 5,
        title: "Uh la la, Paris Francia",
        desc: "4 noches de la ciudad del amor en Paris. Ideal para una velada romantica con spa.",
        price: 840000,
        img: "https://res.cloudinary.com/dtljonz0f/image/upload/c_auto,ar_1:1,w_3840,g_auto/f_auto/q_auto/v1/gc-v1/paris/3%20giorni%20a%20Parigi%20Tour%20Eiffel?_a=BAVAZGDY0"
    },
    {
        id: 6,
        title: "ADRENALINA EXTREMA, orlando florida",
        desc: "5 noches de adrenalina en Orlando. Disfruta tambien con Universal Studios.",
        price: 1450000,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFDD8iP5juhNX4zadNth_aeQjc6soyIKMyOvvbGRKlpH3wTLjiwu2RBeDh&s=10"
    }
];

let cart = [];

const productsFlexbox = document.getElementById('products-flexbox');
const loadingIndicator = document.getElementById('loading-indicator');
const cartToggleBtn = document.getElementById('cart-toggle-btn');
const cartDropdown = document.getElementById('cart-dropdown');
const cartItemsList = document.getElementById('cart-items-list');
const cartCount = document.getElementById('cart-count');
const cartTotalVal = document.getElementById('cart-total-val');
const checkoutBtn = document.getElementById('checkout-btn');

// Formulario
const contactForm = document.getElementById('contact-form');
const inputNombre = document.getElementById('nombre');
const inputEmail = document.getElementById('email');
const inputMensaje = document.getElementById('mensaje');
const formSuccessMsg = document.getElementById('form-success-msg');

function cargarDestinos() {

    setTimeout(() => {
        loadingIndicator.classList.add('hidden');
        
        apiDestinos.forEach(destino => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${destino.img}" alt="${destino.title}" class="product-img">
                <div class="product-info">
                    <h3 class="product-title">${destino.title}</h3>
                    <p class="product-desc">${destino.desc}</p>
                    <div class="product-price-row">
                        <span class="product-price">$${destino.price.toLocaleString('es-AR')}</span>
                        <button class="btn btn-add-cart" onclick="agregarAlCarrito(${destino.id})">Reservar</button>
                    </div>
                </div>
            `;
            productsFlexbox.appendChild(card);
        });
    }, 800);
}

cartToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    cartDropdown.classList.toggle('hidden');
});

document.addEventListener('click', (e) => {
    if (!cartDropdown.contains(e.target) && e.target !== cartToggleBtn) {
        cartDropdown.classList.add('hidden');
    }
});

function agregarAlCarrito(id) {
    const itemEncontrado = apiDestinos.find(d => d.id === id);
    if (!itemEncontrado) return;

    const existe = cart.find(item => item.id === id);
    if (existe) {
        existe.quantity += 1;
    } else {
        cart.push({ ...itemEncontrado, quantity: 1 });
    }
    
    actualizarCarritoDOM();
    
    cartToggleBtn.style.transform = 'scale(1.15)';
    setTimeout(() => cartToggleBtn.style.transform = 'scale(1)', 200);
}

function eliminarDelCarrito(id) {
    cart = cart.filter(item => item.id !== id);
    actualizarCarritoDOM();
}

function actualizarCarritoDOM() {
    cartItemsList.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsList.innerHTML = '<li class="empty-cart-msg">El carrito está vacío</li>';
        cartCount.textContent = '0';
        cartTotalVal.textContent = '0';
        return;
    }

    let total = 0;
    let totalItems = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        totalItems += item.quantity;

        const li = document.createElement('li');
        li.className = 'cart-item';
        li.innerHTML = `
            <div>
                <strong>${item.title}</strong> x${item.quantity}
                <br><small class="text-muted">$${(item.price * item.quantity).toLocaleString('es-AR')}</small>
            </div>
            <button class="remove-item-btn" onclick="eliminarDelCarrito(${item.id})">❌</button>
        `;
        cartItemsList.appendChild(li);
    });

    cartCount.textContent = totalItems;
    cartTotalVal.textContent = total.toLocaleString('es-AR');
}

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Tu carrito está vacío. Elige un paquete antes de confirmar.');
        return;
    }
    alert('¡Gracias por tu confianza! Un gestor se contactara contigo para el metodo de pago.');
    cart = [];
    actualizarCarritoDOM();
    cartDropdown.classList.add('hidden');
});

function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validarCampo(input, condicion) {
    const grupo = input.parentElement;
    if (condicion) {
        grupo.classList.remove('invalid');
        return true;
    } else {
        grupo.classList.add('invalid');
        return false;
    }
}

inputNombre.addEventListener('input', () => validarCampo(inputNombre, inputNombre.value.trim().length >= 3));
inputEmail.addEventListener('input', () => validarCampo(inputEmail, validarEmail(inputEmail.value.trim())));
inputMensaje.addEventListener('input', () => validarCampo(inputMensaje, inputMensaje.value.trim().length >= 10));

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNombreValido = validarCampo(inputNombre, inputNombre.value.trim().length >= 3);
    const isEmailValido = validarCampo(inputEmail, validarEmail(inputEmail.value.trim()));
    const isMensajeValido = validarCampo(inputMensaje, inputMensaje.value.trim().length >= 10);

    if (isNombreValido && isEmailValido && isMensajeValido) {
        formSuccessMsg.classList.remove('hidden');
        contactForm.reset();
        
        setTimeout(() => {
            formSuccessMsg.classList.add('hidden');
        }, 5000);
    }
});

document.addEventListener('DOMContentLoaded', cargarDestinos);