// ===== SAMPLE DATA =====
const listings = [
    { id: 1, seller: "Toshkent Quyosh Farm", type: "solar", typeLabel: "☀️ Quyosh", region: "tashkent", regionLabel: "Toshkent shahri", amount: 5000, price: 420, duration: "12 oy", rating: 4.9, reviews: 48 },
    { id: 2, seller: "Green Energy Samarqand", type: "solar", typeLabel: "☀️ Quyosh", region: "samarkand", regionLabel: "Samarqand", amount: 3200, price: 400, duration: "6 oy", rating: 4.7, reviews: 31 },
    { id: 3, seller: "Eco Wind Power", type: "wind", typeLabel: "💨 Shamol", region: "navoi", regionLabel: "Navoi viloyati", amount: 8000, price: 375, duration: "12 oy", rating: 4.8, reviews: 22 },
    { id: 4, seller: "Buxoro Hydro Energy", type: "hydro", typeLabel: "💧 Gidro", region: "bukhara", regionLabel: "Buxoro viloyati", amount: 12000, price: 345, duration: "cheksiz", rating: 5.0, reviews: 56 },
    { id: 5, seller: "Farg'ona Solar House", type: "solar", typeLabel: "☀️ Quyosh", region: "fergana", regionLabel: "Farg'ona viloyati", amount: 1500, price: 415, duration: "3 oy", rating: 4.6, reviews: 15 },
    { id: 6, seller: "Industrial Thermal Co.", type: "thermal", typeLabel: "🔥 Issiqlik", region: "tashkent", regionLabel: "Toshkent viloyati", amount: 20000, price: 470, duration: "12 oy", rating: 4.4, reviews: 38 },
    { id: 7, seller: "Sun Power Andijon", type: "solar", typeLabel: "☀️ Quyosh", region: "andijan", regionLabel: "Andijon viloyati", amount: 2800, price: 410, duration: "6 oy", rating: 4.8, reviews: 20 },
    { id: 8, seller: "Namangan Green", type: "wind", typeLabel: "💨 Shamol", region: "namangan", regionLabel: "Namangan viloyati", amount: 6500, price: 385, duration: "12 oy", rating: 4.5, reviews: 17 },
    { id: 9, seller: "Capital Solar Tashkent", type: "solar", typeLabel: "☀️ Quyosh", region: "tashkent", regionLabel: "Toshkent shahri", amount: 900, price: 430, duration: "1 oy", rating: 4.9, reviews: 62 },
];

// ===== RENDER LISTINGS =====
function renderListings(data) {
    const grid = document.getElementById('listingsGrid');
    if (!grid) return;
    if (data.length === 0) {
        grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-muted)"><i class="fas fa-search" style="font-size:2rem;margin-bottom:12px;display:block"></i>Ushbu filtrlarga mos taklif topilmadi.</div>';
        return;
    }
    grid.innerHTML = data.map(l => `
        <div class="listing-card">
            <div class="listing-head">
                <span class="listing-type-icon">${l.typeLabel.split(' ')[0]}</span>
                <span class="listing-badge ${l.type === 'solar' ? 'solar-badge' : ''}">${l.typeLabel}</span>
            </div>
            <div class="listing-body">
                <div class="listing-seller">${l.seller}</div>
                <div class="listing-details">
                    <div class="listing-detail"><strong>${l.amount.toLocaleString()} kVt</strong>Mavjud miqdor</div>
                    <div class="listing-detail"><strong>${l.regionLabel}</strong>Hudud</div>
                    <div class="listing-detail"><strong>${l.duration}</strong>Muddat</div>
                    <div class="listing-detail"><strong>${'⭐'.repeat(Math.floor(l.rating))} ${l.rating}</strong>${l.reviews} sharh</div>
                </div>
                <div class="listing-price">
                    <div>
                        <span class="price-main">${l.price.toLocaleString()} so'm</span>
                        <span class="price-sub">1 kVt uchun</span>
                    </div>
                    <button class="btn-order" onclick="orderListing(${l.id})">Buyurtma</button>
                </div>
            </div>
        </div>
    `).join('');
}

function filterListings() {
    const type = document.getElementById('typeFilter')?.value || '';
    const region = document.getElementById('regionFilter')?.value || '';
    const sort = document.getElementById('sortFilter')?.value || 'default';

    let filtered = [...listings];
    if (type) filtered = filtered.filter(l => l.type === type);
    if (region) filtered = filtered.filter(l => l.region === region);

    if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    else if (sort === 'amount-desc') filtered.sort((a, b) => b.amount - a.amount);

    renderListings(filtered);
}

function orderListing(id) {
    const item = listings.find(l => l.id === id);
    if (!item) return;
    const content = document.getElementById('orderContent');
    content.innerHTML = `
        <div style="text-align:center;margin-bottom:24px">
            <div style="font-size:3rem">${item.typeLabel.split(' ')[0]}</div>
            <h2 style="font-size:1.3rem;font-weight:800;margin:8px 0 4px">${item.seller}</h2>
            <p style="color:#64748b;font-size:0.9rem">${item.typeLabel} · ${item.regionLabel}</p>
        </div>
        <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:16px;margin-bottom:20px">
            <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:0.9rem;color:#374151">
                <span>1 kVt narxi:</span><strong>${item.price.toLocaleString()} so'm</strong>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:0.9rem;color:#374151">
                <span>Mavjud miqdor:</span><strong>${item.amount.toLocaleString()} kVt</strong>
            </div>
        </div>
        <div style="margin-bottom:16px">
            <label style="font-size:0.85rem;font-weight:600;color:#374151;display:block;margin-bottom:6px">Sotib olmoqchi bo'lgan miqdor (kVt)</label>
            <input type="number" id="orderAmt" value="100" min="1" max="${item.amount}"
                style="width:100%;padding:10px 14px;border-radius:8px;border:1.5px solid #e5e7eb;font-size:0.95rem;font-weight:700;color:#0f172a"
                oninput="updateOrderTotal(${item.price})">
        </div>
        <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:14px;margin-bottom:20px">
            <div style="display:flex;justify-content:space-between;font-weight:700;font-size:1rem;color:#0f172a">
                <span>Jami to'lov:</span><span id="orderTotal" style="color:#059669;font-size:1.2rem">${(100 * item.price).toLocaleString()} so'm</span>
            </div>
        </div>
        <button onclick="confirmOrder('${item.seller}')" style="width:100%;background:linear-gradient(135deg,#f59e0b,#d97706);color:#000;border:none;padding:14px;border-radius:50px;font-weight:800;font-size:1rem;cursor:pointer">
            <i class="fas fa-shopping-cart"></i> Buyurtma Berish
        </button>
    `;
    openModal('orderModal');
}

function updateOrderTotal(price) {
    const amt = parseInt(document.getElementById('orderAmt')?.value) || 0;
    const el = document.getElementById('orderTotal');
    if (el) el.textContent = (amt * price).toLocaleString() + ' so\'m';
}

function confirmOrder(seller) {
    closeModal('orderModal');
    showToast(`✅ "${seller}" dan buyurtma muvaffaqiyatli yuborildi! Tez orada aloqaga chiqamiz.`);
}

// ===== BUY FORM =====
function updatePrice() {
    const select = document.getElementById('buyType');
    const option = select?.options[select.selectedIndex];
    const price = parseInt(option?.dataset.price) || 420;
    const amount = parseInt(document.getElementById('buyAmount')?.value) || 0;

    const unitEl = document.getElementById('unitPriceDisplay');
    const amountEl = document.getElementById('amountDisplay');
    const totalEl = document.getElementById('totalPriceDisplay');

    if (unitEl) unitEl.textContent = price.toLocaleString() + ' so\'m';
    if (amountEl) amountEl.textContent = amount.toLocaleString() + ' kVt';
    if (totalEl) totalEl.textContent = (price * amount).toLocaleString() + ' so\'m';
}

function selectPayment(el, method) {
    document.querySelectorAll('.payment-opt').forEach(e => e.classList.remove('active'));
    el.classList.add('active');
}

function purchaseEnergy(e) {
    e.preventDefault();
    const amount = document.getElementById('buyAmount')?.value;
    const type = document.getElementById('buyType');
    const typeLabel = type?.options[type.selectedIndex]?.text.split('—')[0].trim();
    if (!amount || amount <= 0) { showToast('❌ Iltimos, energiya miqdorini kiriting!', 'error'); return; }
    showToast(`🛒 ${amount} kVt ${typeLabel} muvaffaqiyatli buyurtma qilindi! Siz bilan tez orada bog'lanamiz.`);
    e.target.reset();
    updatePrice();
}

// ===== SELL FORM =====
function listEnergy(e) {
    e.preventDefault();
    const name = document.getElementById('sellerName')?.value;
    const amount = document.getElementById('sellAmount')?.value;
    const price = document.getElementById('sellPrice')?.value;
    if (!name || !amount || !price) { showToast('❌ Iltimos, barcha majburiy maydonlarni to\'ldiring!', 'error'); return; }
    showToast(`📢 "${name}" — ${amount} kVt energiya e'loni muvaffaqiyatli joylandi! Moderatsiyadan o'tgach aktivlashadi.`);
    e.target.reset();
    // Add to listings dynamically
    const sellType = document.getElementById('sellType')?.value || 'solar';
    const sellRegion = document.getElementById('sellRegion')?.value || 'tashkent';
    const typeLabels = { solar: '☀️ Quyosh', wind: '💨 Shamol', hydro: '💧 Gidro', thermal: '🔥 Issiqlik' };
    const regionLabels = { tashkent: 'Toshkent shahri', tashkent_r: 'Toshkent viloyati', samarkand: 'Samarqand', bukhara: 'Buxoro viloyati', fergana: "Farg'ona viloyati", navoi: 'Navoi viloyati', andijan: 'Andijon viloyati', namangan: 'Namangan viloyati' };
    const newListing = {
        id: listings.length + 1, seller: name,
        type: sellType, typeLabel: typeLabels[sellType] || '☀️ Quyosh',
        region: sellRegion, regionLabel: regionLabels[sellRegion] || 'Noma\'lum',
        amount: parseInt(amount), price: parseInt(price),
        duration: '1 oy', rating: 5.0, reviews: 0
    };
    listings.unshift(newListing);
    filterListings();
}

// ===== EARNING CALCULATOR =====
function calcEarning() {
    const cap = parseFloat(document.getElementById('calcCapacity')?.value) || 0;
    const hrs = parseFloat(document.getElementById('calcHours')?.value) || 0;
    const dailyProd = cap * hrs;
    const monthlyEarn = dailyProd * 30 * 420;

    const dailyEl = document.getElementById('dailyProd');
    const monthlyEl = document.getElementById('monthlyEarn');
    if (dailyEl) dailyEl.textContent = dailyProd.toFixed(1) + ' kVt';
    if (monthlyEl) monthlyEl.textContent = monthlyEarn.toLocaleString() + ' so\'m';
}

// ===== CONTACT FORM =====
function sendMessage(e) {
    e.preventDefault();
    const name = document.getElementById('contactName')?.value;
    showToast(`✉️ ${name}, xabaringiz qabul qilindi! 24 soat ichida javob beramiz.`);
    e.target.reset();
}

// ===== MODALS =====
function openModal(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.add('active'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.remove('active'); document.body.style.overflow = ''; }
}
function closeModalOutside(e, id) {
    if (e.target === e.currentTarget) closeModal(id);
}
function switchModal(from, to) {
    closeModal(from);
    setTimeout(() => openModal(to), 200);
}

function handleLogin(e) {
    e.preventDefault();
    closeModal('loginModal');
    showToast('✅ Muvaffaqiyatli kirdingiz! Xush kelibsiz!');
}
function handleRegister(e) {
    e.preventDefault();
    closeModal('registerModal');
    showToast('🎉 Ro\'yxatdan muvaffaqiyatli o\'tdingiz! Emailingizni tasdiqlang.');
}

// ===== TOAST =====
let toastTimer;
function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.className = 'toast' + (type === 'error' ? ' error' : '');
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 4000);
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
    document.querySelectorAll('.stat-num').forEach(el => {
        const target = parseInt(el.dataset.target) || 0;
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = Math.floor(current).toLocaleString();
        }, 16);
    });
}

// ===== HEADER SCROLL =====
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (header) {
        if (window.scrollY > 50) header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.4)';
        else header.style.boxShadow = 'none';
    }
    // Trigger counter on first scroll into view
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        const rect = heroStats.getBoundingClientRect();
        if (rect.top < window.innerHeight && !heroStats.dataset.counted) {
            heroStats.dataset.counted = 'true';
            animateCounters();
        }
    }
});

// ===== MOBILE MENU =====
function toggleMenu() {
    const nav = document.getElementById('navbar');
    if (nav) nav.classList.toggle('open');
}
// Close mobile menu on link click
document.querySelectorAll('#navbar a').forEach(a => {
    a.addEventListener('click', () => {
        document.getElementById('navbar')?.classList.remove('open');
    });
});

// ===== ACTIVE NAV =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a');
    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 100) current = s.id;
    });
    navLinks.forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === '#' + current) a.style.color = 'var(--primary)';
    });
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    renderListings(listings);
    updatePrice();
    calcEarning();
    // Auto start counters after 1 second
    setTimeout(animateCounters, 1000);
});
