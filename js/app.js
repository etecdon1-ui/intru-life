// REPLACE THIS WITH YOUR DEPLOYED GOOGLE APPS SCRIPT WEB APP URL
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz0c1P60z2QdfQ8BRy6CDnmguaUtrHif1Qmhz0Crb-dVf6VX1P6YLqLMk4SLDM3-3ur/exec";https://script.google.com/macros/s/AKfycbz0c1P60z2QdfQ8BRy6CDnmguaUtrHif1Qmhz0Crb-dVf6VX1P6YLqLMk4SLDM3-3ur/exec

const FALLBACK_PRODUCTS = [
  {
    id: "IL-001",
    name: "Aurelia Custom Maple Drum Kit",
    category: "Percussion",
    price: 85000,
    image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=800&q=80",
    description: "5-piece North American rock maple shells with 24k gold-plated lugs and hand-rubbed satin lacquer."
  },
  {
    id: "IL-002",
    name: "Vespera Sovereign Electric Guitar",
    category: "Strings",
    price: 62000,
    image: "https://images.unsplash.com/photo-1550291652-6ea9114a47b1?auto=format&fit=crop&w=800&q=80",
    description: "Flamed mahogany body, custom Alnico V humbuckers, and ebony fretboard with mother-of-pearl inlays."
  },
  {
    id: "IL-003",
    name: "Monarch 5-String Jazz Bass",
    category: "Strings",
    price: 58500,
    image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?auto=format&fit=crop&w=800&q=80",
    description: "Active 3-band EQ preamp with roasted maple neck for deep, articulate low-end studio warmth."
  },
  {
    id: "IL-004",
    name: "Velour Brass Tenor Saxophone",
    category: "Brass & Woodwind",
    price: 74000,
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80",
    description: "Hand-engraved French brass bell, Italian Pisoni leather pads, and dark vintage gold lacquer."
  },
  {
    id: "IL-005",
    name: "Nocturne Grand Auditorium Acoustic",
    category: "Strings",
    price: 46000,
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=800&q=80",
    description: "Solid Sitka spruce top paired with Indian rosewood back and sides for resonant acoustic projection."
  },
  {
    id: "IL-006",
    name: "Opus 88 Weighted Stage Keyboard",
    category: "Keys",
    price: 69000,
    image: "https://images.unsplash.com/photo-1552422535-c45813c61732?auto=format&fit=crop&w=800&q=80",
    description: "Graded hammer-action ivory-feel keys with flagship concert grand and vintage Rhodes sound engines."
  }
];

let storeProducts = [];
let cart = JSON.parse(localStorage.getItem("intruLifeCart")) || [];

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  fetchStoreData();
  setupForms();
});

async function fetchStoreData() {
  try {
    if (!APPS_SCRIPT_URL.startsWith("http")) throw new Error("Using local fallback");
    const res = await fetch(APPS_SCRIPT_URL);
    const data = await res.json();
    if (data.status === "success") {
      storeProducts = data.products;
      renderProducts(storeProducts);
      renderReviews(data.reviews);
      return;
    }
  } catch (err) {
    storeProducts = FALLBACK_PRODUCTS;
    renderProducts(storeProducts);
  }
}

function renderProducts(products) {
  const featuredContainer = document.getElementById("featured-products");
  const catalogContainer = document.getElementById("catalog-products");

  const createCard = (item) => `
    <article class="product-card">
      <img src="${item.image}" alt="${item.name}" class="product-img" loading="lazy">
      <div class="product-body">
        <span class="product-cat">${item.category}</span>
        <h3 class="product-title">${item.name}</h3>
        <p class="product-desc">${item.description}</p>
        <div class="product-footer">
          <span class="product-price">₱${Number(item.price).toLocaleString()}</span>
          <button class="btn-outline" onclick="addToCart('${item.id}')">Acquire</button>
        </div>
      </div>
    </article>
  `;

  if (featuredContainer) {
    featuredContainer.innerHTML = products.slice(0, 3).map(createCard).join("");
  }
  if (catalogContainer) {
    catalogContainer.innerHTML = products.map(createCard).join("");
  }
}

function filterProducts(category, btn) {
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const filtered = category === "All"
    ? storeProducts
    : storeProducts.filter(p => p.category === category);
  renderProducts(filtered);
}

function renderReviews(reviews) {
  const container = document.getElementById("reviews-list");
  if (!container || !reviews || !reviews.length) return;
  container.innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="stars">${"★".repeat(r.rating || 5)}</div>
      <p class="review-text">"${r.comment}"</p>
      <div class="review-author">${r.author} — ${r.role}</div>
    </div>
  `).join("");
}

/* Cart & GCash Checkout System */
function addToCart(productId) {
  const product = storeProducts.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  openCartModal();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCartModal();
}

function saveCart() {
  localStorage.setItem("intruLifeCart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = count);
}

function openCartModal() {
  const modal = document.getElementById("cart-modal");
  if (!modal) return;
  renderCartModal();
  modal.classList.add("open");
}

function closeCartModal() {
  const modal = document.getElementById("cart-modal");
  if (modal) modal.classList.remove("open");
}

function renderCartModal() {
  const listEl = document.getElementById("cart-items-list");
  const totalEl = document.getElementById("cart-total-amount");
  const checkoutSection = document.getElementById("gcash-checkout-section");

  if (!listEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = `<p style="color:var(--text-muted); text-align:center; padding:1.5rem 0;">Your private vault is currently empty.</p>`;
    totalEl.textContent = "₱0";
    if (checkoutSection) checkoutSection.style.display = "none";
    return;
  }

  if (checkoutSection) checkoutSection.style.display = "block";
  let total = 0;

  listEl.innerHTML = cart.map(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    return `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong><br>
          <small style="color:var(--text-muted);">Qty: ${item.qty} × ₱${item.price.toLocaleString()}</small>
        </div>
        <div>
          <span style="color:var(--gold-light); margin-right:12px;">₱${subtotal.toLocaleString()}</span>
          <button onclick="removeFromCart('${item.id}')" style="background:none;border:none;color:#e06c75;cursor:pointer;">✕</button>
        </div>
      </div>
    `;
  }).join("");

  totalEl.textContent = `₱${total.toLocaleString()}`;
}

function setupForms() {
  // GCash Order Submission
  const checkoutForm = document.getElementById("gcash-order-form");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (cart.length === 0) return;

      const btn = checkoutForm.querySelector("button[type='submit']");
      btn.textContent = "Recording Order...";
      btn.disabled = true;

      const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
      const payload = {
        action: "place_order",
        customerName: document.getElementById("cust-name").value,
        email: document.getElementById("cust-email").value,
        phone: document.getElementById("cust-phone").value,
        address: document.getElementById("cust-address").value,
        gcashRef: document.getElementById("gcash-ref").value,
        items: cart.map(i => `${i.name} (x${i.qty})`),
        total: total
      };

      try {
        if (APPS_SCRIPT_URL.startsWith("http")) {
          await fetch(APPS_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
        }
        alert(`Order confirmed! Reference #${payload.gcashRef} has been logged for verification. Thank you for choosing Intru Life.`);
        cart = [];
        saveCart();
        checkoutForm.reset();
        closeCartModal();
      } catch (err) {
        alert("Network error submitting order. Please try again.");
      } finally {
        btn.textContent = "Confirm GCash Payment";
        btn.disabled = false;
      }
    });
  }

  // Review Submission
  const reviewForm = document.getElementById("review-form");
  if (reviewForm) {
    reviewForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const payload = {
        action: "add_review",
        author: document.getElementById("rev-author").value,
        role: document.getElementById("rev-role").value,
        rating: document.getElementById("rev-rating").value,
        comment: document.getElementById("rev-comment").value
      };

      if (APPS_SCRIPT_URL.startsWith("http")) {
        await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      }

      const list = document.getElementById("reviews-list");
      if (list) {
        list.insertAdjacentHTML("afterbegin", `
          <div class="review-card">
            <div class="stars">${"★".repeat(payload.rating)}</div>
            <p class="review-text">"${payload.comment}"</p>
            <div class="review-author">${payload.author} — ${payload.role}</div>
          </div>
        `);
      }
      reviewForm.reset();
      alert("Thank you. Your testimonial has been published.");
    });
  }

  // Contact Inquiry Form
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const payload = {
        action: "contact_inquiry",
        name: document.getElementById("inq-name").value,
        email: document.getElementById("inq-email").value,
        subject: document.getElementById("inq-subject").value,
        message: document.getElementById("inq-message").value
      };

      if (APPS_SCRIPT_URL.startsWith("http")) {
        await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      }
      contactForm.reset();
      alert("Your private concierge inquiry has been received. We will respond within 24 hours.");
    });
  }
}