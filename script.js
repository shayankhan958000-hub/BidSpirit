/* =========================================================
   BIDSPIRIT - COMPLETE INTERACTIVE SCRIPT
========================================================= */

// 1. Auction Products Database (Fine Art, Antiques, Furniture, Collectibles)
const auctionProducts = [
    {
        id: 1,
        title: "18th Century Royal Oil Portrait",
        category: "Fine Art",
        price: "Rs. 95,000",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0NMd6sAMiwmMDKmv9yk3GnR-UMGDcSUX_fJv5dDACpHSPDzdsJ46SQn-2&s=10",
        description: "Museum-grade European oil painting on canvas in an original hand-carved gold leaf frame. Includes certificate of authenticity."
    },
    {
        id: 2,
        title: "Ming Dynasty Blue & White Porcelain Vase",
        category: "Antiques",
        price: "Rs. 145,000",
        image: "./imges/21.webp",
        description: "Rare hand-painted imperial cobalt porcelain vase featuring traditional dragon and cloud motifs."
    },
    {
        id: 3,
        title: "Victorian Chesterfield Emerald Sofa",
        category: "Furniture",
        price: "Rs. 210,000",
        image: "./imges/22.webp",
        description: "Deep-buttoned emerald velvet upholstery crafted over a seasoned mahogany frame with brass casters."
    },
    {
        id: 4,
        title: "Renaissance Golden Landscape",
        category: "Fine Art",
        price: "Rs. 115,000",
        image: "./imges/23.webp",
        description: "Captivating golden-hour pastoral scenery painted with rich mineral pigments."
    },
    {
        id: 5,
        title: "1920s Swiss Brass Pocket Chronometer",
        category: "Collectibles",
        price: "Rs. 75,000",
        image: "./imges/24.webp",
        description: "Mechanical 17-jewel movement pocket watch encased in solid engraved antique brass."
    },
    {
        id: 6,
        title: "Imperial Carved Teakwood Armchair",
        category: "Furniture",
        price: "Rs. 88,000",
        image: "./imges/25.webp",
        description: "Hand-sculpted floral backrest with woven cane seating from the colonial heritage collection."
    }
];

// 2. Render Popular Auction Products
function renderProducts() {
    const grid = document.getElementById("productGrid");
    if (!grid) return;

    const searchVal = (document.getElementById("searchInput")?.value || "").toLowerCase();
    const categoryVal = document.getElementById("categoryFilter")?.value || "All";

    const filtered = auctionProducts.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchVal) ||
                              item.description.toLowerCase().includes(searchVal);
        const matchesCat = categoryVal === "All" || item.category === categoryVal;
        return matchesSearch && matchesCat;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; opacity: 0.8;">No matching auction items found.</p>`;
        return;
    }

    grid.innerHTML = filtered.map(item => `
        <div class="product-card reveal active" onclick="openProductModal(${item.id})">
            <img src="${item.image}" alt="${item.title}">
            <div class="product-info">
                <small class="gold-text">${item.category.toUpperCase()}</small>
                <h3>${item.title}</h3>
                <p>${item.description.substring(0, 80)}...</p>
                <div class="price">Base Price: ${item.price}</div>
                <button class="gold-btn-sm">Inspect & Bid →</button>
            </div>
        </div>
    `).join("");
}

// Filter from Category Cards on Home Page
function filterByCategory(category) {
    const filterSelect = document.getElementById("categoryFilter");
    if (filterSelect) {
        filterSelect.value = category;
        renderProducts();
    }
    document.getElementById("popular")?.scrollIntoView({ behavior: "smooth" });
}

// 3. Product & Item Details Pop-up Modals
function openProductModal(id) {
    const item = auctionProducts.find(p => p.id === id);
    if (!item) return;
    openStaticModal(
        item.title,
        item.category,
        `Base Price: ${item.price}`,
        item.description,
        item.image
    );
}

function openStaticModal(title, category, priceText, description, imageUrl) {
    const details = document.getElementById("productDetails");
    const modal = document.getElementById("productModal");
    if (!details || !modal) return;

    details.innerHTML = `
        <img src="${imageUrl}" alt="${title}">
        <span class="gold-text">${category.toUpperCase()}</span>
        <h2>${title}</h2>
        <p style="line-height: 1.75; margin-bottom: 14px; color: #4a533b;">${description}</p>
        <div class="price" style="color: #5C6B3C !important; font-size: 18px !important; margin-bottom: 18px;">${priceText}</div>
        <button class="gold-btn" style="width: 100%;" onclick="placeQuickBid('${title.replace(/'/g, "\\'")}')">
            Place Live Bid Now
        </button>
    `;
    modal.style.display = "flex";
    modal.classList.add("open");
}

function placeQuickBid(title) {
    const currentUser = localStorage.getItem("bidspiritUser") || "Guest";
    alert(`Thank you, ${currentUser}! Your bid interest for "${title}" has been registered in real time.`);
    closeModal("productModal");
}

function openAuth() {
    const modal = document.getElementById("authModal");
    if (modal) {
        modal.style.display = "flex";
        modal.classList.add("open");
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = "none";
        modal.classList.remove("open");
    }
}

// Close modal when clicking outside the modal box
window.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal")) {
        e.target.style.display = "none";
        e.target.classList.remove("open");
    }
});

// Close modal with Escape key
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        document.querySelectorAll(".modal").forEach(modal => {
            modal.style.display = "none";
            modal.classList.remove("open");
        });
    }
});

// 4. Personalized First Name Display (Persistent across page load & pages)
function applyUserName(name) {
    const cleanName = name.trim();
    if (!cleanName) return;
    localStorage.setItem("bidspiritUser", cleanName);

    const headerUser = document.getElementById("userName");
    if (headerUser) {
        headerUser.textContent = `Welcome, ${cleanName}`;
    }

    const welcomeHeading = document.getElementById("welcomeMessage");
    if (welcomeHeading) {
        welcomeHeading.textContent = `Welcome to BidSpirit, ${cleanName}!`;
    }
}

function setHomeUserName() {
    const input = document.getElementById("homeFirstName");
    if (input && input.value.trim()) {
        applyUserName(input.value);
        input.value = "";
    } else {
        alert("Please enter your first name.");
    }
}

function loginUser() {
    const fName = document.getElementById("firstName")?.value;
    if (fName && fName.trim()) {
        applyUserName(fName);
        closeModal("authModal");
    } else {
        alert("Please enter your first name.");
    }
}

// 5. Visitor Counter at Top Right
function initVisitorCounter() {
    let count = parseInt(localStorage.getItem("bidspiritVisitors") || "1024", 10);
    count += 1;
    localStorage.setItem("bidspiritVisitors", count);

    const badge = document.getElementById("visitorCount");
    if (badge) {
        badge.textContent = `Visitors: ${count.toLocaleString()}`;
    }
}

// 6. Menu Active Color on Click & Fade-In / Fade-Out on Scroll
function initNavbarEffects() {
    const navLinks = document.querySelectorAll(".navbar a");
    const navbar = document.getElementById("navbar");

    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            navLinks.forEach(l => l.classList.remove("active"));
            this.classList.add("active");
        });
    });

    let lastScroll = 0;
    window.addEventListener("scroll", () => {
        const currentScroll = window.pageYOffset;
        if (navbar) {
            if (currentScroll > lastScroll && currentScroll > 250) {
                navbar.classList.add("nav-faded");
            } else {
                navbar.classList.remove("nav-faded");
            }
        }
        lastScroll = currentScroll;
    });
}

// 7. Scroll Reveal Animation Observer
function initScrollReveal() {
    const targets = document.querySelectorAll(
        ".section-heading, .category-card, .completed-card, .gallery-grid img, .about-content, .contact-info, #feedbackForm, .auction-banner, .sitemap-grid div"
    );

    targets.forEach(el => el.classList.add("reveal"));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.12 });

    targets.forEach(el => observer.observe(el));
}

// 8. Continuous Bottom Ticker with Date, Time & HTML5 Geolocation
function initTicker() {
    let userLocation = "Karachi, Pakistan (Default)";

    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const lat = pos.coords.latitude.toFixed(3);
                const lon = pos.coords.longitude.toFixed(3);
                userLocation = `Lat: ${lat}°, Lon: ${lon}°`;
            },
            () => {
                userLocation = "Location Access Declined";
            }
        );
    }

    function updateTickerText() {
        const now = new Date();
        const dateStr = now.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });
        const timeStr = now.toLocaleTimeString("en-US");
        const ticker = document.getElementById("tickerText");

        if (ticker) {
            ticker.textContent = `✦ BIDSPIRIT LIVE AUCTIONS  |  📅 ${dateStr}  |  ⏰ ${timeStr}  |  📍 Location: ${userLocation}  |  Fine Art • Antiques • Luxury Furniture • Collectibles ✦`;
        }
    }

    updateTickerText();
    setInterval(updateTickerText, 1000);
}

// 9. Viewer Feedback Form Submission
document.getElementById("feedbackForm")?.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("fbName")?.value || "Collector";
    alert(`Thank you, ${name}! Your feedback has been submitted to BidSpirit.`);
    this.reset();
});

// Initialize Everything on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
    const savedUser = localStorage.getItem("bidspiritUser");
    if (savedUser) {
        applyUserName(savedUser);
    }

    initVisitorCounter();
    renderProducts();
    initNavbarEffects();
    initScrollReveal();
    initTicker();
});








// NAME REGEX
const nameRegex = /^[A-Za-z\s]{3,30}$/;

// EMAIL REGEX
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// PASSWORD REGEX
// Minimum 8 characters, 1 uppercase, 1 lowercase,
// 1 number and 1 special character
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;


// HOME USER NAME FUNCTION
function setHomeUserName() {
    const input = document.getElementById("homeFirstName");
    const name = input.value.trim();

    if (nameRegex.test(name)) {
        applyUserName(name);
        input.value = "";
    } else {
        alert("Please enter a valid name (3-30 letters).");
    }
}


// LOGIN USER FUNCTION
function loginUser() {

    const fName = document.getElementById("firstName")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value;

    if (!nameRegex.test(fName || "")) {
        alert("Please enter a valid name.");
        return;
    }

    if (!emailRegex.test(email || "")) {
        alert("Please enter a valid email address.");
        return;
    }

    if (!passwordRegex.test(password || "")) {
        alert("Password must contain 8 characters, uppercase, lowercase, number and special character.");
        return;
    }

    applyUserName(fName);
    closeModal("authModal");

    alert("Login Successful!");
}


