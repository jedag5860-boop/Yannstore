// Data Handling
let timerInterval;
let paymentTimeout;

// Element References
const modalContainer = document.getElementById('modal-container');
const orderModal = document.getElementById('order-modal');
const paymentModal = document.getElementById('payment-modal');
const successModal = document.getElementById('success-modal');
const csPopup = document.getElementById('cs-popup');

function hideAllModals() {
    orderModal.classList.add('hidden');
    paymentModal.classList.add('hidden');
    successModal.classList.add('hidden');
    clearInterval(timerInterval);
    clearTimeout(paymentTimeout);
}

function closeModals() {
    modalContainer.classList.add('hidden');
    hideAllModals();
}

function openOrder(productName, price) {
    hideAllModals();
    document.getElementById('summary-product').innerText = productName;
    document.getElementById('summary-price').innerText = `$${price}.00`;
    
    modalContainer.classList.remove('hidden');
    orderModal.classList.remove('hidden');
}

function openPayment() {
    hideAllModals();
    paymentModal.classList.remove('hidden');
    
    // Countdown simulation
    let time = 300; // 5 minutes
    const cdDisplay = document.getElementById('countdown');
    timerInterval = setInterval(() => {
        let min = Math.floor(time / 60);
        let sec = time % 60;
        cdDisplay.innerText = `Time remaining: 0${min}:${sec < 10 ? '0' : ''}${sec}`;
        time--;
        if(time < 0) clearInterval(timerInterval);
    }, 1000);

    // Simulate automatic payment success after 4 seconds
    paymentTimeout = setTimeout(() => {
        openSuccess();
    }, 4000);
}

function openSuccess() {
    hideAllModals();
    successModal.classList.remove('hidden');
    
    // Re-trigger the SVG drawing animation
    const check = document.querySelector('.path-check');
    check.style.animation = 'none';
    check.offsetHeight; // trigger reflow
    check.style.animation = null; 
}

function toggleCS() {
    if(csPopup.classList.contains('scale-0')) {
        csPopup.classList.remove('scale-0');
        csPopup.classList.add('scale-100');
    } else {
        csPopup.classList.remove('scale-100');
        csPopup.classList.add('scale-0');
    }
}

// --- Animated Canvas Network Background ---
const canvas = document.getElementById('network-bg');
const ctx = canvas.getContext('2d');
let particlesArray;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
    }
    draw() {
        ctx.fillStyle = '#00ff41';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    particlesArray = [];
    let numberOfParticles = (canvas.width * canvas.height) / 12000;
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateNetwork() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
        
        // Draw connecting lines
        for (let j = i; j < particlesArray.length; j++) {
            const dx = particlesArray[i].x - particlesArray[j].x;
            const dy = particlesArray[i].y - particlesArray[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(0, 255, 65, ${1 - distance/100})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                ctx.stroke();
                ctx.closePath();
            }
        }
    }
    requestAnimationFrame(animateNetwork);
}

init();
animateNetwork();