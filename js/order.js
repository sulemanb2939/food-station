// order.js - Order processing and WhatsApp Integration

const orderModal = document.getElementById('order-modal');
const closeModalBtn = document.querySelector('.close-modal');
const orderForm = document.getElementById('order-form');
const radioInputs = document.querySelectorAll('input[name="order-type"]');
const deliveryFields = document.getElementById('delivery-fields');
const pickupMsg = document.getElementById('pickup-msg');
const modalTotalDisplay = document.getElementById('modal-total');

// Order Number Generator (Stored locally, increments on each order)
function getNextOrderNumber() {
    let lastNum = parseInt(localStorage.getItem('foodStationLastOrderNum')) || 0;
    lastNum++;
    let formattedNum = lastNum.toString().padStart(3, '0');
    return `FS-${formattedNum}`;
}

function saveOrderNumber(numStr) {
    const numPart = parseInt(numStr.replace('FS-', ''));
    localStorage.setItem('foodStationLastOrderNum', numPart);
}

// Modal Toggle Logic
function openOrderModal() {
    if (getCartItems().length === 0) {
        alert("Please add items to your cart before ordering.");
        return;
    }

    // Update Total inside modal
    modalTotalDisplay.textContent = `Rs ${getCartTotal()}`;

    orderModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeOrderModal() {
    orderModal.classList.remove('active');
    document.body.style.overflow = '';
}

closeModalBtn.addEventListener('click', (e) => {
    e.preventDefault();
    closeOrderModal();
});

// Close modal if clicked outside
orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) {
        closeOrderModal();
    }
});

// Toggle Delivery Fields
radioInputs.forEach(radio => {
    radio.addEventListener('change', (e) => {
        if (e.target.value === 'delivery') {
            deliveryFields.style.display = 'block';
            pickupMsg.style.display = 'none';
            // Set required attributes for delivery
            document.getElementById('address-town').required = true;
            document.getElementById('address-house').required = true;
            document.getElementById('address-area').required = true;
        } else {
            deliveryFields.style.display = 'none';
            pickupMsg.style.display = 'block';
            // Remove required attributes
            document.getElementById('address-town').required = false;
            document.getElementById('address-house').required = false;
            document.getElementById('address-area').required = false;
        }
    });
});

// Form Submission & WhatsApp URL Generation
orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const cartItems = getCartItems();
    if (cartItems.length === 0) return;

    // Generate New Order Number
    const orderNo = getNextOrderNumber();

    // Gather Customer Details
    const name = document.getElementById('customer-name').value;
    const phone = document.getElementById('customer-phone').value;
    const orderType = document.querySelector('input[name="order-type"]:checked').value;
    const specialInstructions = document.getElementById('special-instructions').value;
    const total = getCartTotal();

    // Format WhatsApp Message
    let message = `*Food Station Order*\n\n`;
    message += `*Order No:* ${orderNo}\n\n`;

    message += `*Items:*\n`;
    cartItems.forEach(item => {
        message += `- ${item.name} x ${item.quantity} = Rs ${item.price * item.quantity}\n`;
    });
    message += `\n*Total price: Rs ${total}*\n\n`;

    message += `*Customer details:*\n`;
    message += `Name: ${name}\n`;
    message += `Phone: ${phone}\n`;
    message += `Type: ${orderType.toUpperCase()}\n`;

    if (orderType === 'delivery') {
        const city = document.getElementById('address-city').value;
        const town = document.getElementById('address-town').value;
        const street = document.getElementById('address-street').value;
        const house = document.getElementById('address-house').value;
        const area = document.getElementById('address-area').value;

        message += `\n*Delivery Address:*\n`;
        message += `House: ${house}\n`;
        if (street) message += `Street: ${street}\n`;
        message += `Town/Colony: ${town}\n`;
        message += `Area: ${area}\n`;
        message += `City: ${city}\n`;
    }

    if (specialInstructions) {
        message += `\n*Special Instructions:* ${specialInstructions}\n`;
    }

    // Save order iteration
    saveOrderNumber(orderNo);

    // Clear Cart since order is confirmed
    localStorage.removeItem('foodStationCart');
    window.location.reload(); // Reload to reset cart UI smoothly or I can call functions

    // Open WhatsApp
    const whatsappNum = "923029676767"; // Converting 03029676767 securely
    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${whatsappNum}?text=${encodedMessage}`;

    window.open(waUrl, '_blank');
    closeOrderModal();
});

window.openOrderModal = openOrderModal;
