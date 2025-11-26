// ----------------- LOAD JSON DATA -----------------
fetch("data.json")
    .then(res => res.json())
    .then(data => {
        loadTickets(data.prices);
        loadGallery(data.gallery);
        loadReviews(data.reviews);
        loadAboutSlider(data.aboutImages);
        loadHomeCarousel(data.homeCarousel);
    });

// ----------------- TICKET RENDER -----------------
function loadTickets(prices) {
    const container = document.getElementById("ticketContainer");
    container.innerHTML = "";
    prices.forEach(p => {
        container.innerHTML += `
            <div class="ticket-card">
                <h3>${p.title}</h3>
                <p>${p.desc}</p>
                <h2>$${p.price}</h2>
                <button>Book Now</button>
            </div>
        `;
    });
}

// ----------------- GALLERY RENDER -----------------
function loadGallery(images) {
    const grid = document.getElementById("galleryGrid");
    grid.innerHTML = images.map(img =>
        `<img src="${img}" alt="gallery">`
    ).join('');
}

// ----------------- REVIEWS RENDER -----------------
function loadReviews(reviews) {
    const container = document.getElementById("reviewContainer");
    container.innerHTML = reviews.map(r =>
        `<div class="review-card">
            <h3>${r.name}</h3>
            <p>"${r.text}"</p>
        </div>`).join('');
}

// ----------------- ABOUT IMAGE SLIDER -----------------
function loadAboutSlider(images) {
    const slider = document.getElementById("aboutSlider");
    slider.innerHTML = images.map(img =>
        `<img src="${img}" alt="about">`
    ).join('');

    let index = 0;
    const slides = slider.querySelectorAll("img");
    slides.forEach(img => img.style.display = "none");
    slides[0].style.display = "block";

    setInterval(() => {
        slides.forEach(img => img.style.display = "none");
        index = (index + 1) % slides.length;
        slides[index].style.display = "block";
    }, 3000);
}



// ----------------- HOME CAROUSEL -----------------
function loadHomeCarousel(images) {
    const carousel = document.getElementById("homeCarousel");
    carousel.innerHTML = images.map((img, i) =>
        `<img src="${img}" class="${i===0?'active':''}" alt="home image">`
    ).join('');

    let index = 0;
    const slides = carousel.querySelectorAll("img");

    setInterval(() => {
        slides.forEach(img => img.classList.remove("active"));
        index = (index + 1) % slides.length;
        slides[index].classList.add("active");
    }, 4000);
}

// ----------------- VISITOR COUNTER -----------------
let count = localStorage.getItem("visitors") || 0;
count++;
localStorage.setItem("visitors", count);
document.getElementById("visitorCount").textContent = "Visitors: " + count;

// ----------------- TICKER -----------------
function updateTicker() {
    let now = new Date();
    navigator.geolocation.getCurrentPosition(pos => {
        let loc = `Lat: ${pos.coords.latitude.toFixed(2)}, Long: ${pos.coords.longitude.toFixed(2)}`;
        document.getElementById("ticker").textContent =
            `📅 ${now.toDateString()} | 🕒 ${now.toLocaleTimeString()} | 📍 ${loc}`;
    }, () => {
        document.getElementById("ticker").textContent =
            `📅 ${now.toDateString()} | 🕒 ${now.toLocaleTimeString()} | 📍 Location unavailable`;
    });
}
updateTicker();
setInterval(updateTicker, 1000);
