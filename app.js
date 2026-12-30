const U = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

// --- Menu Data ---
const MENU = [
    { id: 'esp', category: 'Espresso', name: 'Espresso', price: 3.00, desc: 'Double shot, dark chocolate and toasted hazelnut.', img: U('photo-1514432324607-a09d9b4aefdd'), origin: 'Huila, Colombia & Dak Lak, Vietnam', beanType: '80% Arabica · 20% Robusta', roast: 'Medium-Dark', roastLevel: 4, process: '1,450m · Washed & Honey' },
    { id: 'cor', category: 'Espresso', name: 'Cortado', price: 4.00, desc: 'Equal parts espresso and warm milk. Small and strong.', img: U('photo-1509042239860-f550ce710b93'), origin: 'Sul de Minas, Brazil & Dak Lak', beanType: '85% Arabica · 15% Robusta', roast: 'Medium-Dark', roastLevel: 4, process: '1,200m · Natural' },
    { id: 'fw', category: 'Espresso', name: 'Flat White', price: 4.50, desc: 'Silky microfoam over a ristretto double.', img: U('photo-1461023058943-07fcbe16d735'), origin: 'Cau Dat, Lam Dong & Huila', beanType: '100% Arabica', roast: 'Medium', roastLevel: 3, process: '1,600m · Washed' },
    { id: 'cap', category: 'Espresso', name: 'Cappuccino', price: 4.25, desc: 'Thick, glossy foam and a caramel-sweet double shot.', img: U('photo-1572442388796-11668a67e53d'), origin: 'Antigua, Guatemala', beanType: '100% Arabica', roast: 'Medium', roastLevel: 3, process: '1,550m · Washed' },
    { id: 'moc', category: 'Espresso', name: 'Mocha', price: 5.00, desc: 'Espresso and steamed milk with melted 70% dark chocolate.', img: U('photo-1578314675249-a6910f80cc4e'), origin: 'Dak Lak, Vietnam & Tien Giang Cacao', beanType: '70% Arabica · 30% Robusta', roast: 'Medium-Dark', roastLevel: 4, process: '900m · Honey' },
    { id: 'eth', category: 'Pour Over', name: 'Ethiopia Guji', price: 5.50, desc: 'Blueberry, jasmine and a clean, tea-like finish.', img: U('photo-1495474472287-4d71bcdd2085'), origin: 'Guji Zone, Oromia, Ethiopia', beanType: '100% Heirloom Arabica', roast: 'Light', roastLevel: 1, process: '2,050m · Washed' },
    { id: 'col', category: 'Pour Over', name: 'Colombia Huila', price: 5.25, desc: 'Red apple, panela sweetness, soft acidity.', img: U('photo-1511920170033-f8396924c348'), origin: 'Pitalito, Huila, Colombia', beanType: '100% Pink Bourbon Arabica', roast: 'Light-Medium', roastLevel: 2, process: '1,800m · Washed' },
    { id: 'ken', category: 'Pour Over', name: 'Kenya Nyeri', price: 5.75, desc: 'Blackcurrant and grapefruit with a juicy body.', img: U('photo-1559056199-641a0ac8b55e'), origin: 'Nyeri County, Central Kenya', beanType: '100% SL28/SL34 Arabica', roast: 'Light', roastLevel: 1, process: '1,900m · Double Washed' },
    { id: 'cbr', category: 'Cold', name: 'Cold Brew', price: 4.75, desc: 'Steeped 18 hours. Smooth, low acid, served over ice.', img: U('photo-1517701604599-bb29b565090c'), origin: 'Cau Dat, Da Lat, Vietnam', beanType: '70% Arabica · 30% Fine Robusta', roast: 'Medium', roastLevel: 3, process: '1,500m · Natural' },
    { id: 'oat', category: 'Cold', name: 'Iced Oat Latte', price: 5.25, desc: 'Double espresso, oat milk and a touch of vanilla.', img: U('photo-1461023058943-07fcbe16d735'), origin: 'Huila, Colombia', beanType: '100% Arabica', roast: 'Medium', roastLevel: 3, process: '1,700m · Washed' },
    { id: 'ton', category: 'Cold', name: 'Espresso Tonic', price: 5.00, desc: 'Espresso over tonic water and orange peel. Crisp and fizzy.', img: U('photo-1497935586351-b67a49e012bf'), origin: 'Guji, Ethiopia', beanType: '100% Arabica', roast: 'Light-Medium', roastLevel: 2, process: '2,000m · Washed' },
    { id: 'cro', category: 'Pastries', name: 'Butter Croissant', price: 3.75, desc: 'Laminated over three days, baked at 6am.', img: U('photo-1555507036-ab1f4038808a'), origin: 'Ember In-House Bakery, Hanoi', beanType: 'Pairs with Arabica Espresso', roast: 'Golden Bake', roastLevel: 2, process: '72h Cold Ferment' },
    { id: 'car', category: 'Pastries', name: 'Cardamom Bun', price: 4.25, desc: 'Soft, spiced and glazed with brown sugar.', img: U('photo-1509365465985-25d11c17e812'), origin: 'Ember In-House Bakery, Hanoi', beanType: 'Pairs with Light Pour Over', roast: 'Golden Bake', roastLevel: 2, process: 'Fresh-ground Cardamom' },
    { id: 'alm', category: 'Pastries', name: 'Almond Tart', price: 4.50, desc: 'Frangipane in a crisp shortcrust shell.', img: U('photo-1488477181946-6428a0291777'), origin: 'Ember In-House Bakery, Hanoi', beanType: 'Pairs with Flat White', roast: 'Toasted Almond', roastLevel: 3, process: 'Small-batch Frangipane' },
    { id: 'pdc', category: 'Pastries', name: 'Pain au Chocolat', price: 4.00, desc: 'Two batons of dark chocolate in flaky butter pastry.', img: U('photo-1530610476181-d83430b64dcd'), origin: 'Ember In-House Bakery, Hanoi', beanType: 'Pairs with Cortado', roast: '70% Dark Cacao', roastLevel: 3, process: 'French Cultured Butter' },
    { id: 'ban', category: 'Pastries', name: 'Banana Bread', price: 3.50, desc: 'Toasted walnuts, brown butter and a crackled sugar top.', img: U('photo-1586190848861-99aa4a171e90'), origin: 'Ember In-House Bakery, Hanoi', beanType: 'Pairs with Cold Brew', roast: 'Warm Bake', roastLevel: 3, process: 'Brown-Butter Loaf' },
    { id: 'hb', category: 'Beans', name: 'House Blend', price: 16.00, desc: 'Our everyday roast. Cocoa, brown sugar and roasted almond.', img: U('photo-1559496417-e7f25cb247f3'), origin: 'Huila, Colombia & Dak Lak, Vietnam', beanType: '75% Arabica · 25% Robusta', roast: 'Medium-Dark', roastLevel: 4, process: '1,400m · Washed & Honey' },
    { id: 'bg', category: 'Beans', name: 'Ethiopia Guji Whole Bean', price: 18.00, desc: 'Floral and fruity. Best as filter or a light espresso.', img: U('photo-1504630083234-14187a9df0f5'), origin: 'Guji Zone, Ethiopia', beanType: '100% Arabica', roast: 'Light', roastLevel: 1, process: '2,050m · Washed' },
    { id: 'bh', category: 'Beans', name: 'Colombia Huila Whole Bean', price: 17.00, desc: 'Balanced and sweet, a crowd-pleaser in any brewer.', img: U('photo-1611854779393-1b2da9d400fe'), origin: 'Huila, Colombia', beanType: '100% Arabica', roast: 'Medium', roastLevel: 3, process: '1,800m · Washed' },
    { id: 'rob', category: 'Beans', name: 'Dak Lak Fine Robusta', price: 14.50, desc: 'Syrupy crema, dark cacao nibs and sweet roasted hazelnut. Built for Vietnamese phin or bold espresso.', img: U('photo-1514432324607-a09d9b4aefdd'), origin: 'Buon Ma Thuot, Dak Lak, Vietnam', beanType: '100% Fine Robusta', roast: 'Dark', roastLevel: 5, process: '800m · Natural Red Honey' }
];
const TAGS = { fw: 'Bestseller', eth: 'Staff pick', car: 'Seasonal', cbr: 'New', hb: 'Bestseller', rob: 'Local Lot' };
MENU.forEach(m => m.tag = TAGS[m.id]);
const CATEGORIES = ['All', ...new Set(MENU.map(m => m.category))];

// --- Coffee Blog Articles ---
const BLOG_POSTS = [
    {
        id: 'history',
        topic: 'History',
        title: 'From Ethiopian Highlands to Modern Roasteries: The History of Coffee',
        readTime: '4 min read',
        author: 'Ember Roastery Team',
        img: U('photo-1447933601403-0c6688de566e'),
        excerpt: 'Trace coffee from 9th-century Kaffa legends and Yemeni Sufi trade ports to European coffeehouses and Vietnam’s Central Highlands.',
        paragraphs: [
            'Coffee begins in the misty forests of Ethiopia, where Coffea arabica still grows wild. According to folklore, a goat herder named Kaldi noticed his flock dancing with energy after eating bright red coffee cherries—leading local monks to steep the fruit for long nights of prayer.',
            'By the 15th century, Yemeni Sufi monasteries were roasting and brewing beans systematically, shipping harvests through the port of Mocha across the Ottoman Empire. Grand coffeehouses—called "Schools of the Wise"—became hubs for music, chess, and political debate.',
            'In the 17th and 18th centuries, coffee reached Europe, the Americas, and later Vietnam in 1857. Today, Vietnam is the world’s largest producer of Robusta and an emerging origin for specialty Cau Dat Arabica and Fine Robusta.'
        ],
        tip: 'Roaster note: Try our Ethiopia Guji pour over to taste the floral, berry-forward heirloom lineage where coffee began.',
        shopCat: 'Pour Over'
    },
    {
        id: 'types',
        topic: 'Coffee Types',
        title: 'Arabica vs. Robusta & Popular Espresso Drinks Explained',
        readTime: '5 min read',
        author: 'Minh · Head Barista',
        img: U('photo-1509042239860-f550ce710b93'),
        excerpt: 'Understand the difference between Arabica and Robusta beans, and decode Cortado, Flat White, Cappuccino, and Cold Brew.',
        paragraphs: [
            'Nearly all specialty coffee comes from two species. Arabica grows at higher elevations (1,300m–2,100m), offering delicate aromatics, floral or fruit acidity, and natural sweetness. Robusta thrives at lower altitudes with nearly twice the caffeine, thick crema, and bold cocoa or nutty depth.',
            'On the espresso bar, milk ratio shapes the cup: a Cortado pairs equal parts espresso and warm milk for a punchy sip; a Flat White uses silky microfoam over a ristretto double; a Cappuccino finishes with a thicker, airy foam dome.',
            'For clean, tea-like clarity without milk, Pour Over highlights single-origin terroir, while 18-hour Cold Brew delivers chocolatey smoothness with roughly 60% less perceived acidity.'
        ],
        tip: 'Want the best of both worlds? Our House Blend combines 75% Colombian Arabica sweetness with 25% Dak Lak Robusta body.',
        shopCat: 'Espresso'
    },
    {
        id: 'home-brew',
        topic: 'Home Brewing',
        title: 'How to Brew Café-Quality Coffee at Home Every Morning',
        readTime: '5 min read',
        author: 'Ember Bar Team',
        img: U('photo-1495474472287-4d71bcdd2085'),
        excerpt: 'Master the 1:16 golden ratio, water temperature, blooming, and quick fixes when your cup tastes too sour or too bitter.',
        paragraphs: [
            'Great home coffee starts with three numbers: a 1:16 coffee-to-water ratio (15g coffee to 240ml water), filtered water heated to 92–96°C (just off the boil), and a consistent grind matched to your brewer.',
            'Always bloom your grounds first: pour twice the coffee weight in water (30ml for 15g) and wait 35 seconds. Freshly roasted beans release trapped CO2 during the bloom so water can extract sweetness evenly.',
            'Dialing in by taste is simple: if your coffee tastes sharp, salty, or sour, it is under-extracted—grind slightly finer or brew longer. If it tastes hollow, dry, or bitter, it is over-extracted—grind coarser or use slightly cooler water.'
        ],
        tip: 'Quick recipe: 15g Ethiopia Guji + 240g water at 93°C -> 30g bloom (35s) -> two slow concentric pours finishing around 2:45.',
        shopCat: 'Beans'
    },
    {
        id: 'equipment',
        topic: 'Equipment',
        title: 'Essential Brewing Gear Guide: V60, French Press, Phin & Moka Pot',
        readTime: '6 min read',
        author: 'Linh · Equipment Lead',
        img: U('photo-1511920170033-f8396924c348'),
        excerpt: 'Learn how to get the best extraction out of four classic home brewers—plus why a burr grinder beats any expensive machine.',
        paragraphs: [
            'Hario V60 (Medium-Fine Grind): Rinse the paper filter with hot water first to remove paper taste and preheat the cone. Pour in steady spirals to keep the coffee bed flat for bright, crisp cups.',
            'French Press (Coarse Grind): Steep for 4 minutes, gently break the crust on top, skim off the foam, wait 2 extra minutes for grounds to settle, then plunge slowly just below the surface for a clean, full-bodied brew.',
            'Vietnamese Phin & Moka Pot (Medium-Fine to Fine): For a Phin, use 20g Fine Robusta, bloom with 20ml water for 45 seconds, then add 60ml water for a slow 4-minute drip. For a Moka Pot, pre-fill the base with hot water so the grounds never scorch on the stove. Above all, invest in a burr grinder and a 0.1g scale first.'
        ],
        tip: 'Never tamp a Vietnamese phin or Moka pot hard—light leveling prevents choking and bitter channeling.',
        shopCat: 'Beans'
    },
    {
        id: 'choosing',
        topic: 'Buying Guide',
        title: '5 Secrets to Choosing Truly Fresh, Great-Tasting Coffee Beans',
        readTime: '4 min read',
        author: 'Ember Roastery Team',
        img: U('photo-1559496417-e7f25cb247f3'),
        excerpt: 'Skip the supermarket guesswork: check roast dates, read origin transparency, pick your roast level, and store beans right.',
        paragraphs: [
            '1. Look for a "Roasted On" date, not a "Best By" date. Coffee peaks between 5 and 35 days after roasting; supermarket bags printed with a 12-month expiry have usually lost their aromatics.',
            '2. Buy whole beans whenever possible. Once ground, coffee loses over half of its volatile aroma compounds within 15 minutes. Grind just before brewing.',
            '3. Match origin and roast to your palate: Light roasts from Ethiopia or Kenya burst with berries and florals; Medium roasts from Colombia balance caramel and apple; Dark or Medium-Dark Vietnamese Robusta blends shine with condensed milk or espresso. Store beans in an opaque, airtight one-way valve bag at room temperature—never in the freezer.'
        ],
        tip: 'Grab our 250g bags to explore new single origins, or step up to 500g and 1kg packs for daily espresso savings.',
        shopCat: 'Beans'
    },
    {
        id: 'culture',
        topic: 'Culture',
        title: 'Coffee Culture Around the World: From Hanoi Sidewalks to Swedish Fika',
        readTime: '5 min read',
        author: 'Quang Anh · Ember Journal',
        img: U('photo-1554118811-1e0d58224f24'),
        excerpt: 'How a simple roasted seed shaped daily rituals—from Vietnam’s slow phin and egg coffee to Italian espresso bars and Nordic pauses.',
        paragraphs: [
            'In Hanoi, coffee is never rushed. Low plastic stools line leafy sidewalks as phin filters drip patiently into glasses of sweetened condensed milk, or into velvety cà phê trứng (egg coffee) whisked to custard-like richness.',
            'In Italy, espresso culture moves at the opposite tempo: locals step up to the marble bar ("al banco"), exchange a quick greeting with the barista, finish a steaming espresso in three sips, and head back into the morning.',
            'In Sweden, "fika" elevates coffee and a cardamom bun into a sacred daily pause to reconnect with friends or colleagues. At Ember & Bean, we blend all three traditions—slow direct-trade roasting, crisp bar craft, and warm neighborhood hospitality.'
        ],
        tip: 'Recreate Swedish fika right here: pair our Cardamom Bun with a freshly brewed Ethiopia Guji filter.',
        shopCat: 'Pastries'
    }
];
const BLOG_TOPICS = ['All', ...new Set(BLOG_POSTS.map(b => b.topic))];

// --- Promo Codes ---
const PROMOS = {
    EMBER10: { type: 'percent', value: 10, min: 0, firstOrderOnly: true, desc: '10% off your first order' },
    COFFEE5: { type: 'fixed', value: 5, min: 15, firstOrderOnly: false, desc: '$5.00 off orders $15+' },
    FREESHIP: { type: 'freeship', value: 0, min: 0, firstOrderOnly: false, desc: 'Free local delivery' }
};

const DELIVERY_STATUSES = ['Order Confirmed', 'Roasting & Preparing', 'Out for Delivery', 'Delivered'];
const PICKUP_STATUSES = ['Order Confirmed', 'Roasting & Preparing', 'Ready at the Bar', 'Picked Up'];

// Seeded reviews only for featured items; other items start unreviewed (no fake 5-star fallback)
const DEFAULT_REVIEWS = {
    fw: [
        { author: 'Minh Anh', rating: 5, date: 'Dec 18', text: 'Silky microfoam and zero bitterness. Easily my go-to morning cup.' },
        { author: 'Duc Huy', rating: 5, date: 'Dec 12', text: 'Balanced ristretto sweetness even without sugar.' }
    ],
    eth: [
        { author: 'Lan Phuong', rating: 5, date: 'Dec 20', text: 'Bright jasmine aroma and real blueberry sweetness as it cools.' }
    ],
    hb: [
        { author: 'Tuan Kiet', rating: 5, date: 'Dec 16', text: 'Ordered the 500g bag—pulls thick crema on my home espresso machine.' },
        { author: 'Ha Linh', rating: 4, date: 'Dec 09', text: 'Rich cocoa finish, super reliable for milk drinks.' }
    ],
    rob: [
        { author: 'Hoang Nam', rating: 5, date: 'Dec 21', text: 'Clean Fine Robusta without any harsh burnt aftertaste. Amazing in a Vietnamese phin!' }
    ],
    cbr: [
        { author: 'Khanh Vy', rating: 5, date: 'Dec 19', text: 'Super smooth over ice, tastes like dark chocolate.' }
    ]
};

// --- Utilities ---
const $ = s => document.querySelector(s);
const find = id => MENU.find(m => m.id === id);
const money = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[c]));

// Unicode-safe word boundary matcher (handles Vietnamese diacritics like đặt, giỏ, giá, gợi ý)
function hasWord(text, words) {
    const escaped = words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    return new RegExp(`(?:^|[^\\p{L}\\p{N}])(?:${escaped})(?=$|[^\\p{L}\\p{N}])`, 'iu').test(text);
}

// --- Client-side Demo Storage (localStorage) & PBKDF2-SHA256 Password Hashing ---
// Note: This is a static frontend demo; real production apps should authenticate & store data on a backend server.
const STORAGE = {
    users: 'ember_users',
    session: 'ember_session',
    cart: 'ember_cart',
    orders: 'ember_orders',
    theme: 'ember_theme',
    wishlist: 'ember_wishlist',
    reviews: 'ember_reviews',
    newsletter: 'ember_newsletter'
};

const LEGACY_SECRET = 'EmberBean#2026!';

function legacyDecryptText(encoded) {
    const bin = atob(encoded);
    const key = new TextEncoder().encode(LEGACY_SECRET);
    const bytes = Uint8Array.from(bin, (c, i) => c.charCodeAt(0) ^ key[i % key.length]);
    return new TextDecoder().decode(bytes);
}

function bytesToHex(bytes) {
    return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex) {
    const out = new Uint8Array(hex.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    return out;
}

async function pbkdf2Hash(password, saltBytes) {
    const enc = new TextEncoder();
    const keyMat = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt: saltBytes, iterations: 100000, hash: 'SHA-256' },
        keyMat,
        256
    );
    return `pbkdf2$${bytesToHex(saltBytes)}$${bytesToHex(new Uint8Array(bits))}`;
}

async function hashPassword(password) {
    if (window.crypto && crypto.subtle) {
        const salt = crypto.getRandomValues(new Uint8Array(16));
        return pbkdf2Hash(password, salt);
    }
    throw new Error('Secure password hashing requires HTTPS or localhost.');
}

async function legacyHashPassword(password) {
    if (window.crypto && crypto.subtle) {
        const data = new TextEncoder().encode(password + LEGACY_SECRET);
        const hashBuf = await crypto.subtle.digest('SHA-256', data);
        return bytesToHex(new Uint8Array(hashBuf));
    }
    let hash = 5381;
    for (let i = 0; i < password.length; i++) hash = ((hash * 33) ^ password.charCodeAt(i)) >>> 0;
    return 'fallback_' + hash.toString(16);
}

async function verifyPassword(password, storedHash) {
    if (!storedHash) return false;
    if (storedHash.startsWith('pbkdf2$')) {
        if (!window.crypto || !crypto.subtle) return false;
        const [, saltHex] = storedHash.split('$');
        const computed = await pbkdf2Hash(password, hexToBytes(saltHex));
        return computed === storedHash;
    }
    const legacy = await legacyHashPassword(password);
    return legacy === storedHash;
}

function readJSON(key, fallback) {
    try {
        const val = localStorage.getItem(key);
        if (!val) return fallback;
        try {
            return JSON.parse(val);
        } catch {
            // Backwards-compatible migration from older XOR-encoded localStorage
            const parsed = JSON.parse(legacyDecryptText(val));
            localStorage.setItem(key, JSON.stringify(parsed));
            return parsed;
        }
    } catch (e) {
        return fallback;
    }
}

function writeJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { }
}

// --- Sensible Product Options (Beans: 250g/500g/1kg, Drinks: Regular/Large or Single/Double, Pastries: Single/Box) ---
function getProductOptions(item) {
    if (item.category === 'Beans') {
        return [
            { label: '250g', price: item.price },
            { label: '500g', price: Number((item.price * 1.85).toFixed(2)) },
            { label: '1kg', price: Number((item.price * 3.45).toFixed(2)) }
        ];
    }
    if (item.category === 'Pastries') {
        return [
            { label: 'Single', price: item.price },
            { label: 'Box of 2', price: Number((item.price * 1.9).toFixed(2)) },
            { label: 'Box of 4', price: Number((item.price * 3.6).toFixed(2)) }
        ];
    }
    if (item.id === 'esp') {
        return [
            { label: 'Double Shot', price: item.price },
            { label: 'Single Shot', price: Number((item.price - 0.5).toFixed(2)) },
            { label: 'Triple Shot', price: Number((item.price + 1.0).toFixed(2)) }
        ];
    }
    return [
        { label: 'Regular (12oz)', price: item.price },
        { label: 'Large (16oz)', price: Number((item.price + 0.75).toFixed(2)) }
    ];
}

function getDefaultOption(item) {
    return getProductOptions(item)[0];
}

function normalizeCart(raw) {
    const clean = {};
    if (!raw || typeof raw !== 'object') return clean;
    Object.entries(raw).forEach(([k, val]) => {
        if (typeof val === 'number' && val > 0 && find(k)) {
            const item = find(k);
            const opt = getDefaultOption(item);
            const key = `${item.id}::${opt.label}`;
            clean[key] = { id: item.id, variant: opt.label, price: opt.price, qty: val };
        } else if (val && typeof val === 'object' && val.qty > 0 && find(val.id)) {
            const item = find(val.id);
            const opt = getProductOptions(item).find(o => o.label === val.variant) || getDefaultOption(item);
            const key = `${item.id}::${opt.label}`;
            clean[key] = { id: item.id, variant: opt.label, price: opt.price, qty: Number(val.qty) };
        }
    });
    return clean;
}

// --- Dark Mode & Mobile Nav ---
function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    $('#themeIcon').innerHTML = isDark ? '&#9728;' : '&#9790;';
    $('#themeLabel').textContent = isDark ? 'Light' : 'Dark';
    try {
        localStorage.setItem(STORAGE.theme, isDark ? 'dark' : 'light');
    } catch (e) { }
}

function initTheme() {
    let saved = 'light';
    try {
        saved = localStorage.getItem(STORAGE.theme) || 'light';
    } catch (e) { }
    applyTheme(saved);
}

$('#themeToggleBtn').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
});

const mobileNavToggle = $('#mobileNavToggle');
const mobileNavDrawer = $('#mobileNavDrawer');
mobileNavToggle.addEventListener('click', () => {
    const isOpen = mobileNavDrawer.classList.toggle('open');
    mobileNavToggle.setAttribute('aria-expanded', String(isOpen));
});
mobileNavDrawer.addEventListener('click', e => {
    if (e.target.tagName === 'A') {
        mobileNavDrawer.classList.remove('open');
        mobileNavToggle.setAttribute('aria-expanded', 'false');
    }
});

function closeMobileNav() {
    mobileNavDrawer.classList.remove('open');
    mobileNavToggle.setAttribute('aria-expanded', 'false');
}

const desktopMedia = window.matchMedia('(min-width: 576px)');
const handleViewportChange = e => { if (e.matches) closeMobileNav(); };
if (desktopMedia.addEventListener) desktopMedia.addEventListener('change', handleViewportChange);
else desktopMedia.addListener(handleViewportChange);

document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileNavDrawer.classList.contains('open')) closeMobileNav();
});

// --- App State ---
let cart = normalizeCart(readJSON(STORAGE.cart, {}));
let currentUser = readJSON(STORAGE.session, null);
let authMode = 'signin';
let pendingCheckout = false;
let activeCategory = 'All';
let searchQuery = '';
let activeBlogTopic = 'All';
let appliedPromo = null;

let activeProductId = null;
let selectedOption = null;
let pdQty = 1;
let reviewRating = 5;

const getUsers = () => readJSON(STORAGE.users, []);
const getOrders = () => readJSON(STORAGE.orders, []);

function getUserOrderCount(username) {
    if (!username) return 0;
    return getOrders().filter(o => o.username === username).length;
}

function getCurrentUserRecord() {
    if (!currentUser) return null;
    const users = getUsers();
    const rec = users.find(u => u.username === currentUser.username);
    if (!rec) return null;
    return {
        fullName: rec.fullName || rec.username,
        phone: rec.phone || '',
        pref: rec.pref || '',
        joinedAt: rec.joinedAt || 'Dec 2026',
        addresses: Array.isArray(rec.addresses) ? rec.addresses : [],
        ...rec
    };
}

function updateCurrentUserRecord(updater) {
    if (!currentUser) return null;
    const users = getUsers();
    const idx = users.findIndex(u => u.username === currentUser.username);
    if (idx === -1) return null;
    const base = {
        fullName: users[idx].fullName || users[idx].username,
        phone: users[idx].phone || '',
        pref: users[idx].pref || '',
        joinedAt: users[idx].joinedAt || 'Dec 2026',
        addresses: Array.isArray(users[idx].addresses) ? users[idx].addresses : [],
        ...users[idx]
    };
    const updated = updater(base);
    users[idx] = updated;
    writeJSON(STORAGE.users, users);
    currentUser = { username: updated.username, email: updated.email, fullName: updated.fullName };
    writeJSON(STORAGE.session, currentUser);
    return updated;
}

// --- Wishlist Storage ---
function getWishlistOwner() {
    return currentUser ? currentUser.username : 'guest';
}

function getWishlist() {
    const all = readJSON(STORAGE.wishlist, {});
    const list = all[getWishlistOwner()];
    return Array.isArray(list) ? list.filter(id => find(id)) : [];
}

function toggleWishlist(productId) {
    const all = readJSON(STORAGE.wishlist, {});
    const owner = getWishlistOwner();
    const set = new Set(Array.isArray(all[owner]) ? all[owner] : []);
    const added = !set.has(productId);
    if (added) set.add(productId);
    else set.delete(productId);
    all[owner] = [...set];
    writeJSON(STORAGE.wishlist, all);
    renderMenu();
    if (activeProductId === productId) updatePdWishButton();
    if (currentUser) renderWishlistTab();
    return added;
}

// --- Reviews Storage (No fabricated fallback reviews) ---
function getProductReviews(productId) {
    const saved = readJSON(STORAGE.reviews, {});
    const userAdded = Array.isArray(saved[productId]) ? saved[productId] : [];
    const seeded = DEFAULT_REVIEWS[productId] || [];
    return [...userAdded, ...seeded];
}

function getAvgRating(productId) {
    const list = getProductReviews(productId);
    if (!list.length) return { avg: 0, count: 0 };
    const sum = list.reduce((s, r) => s + Number(r.rating || 5), 0);
    return { avg: sum / list.length, count: list.length };
}

function renderStars(n) {
    const full = Math.round(n);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
}

// --- Promo Validation & Cart Operations ---
function setPromoBanner(text, type = '') {
    const cls = type ? `promo-msg ${type}` : 'promo-msg';
    $('#promoMsg').className = cls;
    $('#promoMsg').textContent = text;
    $('#coPromoMsg').className = cls;
    $('#coPromoMsg').textContent = text;
}

function checkPromoEligibility(code, subtotal) {
    const rule = PROMOS[code];
    if (!rule) return { ok: false, reason: `Code "${code}" is invalid. Try EMBER10, COFFEE5, or FREESHIP.` };
    if (subtotal <= 0) return { ok: false, reason: 'Add items to your bag before applying a promo code.' };
    if (subtotal < rule.min) return { ok: false, reason: `${code} requires at least ${money(rule.min)} in your bag.` };
    if (rule.firstOrderOnly && currentUser && getUserOrderCount(currentUser.username) > 0) {
        return { ok: false, reason: `${code} is valid for your first order only.` };
    }
    return { ok: true, rule };
}

function syncPromoValidity() {
    if (!appliedPromo) return;
    const entries = Object.entries(cart).filter(([, v]) => v && v.qty > 0 && find(v.id));
    const subtotal = entries.reduce((s, [, v]) => s + v.price * v.qty, 0);
    const check = checkPromoEligibility(appliedPromo, subtotal);
    if (!check.ok) {
        const oldCode = appliedPromo;
        appliedPromo = null;
        $('#promoInput').value = '';
        $('#coPromoInput').value = '';
        if (subtotal > 0) setPromoBanner(`Removed ${oldCode}: ${check.reason}`, 'err');
        else setPromoBanner('', '');
    }
}

function addToCart(productId, option = null, qty = 1) {
    const item = find(productId);
    if (!item) return;
    const opt = option || getDefaultOption(item);
    const key = `${item.id}::${opt.label}`;
    if (cart[key]) cart[key].qty += qty;
    else cart[key] = { id: item.id, variant: opt.label, price: opt.price, qty };
    renderCart();
}

function getCartTotals(fulfill = 'delivery') {
    const entries = Object.entries(cart).filter(([, v]) => v && v.qty > 0 && find(v.id));
    const count = entries.reduce((n, [, v]) => n + v.qty, 0);
    const subtotal = entries.reduce((s, [, v]) => s + v.price * v.qty, 0);

    let discount = 0;
    let promoValid = false;
    let freeShip = false;

    if (appliedPromo) {
        const check = checkPromoEligibility(appliedPromo, subtotal);
        if (check.ok) {
            promoValid = true;
            const rule = check.rule;
            if (rule.type === 'percent') discount = Number((subtotal * (rule.value / 100)).toFixed(2));
            else if (rule.type === 'fixed') discount = Math.min(subtotal, rule.value);
            else if (rule.type === 'freeship') freeShip = true;
        }
    }

    let shipping = 0;
    if (subtotal > 0 && fulfill === 'delivery') {
        shipping = (subtotal >= 25 || freeShip) ? 0 : 2.50;
    }

    const total = Math.max(0, subtotal - discount + shipping);
    return { entries, count, subtotal, discount, shipping, total, promoValid, freeShip };
}

function applyPromoCode(rawCode) {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
        appliedPromo = null;
        setPromoBanner('', '');
        renderCart();
        updateCheckoutSummary();
        return;
    }

    const { subtotal } = getCartTotals();
    const check = checkPromoEligibility(code, subtotal);
    if (!check.ok) {
        setPromoBanner(check.reason, 'err');
        return;
    }

    appliedPromo = code;
    $('#promoInput').value = code;
    $('#coPromoInput').value = code;
    setPromoBanner(`Applied ${code}: ${check.rule.desc}`, 'ok');
    renderCart();
    updateCheckoutSummary();
}

// --- Menu Rendering ---
function renderFilters(active = activeCategory) {
    activeCategory = active;
    $('#filters').innerHTML = CATEGORIES.map(c =>
        `<button type="button" data-cat="${c}" aria-pressed="${c === activeCategory}">${c}</button>`
    ).join('');
}

function renderMenu() {
    const q = searchQuery.trim().toLowerCase();
    const wishSet = new Set(getWishlist());
    const items = MENU.filter(m => {
        const matchesCat = activeCategory === 'All' || m.category === activeCategory;
        const matchesSearch = !q ||
            m.name.toLowerCase().includes(q) ||
            m.desc.toLowerCase().includes(q) ||
            m.category.toLowerCase().includes(q) ||
            m.origin.toLowerCase().includes(q) ||
            m.beanType.toLowerCase().includes(q) ||
            m.roast.toLowerCase().includes(q) ||
            (m.tag && m.tag.toLowerCase().includes(q));
        return matchesCat && matchesSearch;
    });

    if (!items.length) {
        $('#menuGrid').innerHTML = `
          <div class="menu-empty">
            <p class="mb-3">No items matched "<strong>${esc(searchQuery.trim())}</strong>"${activeCategory !== 'All' ? ` in ${esc(activeCategory)}` : ''}.</p>
            <button type="button" class="btn-soft" id="resetMenuBtn">Show all items</button>
          </div>
        `;
        return;
    }

    $('#menuGrid').innerHTML = items.map(m => {
        const isFav = wishSet.has(m.id);
        const { avg, count } = getAvgRating(m.id);
        const defaultOpt = getDefaultOption(m);
        const ratingHtml = count > 0
            ? `<span class="item-rating">&#9733; ${avg.toFixed(1)}</span>`
            : `<span class="item-rating unrated">New</span>`;
        return `
        <article class="item">
          <div class="item-img">
            <button type="button" class="wish-btn ${isFav ? 'active' : ''}" data-wish="${m.id}"
              aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}">${isFav ? '&#9829;' : '&#9825;'}</button>
            <div class="item-img-wrap" data-detail="${m.id}" tabindex="0" role="button" aria-label="View details for ${esc(m.name)}">
              <img src="${m.img}" alt="${esc(m.name)}" loading="lazy" onerror="this.style.display='none'">
            </div>
          </div>
          <div class="item-body">
            <div class="item-top">
              <h3 data-detail="${m.id}" tabindex="0" role="button">${esc(m.name)}</h3>
              <span class="price">${money(defaultOpt.price)}</span>
            </div>
            <div class="item-meta">
              ${m.tag ? `<span class="item-tag">${esc(m.tag)}</span>` : ''}
              <span class="item-spec-pill">${esc(m.roast)}</span>
              ${ratingHtml}
            </div>
            <p>${esc(m.desc)}</p>
            <div class="item-actions">
              <button class="btn-detail" type="button" data-detail="${m.id}">Details</button>
              <button class="btn-add" type="button" data-add="${m.id}">Add to bag</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
}

// --- Product Detail Modal ---
function updatePdWishButton() {
    if (!activeProductId) return;
    const isFav = getWishlist().includes(activeProductId);
    const btn = $('#pdWishBtn');
    btn.innerHTML = isFav ? '&#9829; Saved' : '&#9825; Save';
    btn.style.color = isFav ? '#c84630' : '';
}

function renderPdReviews() {
    if (!activeProductId) return;
    const reviews = getProductReviews(activeProductId);
    const { avg, count } = getAvgRating(activeProductId);
    $('#pdRatingSummary').innerHTML = count > 0
        ? `<span class="star-text">${renderStars(avg)}</span> ${avg.toFixed(1)} (${count})`
        : `<span class="text-secondary">No reviews yet</span>`;
    $('#pdReviewCount').textContent = `${count} review${count === 1 ? '' : 's'}`;

    $('#pdReviewList').innerHTML = reviews.length ? reviews.map(r => `
        <div class="review-card">
          <div class="review-head">
            <strong>${esc(r.author)}</strong>
            <span><span class="star-text">${renderStars(r.rating)}</span> &middot; <small class="text-secondary">${esc(r.date)}</small></span>
          </div>
          <p class="small text-secondary mb-0">${esc(r.text)}</p>
        </div>
      `).join('') : `<p class="small text-secondary mb-2">No reviews yet — be the first to share tasting notes!</p>`;
}

function openProductDetail(productId) {
    const item = find(productId);
    if (!item) return;
    activeProductId = item.id;
    const options = getProductOptions(item);
    selectedOption = options[0];
    pdQty = 1;

    $('#pdCategory').textContent = `${item.category}${item.tag ? ' · ' + item.tag : ''}`;
    $('#pdTitle').textContent = item.name;
    $('#pdImg').src = item.img;
    $('#pdImg').alt = item.name;
    $('#pdPrice').textContent = money(selectedOption.price);
    $('#pdDesc').textContent = item.desc;
    $('#pdOrigin').textContent = item.origin;
    $('#pdBeanType').textContent = item.beanType;

    const pips = [1, 2, 3, 4, 5].map(i => `<i class="${i <= item.roastLevel ? 'on' : ''}"></i>`).join('');
    $('#pdRoast').innerHTML = `${esc(item.roast)} <span class="roast-pips">${pips}</span>`;
    $('#pdProcess').textContent = item.process;
    $('#pdOptionLabel').textContent = item.category === 'Beans'
        ? 'Select Bag Weight'
        : (item.category === 'Pastries' ? 'Select Pack Size' : 'Select Cup Size');

    $('#pdWeights').innerHTML = options.map((opt, idx) => `
        <button type="button" class="weight-btn ${idx === 0 ? 'active' : ''}" data-opt-idx="${idx}">
          ${esc(opt.label)} &middot; ${money(opt.price)}
        </button>
      `).join('');

    $('#pdQtyVal').textContent = '1';
    $('#reviewAuthor').value = currentUser ? (getCurrentUserRecord()?.fullName || currentUser.username) : '';
    $('#reviewText').value = '';
    setReviewStars(5);
    updatePdWishButton();
    renderPdReviews();

    bootstrap.Modal.getOrCreateInstance('#productModal').show();
}

function setReviewStars(val) {
    reviewRating = val;
    document.querySelectorAll('#reviewStars button').forEach(btn => {
        btn.classList.toggle('on', Number(btn.dataset.star) <= val);
    });
}

$('#pdWeights').addEventListener('click', e => {
    const btn = e.target.closest('[data-opt-idx]');
    if (!btn || !activeProductId) return;
    const item = find(activeProductId);
    const options = getProductOptions(item);
    selectedOption = options[Number(btn.dataset.optIdx)] || options[0];
    $('#pdPrice').textContent = money(selectedOption.price * pdQty);
    document.querySelectorAll('#pdWeights .weight-btn').forEach(b => b.classList.toggle('active', b === btn));
});

$('#pdQtyDec').addEventListener('click', () => {
    if (pdQty > 1) pdQty--;
    $('#pdQtyVal').textContent = String(pdQty);
    if (selectedOption) $('#pdPrice').textContent = money(selectedOption.price * pdQty);
});

$('#pdQtyInc').addEventListener('click', () => {
    if (pdQty < 20) pdQty++;
    $('#pdQtyVal').textContent = String(pdQty);
    if (selectedOption) $('#pdPrice').textContent = money(selectedOption.price * pdQty);
});

$('#pdAddBtn').addEventListener('click', () => {
    if (!activeProductId || !selectedOption) return;
    addToCart(activeProductId, selectedOption, pdQty);
    const btn = $('#pdAddBtn');
    btn.textContent = `Added ${pdQty}× (${selectedOption.label}) ✓`;
    setTimeout(() => { btn.textContent = 'Add to bag'; }, 1200);
});

$('#pdWishBtn').addEventListener('click', () => {
    if (activeProductId) toggleWishlist(activeProductId);
});

$('#reviewStars').addEventListener('click', e => {
    const btn = e.target.closest('[data-star]');
    if (btn) setReviewStars(Number(btn.dataset.star));
});

$('#reviewForm').addEventListener('submit', e => {
    e.preventDefault();
    if (!activeProductId) return;
    const author = $('#reviewAuthor').value.trim() || 'Coffee Lover';
    const text = $('#reviewText').value.trim();
    if (!text) return;

    const all = readJSON(STORAGE.reviews, {});
    if (!Array.isArray(all[activeProductId])) all[activeProductId] = [];
    const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    all[activeProductId].unshift({ author, rating: reviewRating, date, text });
    writeJSON(STORAGE.reviews, all);

    $('#reviewText').value = '';
    renderPdReviews();
    renderMenu();
});

// --- Coffee Blog Rendering & Reader (Keyboard Accessible) ---
function renderBlogFilters(active = activeBlogTopic) {
    activeBlogTopic = active;
    $('#blogFilters').innerHTML = BLOG_TOPICS.map(t =>
        `<button type="button" data-topic="${t}" aria-pressed="${t === activeBlogTopic}">${t}</button>`
    ).join('');
}

function renderBlogGrid() {
    const list = activeBlogTopic === 'All'
        ? BLOG_POSTS
        : BLOG_POSTS.filter(p => p.topic === activeBlogTopic);

    $('#blogGrid').innerHTML = list.map(p => `
        <article class="blog-card" data-blog="${p.id}" tabindex="0" role="button" aria-label="Read article: ${esc(p.title)}">
          <div class="blog-thumb">
            <img src="${p.img}" alt="${esc(p.title)}" loading="lazy" onerror="this.style.display='none'">
          </div>
          <div class="blog-body">
            <div class="blog-meta">
              <span>${esc(p.topic)}</span>
              <span>${esc(p.readTime)}</span>
            </div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.excerpt)}</p>
            <span class="blog-read-link">Read article &rarr;</span>
          </div>
        </article>
      `).join('');
}

function openBlogArticle(postId) {
    const post = BLOG_POSTS.find(p => p.id === postId);
    if (!post) return;
    $('#blogModalCat').textContent = post.topic;
    $('#blogModalTitle').textContent = post.title;
    $('#blogModalImg').src = post.img;
    $('#blogModalImg').alt = post.title;
    $('#blogModalAuthor').textContent = `By ${post.author}`;
    $('#blogModalReadTime').textContent = post.readTime;
    $('#blogModalContent').innerHTML = post.paragraphs.map(par => `<p class="mb-3">${esc(par)}</p>`).join('');
    $('#blogModalTip').textContent = post.tip;
    $('#blogModalShopBtn').dataset.shopCat = post.shopCat;
    bootstrap.Modal.getOrCreateInstance('#blogModal').show();
}

$('#blogFilters').addEventListener('click', e => {
    const btn = e.target.closest('[data-topic]');
    if (!btn) return;
    renderBlogFilters(btn.dataset.topic);
    renderBlogGrid();
});

$('#blogGrid').addEventListener('click', e => {
    const card = e.target.closest('[data-blog]');
    if (card) openBlogArticle(card.dataset.blog);
});

$('#blogGrid').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('[data-blog]');
        if (card) {
            e.preventDefault();
            openBlogArticle(card.dataset.blog);
        }
    }
});

$('#blogModalShopBtn').addEventListener('click', e => {
    const cat = e.currentTarget.dataset.shopCat || 'All';
    bootstrap.Modal.getOrCreateInstance('#blogModal').hide();
    searchQuery = '';
    $('#menuSearch').value = '';
    renderFilters(cat);
    renderMenu();
    $('#menu').scrollIntoView({ behavior: 'smooth' });
});

// --- Auth & Cart UI ---
function renderAuthUI() {
    const navBtn = $('#authNavBtn');
    const userBar = $('#cartUserBar');

    if (currentUser) {
        navBtn.textContent = currentUser.username;
        userBar.innerHTML = `
          <span>Ordering as <strong>${esc(currentUser.username)}</strong></span>
          <button type="button" id="cartAccountLink">My Account</button>
        `;
    } else {
        navBtn.textContent = 'Sign in';
        userBar.innerHTML = `
          <span>Guest bag</span>
          <button type="button" id="cartSignInLink">Sign in to order</button>
        `;
    }
}

function renderCart() {
    syncPromoValidity();
    const { entries, count, subtotal, discount, shipping, total, promoValid } = getCartTotals('delivery');

    $('#cartList').innerHTML = entries.length ? entries.map(([key, entry]) => {
        const m = find(entry.id);
        return `
          <div class="cart-row">
            <div>
              <h4>${esc(m.name)}</h4>
              <small>${esc(entry.variant)} &middot; ${money(entry.price)} each</small>
              <div class="qty">
                <button type="button" data-dec="${esc(key)}" aria-label="Remove one ${esc(m.name)}">-</button>
                <span>${entry.qty}</span>
                <button type="button" data-inc="${esc(key)}" aria-label="Add one ${esc(m.name)}">+</button>
              </div>
            </div>
            <div class="line-total">
              ${money(entry.price * entry.qty)}<br>
              <button class="link-remove" type="button" data-remove="${esc(key)}">Remove</button>
            </div>
          </div>
        `;
    }).join('') : `<div class="cart-empty">Your bag is empty.<br>Pick something from the bar to start an order.</div>`;

    $('#cartSubtotal').textContent = money(subtotal);
    $('#cartDiscountRow').hidden = discount <= 0;
    $('#cartDiscountLabel').textContent = promoValid && appliedPromo ? `Discount (${appliedPromo})` : 'Discount';
    $('#cartDiscount').textContent = `-${money(discount)}`;
    $('#cartShipping').textContent = subtotal === 0 ? '$0.00' : (shipping === 0 ? 'FREE' : money(shipping));
    $('#cartTotal').textContent = money(total);
    $('#cartCount').textContent = count;
    $('#checkoutBtn').disabled = entries.length === 0;
    $('#clearCartBtn').hidden = entries.length === 0;
    writeJSON(STORAGE.cart, cart);
}

// --- Full Checkout Flow & Interactive Payment Verification ---
function getSelectedFulfill() {
    return document.querySelector('input[name="fulfill"]:checked')?.value || 'delivery';
}

function getSelectedPayment() {
    return document.querySelector('input[name="payment"]:checked')?.value || 'Cash on Delivery (COD)';
}

function renderPaymentDetails() {
    const method = getSelectedPayment();
    const box = $('#paymentDetailsBox');
    const userTag = currentUser ? currentUser.username.toUpperCase() : 'GUEST';

    if (method === 'Cash on Delivery (COD)') {
        box.innerHTML = `<div class="text-secondary">Pay in cash when your order arrives or at the bar counter.</div>`;
    } else if (method === 'Bank Transfer (VietQR)') {
        box.innerHTML = `
          <div class="fw-semibold mb-1">VietQR Transfer Details (Demo)</div>
          <div class="mono small mb-2">
            Bank: MB Bank &middot; Acct: 0987 654 3210<br>
            Name: EMBER &amp; BEAN ROASTERS<br>
            Memo: EMBER-${esc(userTag)}
          </div>
          <div class="form-check small">
            <input class="form-check-input" type="checkbox" id="payQrConfirm">
            <label class="form-check-label" for="payQrConfirm">I have completed the bank transfer with the memo above.</label>
          </div>
        `;
    } else if (method === 'Credit / Debit Card') {
        box.innerHTML = `
          <div class="fw-semibold mb-2">Card Details (Demo Validation)</div>
          <div class="field mb-2">
            <label for="payCardName">Cardholder name</label>
            <input type="text" id="payCardName" placeholder="NGUYEN VAN A">
          </div>
          <div class="field mb-2">
            <label for="payCardNum">Card number (16 digits)</label>
            <input type="text" id="payCardNum" inputmode="numeric" maxlength="19" placeholder="4242 4242 4242 4242">
          </div>
          <div class="row g-2">
            <div class="col-6">
              <div class="field mb-0">
                <label for="payCardExp">Expiry (MM/YY)</label>
                <input type="text" id="payCardExp" maxlength="5" placeholder="12/28">
              </div>
            </div>
            <div class="col-6">
              <div class="field mb-0">
                <label for="payCardCvc">CVC</label>
                <input type="password" id="payCardCvc" inputmode="numeric" maxlength="4" placeholder="123">
              </div>
            </div>
          </div>
        `;
    } else if (method === 'MoMo E-Wallet') {
        const rec = getCurrentUserRecord();
        box.innerHTML = `
          <div class="fw-semibold mb-2">MoMo E-Wallet Confirmation (Demo)</div>
          <div class="field mb-2">
            <label for="payMomoPhone">MoMo phone number</label>
            <input type="tel" id="payMomoPhone" value="${esc(rec?.phone || '')}" placeholder="09xx xxx xxx">
          </div>
          <div class="form-check small">
            <input class="form-check-input" type="checkbox" id="payMomoConfirm">
            <label class="form-check-label" for="payMomoConfirm">I approve this MoMo payment request.</label>
          </div>
        `;
    }
}

function validatePaymentStep() {
    const method = getSelectedPayment();
    if (method === 'Bank Transfer (VietQR)') {
        if (!$('#payQrConfirm')?.checked) return 'Please confirm that you completed the VietQR transfer.';
    } else if (method === 'Credit / Debit Card') {
        const name = ($('#payCardName')?.value || '').trim();
        const num = ($('#payCardNum')?.value || '').replace(/\s+/g, '');
        const exp = ($('#payCardExp')?.value || '').trim();
        const cvc = ($('#payCardCvc')?.value || '').trim();
        if (!name) return 'Enter the cardholder name.';
        if (!/^\d{16}$/.test(num)) return 'Enter a valid 16-digit card number.';
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp)) return 'Enter card expiry in MM/YY format.';
        const [expMonth, expYearShort] = exp.split('/').map(Number);
        const now = new Date();
        const expYear = 2000 + expYearShort;
        const nowYear = now.getFullYear();
        const nowMonth = now.getMonth() + 1;
        if (expYear < nowYear || (expYear === nowYear && expMonth < nowMonth)) {
            return 'This card has expired. Enter a future expiry date.';
        }
        if (expYear > nowYear + 20) {
            return 'Enter a valid expiry year.';
        }
        if (!/^\d{3,4}$/.test(cvc)) return 'Enter a valid 3 or 4 digit CVC.';
    } else if (method === 'MoMo E-Wallet') {
        const phone = ($('#payMomoPhone')?.value || '').replace(/\s+/g, '');
        if (!/^\d{9,11}$/.test(phone)) return 'Enter a valid MoMo phone number (9-11 digits).';
        if (!$('#payMomoConfirm')?.checked) return 'Please approve the MoMo payment request.';
    }
    return '';
}

function updateCheckoutSummary() {
    syncPromoValidity();
    const fulfill = getSelectedFulfill();
    const { entries, subtotal, discount, shipping, total, promoValid } = getCartTotals(fulfill);

    $('#checkoutItemsList').innerHTML = entries.map(([, e]) => {
        const m = find(e.id);
        return `<div class="d-flex justify-content-between mb-1">
          <span>${e.qty}× ${esc(m.name)} <small class="text-secondary">(${esc(e.variant)})</small></span>
          <span class="mono">${money(e.price * e.qty)}</span>
        </div>`;
    }).join('');

    $('#coSubtotal').textContent = money(subtotal);
    $('#coDiscountRow').hidden = discount <= 0;
    $('#coDiscountLabel').textContent = promoValid && appliedPromo ? `Discount (${appliedPromo})` : 'Discount';
    $('#coDiscount').textContent = `-${money(discount)}`;
    $('#coShipping').textContent = shipping === 0 ? 'FREE' : money(shipping);
    $('#coTotal').textContent = money(total);
}

function openCheckoutModal() {
    const rec = getCurrentUserRecord();
    if (!rec) return;
    syncPromoValidity();
    const { entries } = getCartTotals();
    if (!entries.length) return;

    $('#checkoutBanner').className = 'form-banner';
    $('#checkoutBanner').textContent = '';

    const fulfill = getSelectedFulfill();
    $('#shippingFields').style.display = fulfill === 'delivery' ? '' : 'none';
    $('#pickupFields').style.display = fulfill === 'pickup' ? '' : 'none';

    $('#pickupName').value = rec.fullName || rec.username;
    $('#pickupPhone').value = rec.phone || '';

    const addrs = rec.addresses || [];
    const sel = $('#savedAddrSelect');
    if (addrs.length) {
        sel.hidden = false;
        sel.innerHTML = addrs.map((a, idx) =>
            `<option value="${idx}" ${a.isDefault ? 'selected' : ''}>${esc(a.label)}${a.isDefault ? ' (Default)' : ''}</option>`
        ).join('') + `<option value="new">+ Enter new address</option>`;
        const defIdx = Math.max(0, addrs.findIndex(a => a.isDefault));
        fillShippingFromAddress(addrs[defIdx]);
    } else {
        sel.hidden = true;
        $('#shipName').value = rec.fullName || rec.username;
        $('#shipPhone').value = rec.phone || '';
        $('#shipStreet').value = '';
    }
    $('#shipNote').value = '';
    $('#coPromoInput').value = appliedPromo || '';
    if (appliedPromo && PROMOS[appliedPromo]) {
        $('#coPromoMsg').textContent = `Applied ${appliedPromo}: ${PROMOS[appliedPromo].desc}`;
        $('#coPromoMsg').className = 'promo-msg ok';
    } else {
        $('#coPromoMsg').textContent = '';
        $('#coPromoMsg').className = 'promo-msg';
    }

    renderPaymentDetails();
    updateCheckoutSummary();
    bootstrap.Modal.getOrCreateInstance('#checkoutModal').show();
}

function fillShippingFromAddress(addr) {
    if (!addr) return;
    $('#shipName').value = addr.recipient || '';
    $('#shipPhone').value = addr.phone || '';
    $('#shipStreet').value = addr.street || '';
}

$('#savedAddrSelect').addEventListener('change', e => {
    const rec = getCurrentUserRecord();
    if (!rec) return;
    if (e.target.value === 'new') {
        $('#shipName').value = rec.fullName || rec.username;
        $('#shipPhone').value = rec.phone || '';
        $('#shipStreet').value = '';
    } else {
        fillShippingFromAddress(rec.addresses[Number(e.target.value)]);
    }
});

$('#fulfillGroup').addEventListener('change', () => {
    const fulfill = getSelectedFulfill();
    document.querySelectorAll('#fulfillGroup .pay-opt').forEach(lbl => {
        lbl.classList.toggle('active', lbl.querySelector('input').checked);
    });
    $('#shippingFields').style.display = fulfill === 'delivery' ? '' : 'none';
    $('#pickupFields').style.display = fulfill === 'pickup' ? '' : 'none';
    updateCheckoutSummary();
});

$('#paymentGroup').addEventListener('change', () => {
    document.querySelectorAll('#paymentGroup .pay-opt').forEach(lbl => {
        lbl.classList.toggle('active', lbl.querySelector('input').checked);
    });
    renderPaymentDetails();
});

$('#promoForm').addEventListener('submit', e => {
    e.preventDefault();
    applyPromoCode($('#promoInput').value);
});

document.querySelectorAll('.promo-hints button').forEach(btn => {
    btn.addEventListener('click', () => {
        $('#promoInput').value = btn.dataset.code;
        applyPromoCode(btn.dataset.code);
    });
});

$('#coPromoBtn').addEventListener('click', () => {
    applyPromoCode($('#coPromoInput').value);
});

function generateUniqueOrderNo(existingOrders) {
    const used = new Set(existingOrders.map(o => o.id));
    let code;
    do {
        code = 'EB-' + Math.floor(1000 + Math.random() * 9000);
    } while (used.has(code));
    return code;
}

$('#checkoutForm').addEventListener('submit', e => {
    e.preventDefault();
    syncPromoValidity();
    const fulfill = getSelectedFulfill();
    const payment = getSelectedPayment();
    const banner = $('#checkoutBanner');
    banner.className = 'form-banner';
    banner.textContent = '';

    let shippingInfo;

    if (fulfill === 'delivery') {
        const name = $('#shipName').value.trim();
        const phone = $('#shipPhone').value.trim();
        const street = $('#shipStreet').value.trim();
        const note = $('#shipNote').value.trim();

        if (!name || !phone || !street) {
            banner.className = 'form-banner show error';
            banner.textContent = 'Please fill in recipient name, phone number, and street address.';
            return;
        }

        shippingInfo = { method: 'Home Delivery', recipient: name, phone, address: street, note };

        if ($('#saveAddrCheck').checked) {
            updateCurrentUserRecord(u => {
                const exists = u.addresses.some(a => a.street.toLowerCase() === street.toLowerCase());
                if (!exists) {
                    u.addresses.push({
                        id: 'addr_' + Date.now(),
                        label: u.addresses.length ? 'Saved Address' : 'Home',
                        recipient: name,
                        phone,
                        street,
                        isDefault: u.addresses.length === 0
                    });
                }
                return u;
            });
        }
    } else {
        const name = $('#pickupName').value.trim();
        const phone = $('#pickupPhone').value.trim();
        if (!name || !phone) {
            banner.className = 'form-banner show error';
            banner.textContent = 'Please enter your name and phone number for bar pickup.';
            return;
        }
        shippingInfo = { method: 'Bar Pickup', recipient: name, phone, address: '14 Alder Lane, Old Town (Pickup)' };
    }

    const payErr = validatePaymentStep();
    if (payErr) {
        banner.className = 'form-banner show error';
        banner.textContent = payErr;
        return;
    }

    const { entries, subtotal, discount, shipping, total, promoValid } = getCartTotals(fulfill);
    if (!entries.length || !currentUser) return;

    const items = entries.map(([, entry]) => {
        const m = find(entry.id);
        return { id: m.id, name: m.name, variant: entry.variant, price: entry.price, qty: entry.qty };
    });

    const orders = getOrders();
    const orderNo = generateUniqueOrderNo(orders);
    const dateStr = new Date().toLocaleDateString('en-US', {
        timeZone: 'Asia/Ho_Chi_Minh',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    orders.push({
        id: orderNo,
        username: currentUser.username,
        date: dateStr,
        items,
        subtotal,
        discount,
        promo: promoValid ? appliedPromo : null,
        shipping,
        total,
        fulfill,
        shippingInfo,
        payment,
        statusStep: 1
    });
    writeJSON(STORAGE.orders, orders);

    $('#successMsg').textContent = `${orderNo} · Total ${money(total)} (${payment})`;
    $('#successMeta').textContent = `${shippingInfo.method}: ${shippingInfo.address}`;
    $('#successPickup').textContent = fulfill === 'pickup'
        ? `We'll call ${shippingInfo.recipient} (${shippingInfo.phone}) when your order is ready at the bar (~8 min).`
        : `Your coffee is now roasting & preparing. Track live status anytime in My Account.`;

    cart = {};
    appliedPromo = null;
    $('#promoInput').value = '';
    setPromoBanner('', '');
    renderCart();

    const coEl = $('#checkoutModal');
    coEl.addEventListener('hidden.bs.modal', () => {
        bootstrap.Modal.getOrCreateInstance('#successModal').show();
    }, { once: true });
    bootstrap.Modal.getOrCreateInstance(coEl).hide();
});

$('#trackOrderNowBtn').addEventListener('click', () => {
    const sucEl = $('#successModal');
    sucEl.addEventListener('hidden.bs.modal', () => {
        renderAccountModal('orders');
        bootstrap.Modal.getOrCreateInstance('#accountModal').show();
    }, { once: true });
    bootstrap.Modal.getOrCreateInstance(sucEl).hide();
});

// --- Auth Modal Helpers ---
function setBanner(text, type) {
    const el = $('#authBanner');
    if (!text) {
        el.className = 'form-banner';
        el.textContent = '';
        return;
    }
    el.className = `form-banner show ${type}`;
    el.textContent = text;
}

function setFieldErr(inputId, errId, msg) {
    const input = $(inputId);
    const err = $(errId);
    err.textContent = msg;
    input.classList.toggle('invalid', Boolean(msg));
}

function clearAuthErrors() {
    setFieldErr('#authUsername', '#errUsername', '');
    setFieldErr('#authEmail', '#errEmail', '');
    setFieldErr('#authPassword', '#errPassword', '');
    setFieldErr('#authVerify', '#errVerify', '');
    setBanner('', '');
}

function setAuthMode(mode, infoMsg = '') {
    authMode = mode;
    const isSignIn = mode === 'signin';

    $('#authModalTitle').textContent = isSignIn ? 'Welcome back' : 'Create your account';
    $('#tabSignIn').classList.toggle('active', isSignIn);
    $('#tabSignUp').classList.toggle('active', !isSignIn);
    $('#emailField').classList.toggle('hidden', isSignIn);
    $('#verifyField').classList.toggle('hidden', isSignIn);
    $('#authUsernameLabel').textContent = isSignIn ? 'Username or email' : 'Username (6-18 chars)';
    $('#authSubmitBtn').textContent = isSignIn ? 'Sign in' : 'Create account';

    $('#authForm').reset();
    clearAuthErrors();
    if (infoMsg) setBanner(infoMsg, 'info');
}

function openAuthModal(mode = 'signin', infoMsg = '') {
    setAuthMode(mode, infoMsg);
    bootstrap.Modal.getOrCreateInstance('#authModal').show();
}

// --- My Account Dashboard ---
function switchAccountTab(paneName) {
    document.querySelectorAll('#acctTabs button').forEach(b => {
        b.classList.toggle('active', b.dataset.pane === paneName);
    });
    document.querySelectorAll('.acct-pane').forEach(p => {
        p.classList.toggle('active', p.id === `pane-${paneName}`);
    });
}

function renderProfileTab() {
    const rec = getCurrentUserRecord();
    if (!rec) return;
    const userOrders = getOrders().filter(o => o.username === rec.username);
    $('#acctHeaderSub').textContent = `${rec.fullName} · ${rec.email}`;
    $('#profUsername').textContent = rec.username;
    $('#profJoined').textContent = rec.joinedAt;
    $('#profOrderCount').textContent = String(userOrders.length);
    $('#profFullName').value = rec.fullName || '';
    $('#profPhone').value = rec.phone || '';
    $('#profEmail').value = rec.email || '';
    $('#profPref').value = rec.pref || '';
    $('#profileBanner').className = 'form-banner';
    $('#profileBanner').textContent = '';
}

function renderAddressesTab() {
    const rec = getCurrentUserRecord();
    if (!rec) return;
    const list = rec.addresses || [];
    $('#addressList').innerHTML = list.length ? list.map(a => `
        <div class="addr-card">
          <div class="addr-card-head">
            <div>
              <strong>${esc(a.label)}</strong>
              ${a.isDefault ? '<span class="item-tag ms-2">Default</span>' : ''}
            </div>
            <div class="d-flex gap-2">
              ${!a.isDefault ? `<button type="button" class="btn-soft py-1 px-2" data-addr-default="${esc(a.id)}">Set default</button>` : ''}
              <button type="button" class="link-remove mt-0" data-addr-del="${esc(a.id)}">Delete</button>
            </div>
          </div>
          <div class="small">${esc(a.recipient)} &middot; <span class="mono">${esc(a.phone)}</span></div>
          <div class="small text-secondary">${esc(a.street)}</div>
        </div>
      `).join('') : `<p class="text-secondary small">No saved shipping addresses yet. Add one below for faster checkout.</p>`;
}

function renderOrdersTab() {
    if (!currentUser) return;
    const userOrders = getOrders()
        .filter(o => o.username === currentUser.username)
        .reverse();

    $('#orderHistoryList').innerHTML = userOrders.length ? userOrders.map(o => {
        const isPickup = o.fulfill === 'pickup' || o.shippingInfo?.method === 'Bar Pickup';
        const labels = isPickup ? PICKUP_STATUSES : DELIVERY_STATUSES;
        const step = typeof o.statusStep === 'number' ? o.statusStep : 3;
        const stepsHtml = labels.map((label, idx) => {
            const cls = idx < step ? 'done' : (idx === step ? 'current' : '');
            return `<div class="track-step ${cls}"><div class="track-bar"></div><span>${label}</span></div>`;
        }).join('');

        return `
        <div class="order-card">
          <div class="order-card-head">
            <span>${esc(o.id)} &middot; ${esc(o.date)}</span>
            <strong>${money(o.total)}</strong>
          </div>
          <p class="order-items-list">${o.items.map(i => `${i.qty}× ${esc(i.name)}${i.variant ? ` (${esc(i.variant)})` : ''}`).join(', ')}</p>
          <div class="small text-secondary d-flex flex-wrap justify-content-between gap-2">
            <span>${esc(o.shippingInfo?.method || 'Pickup')}: ${esc(o.shippingInfo?.address || '14 Alder Lane')}</span>
            <span>${esc(o.payment || 'Paid at bar')}${o.promo ? ` · Code ${esc(o.promo)}` : ''}</span>
          </div>
          <div class="track-steps">${stepsHtml}</div>
          ${step < 3 ? `<div class="text-end mt-2"><button type="button" class="btn-soft py-1 px-2" data-advance-order="${esc(o.id)}">Simulate next status &rarr;</button></div>` : ''}
        </div>
      `;
    }).join('') : `<p class="text-secondary small mb-0">No orders placed yet. Your order history and live tracker will appear here.</p>`;
}

function renderWishlistTab() {
    const ids = getWishlist();
    $('#acctWishCount').textContent = ids.length ? `(${ids.length})` : '';
    $('#wishlistList').innerHTML = ids.length ? ids.map(id => {
        const m = find(id);
        return `
        <div class="wish-card">
          <img src="${m.img}" alt="${esc(m.name)}">
          <div class="flex-grow-1">
            <div class="fw-semibold">${esc(m.name)}</div>
            <div class="small text-secondary">${esc(m.beanType)} &middot; <span class="mono">${money(m.price)}</span></div>
          </div>
          <div class="d-flex gap-2">
            <button type="button" class="btn-soft py-1 px-2" data-wish-detail="${m.id}">View</button>
            <button type="button" class="btn-soft py-1 px-2" data-wish-add="${m.id}">+ Bag</button>
            <button type="button" class="link-remove mt-0" data-wish-remove="${m.id}">Remove</button>
          </div>
        </div>
      `;
    }).join('') : `<p class="text-secondary small mb-0">No favorite items yet. Tap the heart &#9825; on any drink or coffee bag to save it here.</p>`;
}

function renderAccountModal(initialTab = 'profile') {
    if (!currentUser) return;
    renderProfileTab();
    renderAddressesTab();
    renderOrdersTab();
    renderWishlistTab();
    switchAccountTab(initialTab);
}

$('#acctTabs').addEventListener('click', e => {
    const btn = e.target.closest('[data-pane]');
    if (btn) switchAccountTab(btn.dataset.pane);
});

$('#profileForm').addEventListener('submit', e => {
    e.preventDefault();
    const fullName = $('#profFullName').value.trim();
    const phone = $('#profPhone').value.trim();
    const email = $('#profEmail').value.trim().toLowerCase();
    const pref = $('#profPref').value.trim();
    const banner = $('#profileBanner');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        banner.className = 'form-banner show error';
        banner.textContent = 'Please enter a valid email address.';
        return;
    }

    const emailTaken = getUsers().some(u =>
        u.username !== currentUser.username && u.email.toLowerCase() === email
    );
    if (emailTaken) {
        banner.className = 'form-banner show error';
        banner.textContent = 'That email address is already used by another account.';
        return;
    }

    updateCurrentUserRecord(u => ({
        ...u,
        fullName: fullName || u.username,
        phone,
        email,
        pref
    }));
    renderAuthUI();
    renderProfileTab();
    banner.className = 'form-banner show success';
    banner.textContent = 'Profile updated and saved.';
});

$('#addressForm').addEventListener('submit', e => {
    e.preventDefault();
    const label = $('#addrLabel').value.trim() || 'Home';
    const recipient = $('#addrRecipient').value.trim();
    const phone = $('#addrPhone').value.trim();
    const street = $('#addrStreet').value.trim();
    if (!recipient || !phone || !street) return;

    updateCurrentUserRecord(u => {
        u.addresses.push({
            id: 'addr_' + Date.now(),
            label,
            recipient,
            phone,
            street,
            isDefault: u.addresses.length === 0
        });
        return u;
    });
    e.target.reset();
    renderAddressesTab();
});

$('#addressList').addEventListener('click', e => {
    const defId = e.target.dataset.addrDefault;
    const delId = e.target.dataset.addrDel;
    if (defId) {
        updateCurrentUserRecord(u => {
            u.addresses.forEach(a => a.isDefault = a.id === defId);
            return u;
        });
        renderAddressesTab();
    } else if (delId) {
        updateCurrentUserRecord(u => {
            u.addresses = u.addresses.filter(a => a.id !== delId);
            if (u.addresses.length && !u.addresses.some(a => a.isDefault)) u.addresses[0].isDefault = true;
            return u;
        });
        renderAddressesTab();
    }
});

$('#orderHistoryList').addEventListener('click', e => {
    const orderId = e.target.dataset.advanceOrder;
    if (!orderId) return;
    const orders = getOrders();
    const target = orders.find(o => o.id === orderId);
    if (target) {
        target.statusStep = Math.min(3, (target.statusStep ?? 1) + 1);
        writeJSON(STORAGE.orders, orders);
        renderOrdersTab();
    }
});

$('#wishlistList').addEventListener('click', e => {
    if (e.target.dataset.wishRemove) {
        toggleWishlist(e.target.dataset.wishRemove);
    } else if (e.target.dataset.wishAdd) {
        addToCart(e.target.dataset.wishAdd);
        e.target.textContent = 'Added ✓';
        setTimeout(() => { e.target.textContent = '+ Bag'; }, 900);
    } else if (e.target.dataset.wishDetail) {
        const id = e.target.dataset.wishDetail;
        const accEl = $('#accountModal');
        accEl.addEventListener('hidden.bs.modal', () => openProductDetail(id), { once: true });
        bootstrap.Modal.getOrCreateInstance(accEl).hide();
    }
});

// --- Core Event Listeners ---
$('#filters').addEventListener('click', e => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    renderFilters(btn.dataset.cat);
    renderMenu();
});

$('#menuSearch').addEventListener('input', e => {
    searchQuery = e.target.value;
    renderMenu();
});

$('#menuGrid').addEventListener('click', e => {
    if (e.target.id === 'resetMenuBtn') {
        activeCategory = 'All';
        searchQuery = '';
        $('#menuSearch').value = '';
        renderFilters();
        renderMenu();
        return;
    }

    const wishBtn = e.target.closest('[data-wish]');
    if (wishBtn) {
        toggleWishlist(wishBtn.dataset.wish);
        return;
    }

    const detailTarget = e.target.closest('[data-detail]');
    if (detailTarget) {
        openProductDetail(detailTarget.dataset.detail);
        return;
    }

    const btn = e.target.closest('[data-add]');
    if (!btn) return;
    addToCart(btn.dataset.add);
    btn.textContent = 'Added ✓';
    btn.classList.add('done');
    clearTimeout(btn._resetTimer);
    btn._resetTimer = setTimeout(() => {
        btn.textContent = 'Add to bag';
        btn.classList.remove('done');
    }, 750);
});

$('#menuGrid').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
        const detailTarget = e.target.closest('[data-detail]');
        if (detailTarget && detailTarget.tagName !== 'BUTTON') {
            e.preventDefault();
            openProductDetail(detailTarget.dataset.detail);
        }
    }
});

$('#cartList').addEventListener('click', e => {
    const t = e.target;
    if (t.dataset.inc && cart[t.dataset.inc]) cart[t.dataset.inc].qty++;
    else if (t.dataset.dec && cart[t.dataset.dec]) {
        if (--cart[t.dataset.dec].qty <= 0) delete cart[t.dataset.dec];
    } else if (t.dataset.remove) delete cart[t.dataset.remove];
    else return;
    renderCart();
});

$('#clearCartBtn').addEventListener('click', () => {
    cart = {};
    appliedPromo = null;
    $('#promoInput').value = '';
    setPromoBanner('', '');
    renderCart();
});

$('#authNavBtn').addEventListener('click', () => {
    if (currentUser) {
        renderAccountModal('profile');
        bootstrap.Modal.getOrCreateInstance('#accountModal').show();
    } else {
        pendingCheckout = false;
        openAuthModal('signin');
    }
});

$('#cartUserBar').addEventListener('click', e => {
    if (e.target.id === 'cartSignInLink') {
        pendingCheckout = false;
        const panel = $('#cartPanel');
        panel.addEventListener('hidden.bs.offcanvas', () => openAuthModal('signin'), { once: true });
        bootstrap.Offcanvas.getOrCreateInstance(panel).hide();
    } else if (e.target.id === 'cartAccountLink') {
        const panel = $('#cartPanel');
        panel.addEventListener('hidden.bs.offcanvas', () => {
            renderAccountModal('profile');
            bootstrap.Modal.getOrCreateInstance('#accountModal').show();
        }, { once: true });
        bootstrap.Offcanvas.getOrCreateInstance(panel).hide();
    }
});

$('#checkoutBtn').addEventListener('click', () => {
    const panel = $('#cartPanel');
    if (!currentUser) {
        pendingCheckout = true;
        panel.addEventListener('hidden.bs.offcanvas', () => {
            openAuthModal('signin', 'Sign in or create an account to complete checkout.');
        }, { once: true });
        bootstrap.Offcanvas.getOrCreateInstance(panel).hide();
        return;
    }
    panel.addEventListener('hidden.bs.offcanvas', () => openCheckoutModal(), { once: true });
    bootstrap.Offcanvas.getOrCreateInstance(panel).hide();
});

$('#tabSignIn').addEventListener('click', () => setAuthMode('signin'));
$('#tabSignUp').addEventListener('click', () => setAuthMode('signup'));

$('#authForm').addEventListener('submit', async e => {
    e.preventDefault();
    clearAuthErrors();

    const username = $('#authUsername').value.trim();
    const email = $('#authEmail').value.trim().toLowerCase();
    const password = $('#authPassword').value;
    const verify = $('#authVerify').value;
    const users = getUsers();

    let valid = true;

    if (authMode === 'signin') {
        if (!username) {
            setFieldErr('#authUsername', '#errUsername', 'Enter your username or email.');
            valid = false;
        }
        if (!password) {
            setFieldErr('#authPassword', '#errPassword', 'Enter your password.');
            valid = false;
        }
        if (!valid) return;

        const candidate = users.find(u =>
            u.username.toLowerCase() === username.toLowerCase() || u.email.toLowerCase() === username.toLowerCase()
        );
        const ok = candidate && await verifyPassword(password, candidate.password);

        if (!ok) {
            setBanner('Invalid username/email or password.', 'error');
            return;
        }

        // Upgrade legacy password hash to PBKDF2-SHA256 seamlessly on login
        if (!candidate.password.startsWith('pbkdf2$') && window.crypto && crypto.subtle) {
            candidate.password = await hashPassword(password);
            writeJSON(STORAGE.users, users);
        }

        currentUser = { username: candidate.username, email: candidate.email, fullName: candidate.fullName || candidate.username };
    } else {
        if (username.length < 6 || username.length > 18) {
            setFieldErr('#authUsername', '#errUsername', 'Username must be 6 to 18 characters.');
            valid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setFieldErr('#authEmail', '#errEmail', 'Enter a valid email address.');
            valid = false;
        }

        if (password.length < 8 || password.length > 20) {
            setFieldErr('#authPassword', '#errPassword', 'Password must be 8 to 20 characters.');
            valid = false;
        }

        if (!verify || verify !== password) {
            setFieldErr('#authVerify', '#errVerify', 'Passwords do not match.');
            valid = false;
        }

        if (!valid) return;

        const exists = users.find(u =>
            u.username.toLowerCase() === username.toLowerCase() || u.email.toLowerCase() === email
        );

        if (exists) {
            setBanner('An account with that username or email already exists.', 'error');
            return;
        }

        let hashedPassword;
        try {
            hashedPassword = await hashPassword(password);
        } catch (err) {
            setBanner(err.message, 'error');
            return;
        }

        const joinedAt = new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
        users.push({
            username,
            email,
            password: hashedPassword,
            fullName: username,
            phone: '',
            pref: '',
            joinedAt,
            addresses: []
        });
        writeJSON(STORAGE.users, users);

        currentUser = { username, email, fullName: username };
    }

    writeJSON(STORAGE.session, currentUser);
    renderAuthUI();
    renderMenu();
    renderCart();

    const modalEl = $('#authModal');
    const shouldCheckout = pendingCheckout;
    pendingCheckout = false;

    modalEl.addEventListener('hidden.bs.modal', () => {
        if (shouldCheckout) openCheckoutModal();
    }, { once: true });
    bootstrap.Modal.getOrCreateInstance(modalEl).hide();
});

$('#signOutBtn').addEventListener('click', () => {
    currentUser = null;
    localStorage.removeItem(STORAGE.session);
    renderAuthUI();
    renderMenu();
    renderCart();
    bootstrap.Modal.getOrCreateInstance('#accountModal').hide();
});

// --- Newsletter (Persisted to localStorage with duplicate check) ---
$('#newsForm').addEventListener('submit', e => {
    e.preventDefault();
    const email = $('#newsEmail').value.trim().toLowerCase();
    if (!email) return;
    const list = readJSON(STORAGE.newsletter, []);
    if (list.includes(email)) {
        $('#newsMsg').textContent = `${email} is already subscribed to the roast list.`;
    } else {
        list.push(email);
        writeJSON(STORAGE.newsletter, list);
        $('#newsMsg').textContent = `Saved ${email} to the roast list. Use EMBER10 on your first order!`;
    }
    e.target.reset();
});

// --- Hanoi Weather (Open-Meteo) & Vietnam Time (TimeAPI.io) ---
const WEATHER_CODES = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Rime fog',
    51: 'Light drizzle',
    53: 'Drizzle',
    55: 'Heavy drizzle',
    61: 'Light rain',
    63: 'Rain',
    65: 'Heavy rain',
    80: 'Rain showers',
    81: 'Moderate showers',
    82: 'Heavy showers',
    95: 'Thunderstorm',
    96: 'Storm with hail',
    99: 'Heavy storm'
};

function updateShopStatus(vnNow) {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Ho_Chi_Minh',
        weekday: 'short',
        hour: 'numeric',
        hour12: false
    }).formatToParts(vnNow);

    const day = parts.find(p => p.type === 'weekday').value;
    const hour = Number(parts.find(p => p.type === 'hour').value) % 24;

    let isOpen = false;
    if (day === 'Sun') isOpen = hour >= 8 && hour < 16;
    else if (day === 'Sat') isOpen = hour >= 8 && hour < 18;
    else isOpen = hour >= 7 && hour < 18;

    const pill = $('#shopStatus');
    pill.className = `status-pill ${isOpen ? 'open' : 'closed'}`;
    pill.innerHTML = `<span class="status-dot"></span><span>${isOpen ? 'Open now' : 'Closed now'}</span>`;
}

async function initVietnamTime() {
    let timeOffset = 0;

    try {
        const res = await fetch('https://timeapi.io/api/time/current/zone?timeZone=Asia/Ho_Chi_Minh');
        if (res.ok) {
            const data = await res.json();
            const apiTime = new Date(data.dateTime + '+07:00').getTime();
            if (!Number.isNaN(apiTime)) timeOffset = apiTime - Date.now();
        }
    } catch (err) {
    }

    const tick = () => {
        const vnNow = new Date(Date.now() + timeOffset);

        $('#vnTime').textContent = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Ho_Chi_Minh',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        }).format(vnNow) + ' ICT';

        $('#vnDate').textContent = new Intl.DateTimeFormat('en-US', {
            timeZone: 'Asia/Ho_Chi_Minh',
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        }).format(vnNow);

        updateShopStatus(vnNow);
    };

    tick();
    setInterval(tick, 1000);
}

async function initHanoiWeather() {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=21.0285&longitude=105.8542&current=temperature_2m,apparent_temperature,weather_code,is_day&timezone=Asia%2FHo_Chi_Minh';

    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('Weather API error');
        const { current } = await res.json();

        const temp = Math.round(current.temperature_2m);
        const feels = Math.round(current.apparent_temperature);
        const desc = WEATHER_CODES[current.weather_code] || 'Mild weather';
        const isRain = [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(current.weather_code);

        $('#hnTemp').textContent = `${temp}°C`;
        $('#hnDesc').textContent = `${desc} · Feels ${feels}°C`;

        let tip = 'Great weather for a pour over on the outside bench.';
        if (isRain) {
            tip = 'Rainy in Hanoi — warm up inside with a Flat White & Cardamom Bun.';
        } else if (temp >= 28) {
            tip = 'Warm day out — cool down with our 18-hour Cold Brew or Espresso Tonic.';
        } else if (temp <= 18) {
            tip = 'Chilly Hanoi breeze — a hot Mocha or Cortado hits right now.';
        } else if (!current.is_day) {
            tip = 'Evening in Hanoi — grab a 250g bag of beans for tomorrow morning.';
        }
        $('#weatherTip').textContent = tip;
    } catch (err) {
        $('#hnTemp').textContent = 'N/A';
        $('#hnDesc').textContent = 'Weather offline';
        $('#weatherTip').textContent = 'Could not load Hanoi weather right now.';
    }
}

// --- Built-in Ember Barista AI Chatbot (Cloudflare Worker Proxy + Offline Fallback) ---
const PROXY_URL = 'https://ember-chat.tranquanh2410.workers.dev';

const chatFab = $('#chatFab');
const chatPanel = $('#chatPanel');
const chatMessages = $('#chatMessages');
const chatInput = $('#chatInput');
const chatSendBtn = $('#chatForm button[type="submit"]');
const chatStatusText = $('#chatStatusText');

let chatStarted = false;
let chatBusy = false;
let chatHistory = [];

function addChatMessage(role, text, actions = []) {
    const bubble = document.createElement('div');
    bubble.className = `chat-msg ${role}`;

    const body = document.createElement('div');
    body.textContent = text;
    bubble.appendChild(body);

    if (actions.length) {
        const row = document.createElement('div');
        row.className = 'chat-actions';
        actions.forEach(action => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = action.label;
            btn.addEventListener('click', () => action.onClick(btn));
            row.appendChild(btn);
        });
        bubble.appendChild(row);
    }

    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return bubble;
}

function addTypingIndicator() {
    const bubble = document.createElement('div');
    bubble.className = 'chat-msg bot';
    bubble.innerHTML = '<div class="typing-dots" aria-label="Ember Barista is typing"><span></span><span></span><span></span></div>';
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return bubble;
}

function makeAddAction(item) {
    return {
        label: `+ Add ${item.name}`,
        onClick: btn => {
            addToCart(item.id);
            btn.textContent = 'Added ✓';
            setTimeout(() => { btn.textContent = `+ Add ${item.name}`; }, 1100);
        }
    };
}

function makeDetailAction(item) {
    return {
        label: `Details`,
        onClick: () => openProductDetail(item.id)
    };
}

function makeCategoryAction(cat) {
    return {
        label: `View ${cat}`,
        onClick: () => {
            searchQuery = '';
            $('#menuSearch').value = '';
            renderFilters(cat);
            renderMenu();
            $('#menu').scrollIntoView({ behavior: 'smooth' });
        }
    };
}

const ITEM_ALIASES = {
    esp: ['espresso', 'espressos'],
    cor: ['cortado', 'cortados'],
    fw: ['flat white', 'flat whites'],
    cap: ['cappuccino', 'cappuccinos'],
    moc: ['mocha', 'mochas'],
    eth: ['ethiopia guji', 'ethiopia', 'guji'],
    col: ['colombia huila', 'colombia', 'huila'],
    ken: ['kenya nyeri', 'kenya', 'nyeri'],
    cbr: ['cold brew', 'cold brews'],
    oat: ['iced oat latte', 'oat latte', 'iced latte', 'latte', 'lattes'],
    ton: ['espresso tonic', 'tonic'],
    cro: ['butter croissant', 'croissant', 'croissants'],
    car: ['cardamom bun', 'cardamom buns'],
    alm: ['almond tart', 'almond tarts'],
    pdc: ['pain au chocolat'],
    ban: ['banana bread'],
    hb: ['house blend'],
    bg: ['ethiopia guji whole bean', 'ethiopia guji', 'ethiopia', 'guji'],
    bh: ['colombia huila whole bean', 'colombia huila', 'colombia', 'huila'],
    rob: ['dak lak fine robusta', 'fine robusta', 'dak lak', 'robusta']
};

function findMatchedMenuItems(text) {
    const wantsBeans = hasWord(text, ['250g', '500g', '1kg', 'bag', 'bags', 'bean', 'beans', 'whole', 'hạt', 'robusta', 'túi', 'gói']);
    const candidates = [];

    for (const m of MENU) {
        const aliases = ITEM_ALIASES[m.id] || [m.name.toLowerCase()];
        for (const alias of aliases) {
            const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const rx = new RegExp(`(?:^|[^\\p{L}\\p{N}])(${escaped})(?=$|[^\\p{L}\\p{N}])`, 'giu');
            for (const match of text.matchAll(rx)) {
                const fullIdx = match.index;
                const offset = match[0].toLowerCase().indexOf(match[1].toLowerCase());
                const start = fullIdx + offset;
                const end = start + match[1].length;
                let score = (end - start) * 10;
                if (wantsBeans && m.category === 'Beans') score += 50;
                else if (!wantsBeans && m.category !== 'Beans') score += 5;
                candidates.push({ item: m, alias: match[1].toLowerCase(), start, end, score });
            }
        }
    }

    // Greedily pick longest non-overlapping spans so "espresso tonic" never double-matches "espresso"
    candidates.sort((a, b) => (b.end - b.start) - (a.end - a.start) || b.score - a.score || a.start - b.start);
    const chosen = [];
    for (const c of candidates) {
        if (chosen.some(u => !(c.end <= u.start || c.start >= u.end))) continue;
        chosen.push(c);
    }
    chosen.sort((a, b) => a.start - b.start);
    return chosen;
}

function findBestMenuItem(text) {
    return findMatchedMenuItems(text)[0]?.item || null;
}

const MAX_CHAT_QTY = 20;
const EN_TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
const EN_ONES = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9 };
const EN_SMALL = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
    ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
    sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, dozen: 12
};
const VI_TENS = { hai: 20, ba: 30, 'bốn': 40, 'năm': 50, 'sáu': 60, 'bảy': 70, 'tám': 80, 'chín': 90 };
const VI_ONES = { 'mốt': 1, 'một': 1, hai: 2, ba: 3, 'tư': 4, 'bốn': 4, 'lăm': 5, 'năm': 5, 'sáu': 6, 'bảy': 7, 'tám': 8, 'chín': 9 };

function extractWordNumber(segment) {
    let m = segment.match(/(?:^|[^\p{L}\p{N}])(?:(one|two|three|four|five|six|seven|eight|nine|a|an)\s+)?(hundred|thousand)(?=$|[^\p{L}\p{N}])/iu);
    if (m) {
        const mult = EN_ONES[(m[1] || '').toLowerCase()] || 1;
        return mult * (m[2].toLowerCase() === 'thousand' ? 1000 : 100);
    }

    m = segment.match(/(?:^|[^\p{L}\p{N}])(?:(một|hai|ba|bốn|năm|sáu|bảy|tám|chín)\s+)?(trăm|nghìn|ngàn)(?=$|[^\p{L}\p{N}])/iu);
    if (m) {
        const mult = VI_ONES[(m[1] || '').toLowerCase()] || 1;
        return mult * (m[2].toLowerCase() === 'trăm' ? 100 : 1000);
    }

    m = segment.match(/(?:^|[^\p{L}\p{N}])(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[\s-]+(one|two|three|four|five|six|seven|eight|nine))?(?=$|[^\p{L}\p{N}])/iu);
    if (m) {
        return EN_TENS[m[1].toLowerCase()] + (m[2] ? EN_ONES[m[2].toLowerCase()] : 0);
    }

    m = segment.match(/(?:^|[^\p{L}\p{N}])(hai|ba|bốn|năm|sáu|bảy|tám|chín)\s+mươi(?:\s+(mốt|một|hai|ba|tư|bốn|lăm|năm|sáu|bảy|tám|chín))?(?=$|[^\p{L}\p{N}])/iu);
    if (m) {
        return VI_TENS[m[1].toLowerCase()] + (m[2] ? VI_ONES[m[2].toLowerCase()] : 0);
    }

    m = segment.match(/(?:^|[^\p{L}\p{N}])mười(?:\s+(một|hai|ba|tư|bốn|lăm|năm|sáu|bảy|tám|chín))?(?=$|[^\p{L}\p{N}])/iu);
    if (m) {
        return 10 + (m[1] ? VI_ONES[m[1].toLowerCase()] : 0);
    }

    m = segment.match(/(?:^|[^\p{L}\p{N}])(zero|nineteen|eighteen|seventeen|sixteen|fifteen|fourteen|thirteen|twelve|eleven|ten|nine|eight|seven|six|five|four|three|two|one|dozen)(?=$|[^\p{L}\p{N}])/iu);
    if (m) {
        return EN_SMALL[m[1].toLowerCase()];
    }

    // Intentionally excludes "không" so Vietnamese "không đường" is never parsed as 0
    m = segment.match(/(?:^|[^\p{L}\p{N}])(chục|tá|một|hai|ba|bốn|năm|sáu|bảy|tám|chín)(?=$|[^\p{L}\p{N}])/iu);
    if (m) {
        const w = m[1].toLowerCase();
        if (w === 'chục') return 10;
        if (w === 'tá') return 12;
        return VI_ONES[w];
    }

    return null;
}

function parseOrderDetails(q, matchInfo) {
    const item = matchInfo.item;
    const options = getProductOptions(item);
    let chosen = options[0];
    let cleaned = q;

    // 1. Strip non-quantity numeric contexts (table 5, room 3, $5, 5pm, 10:30, #5)
    cleaned = cleaned
        .replace(/(?:^|[^\p{L}\p{N}])(?:table|bàn|room|phòng|seat|ghế|floor|tầng|door|cửa|counter|quầy|order|đơn|no\.?|number|số)\s*#?\s*\d+(?=$|[^\p{L}\p{N}])/giu, ' ')
        .replace(/#\s*\d+/g, ' ')
        .replace(/\$\s*\d+(?:\.\d+)?|\d+(?:\.\d+)?\s*(?:usd|dollars?|cents?|vnd|đ)(?=$|[^\p{L}\p{N}])/giu, ' ')
        .replace(/(?:^|[^\p{L}\p{N}])\d{1,2}:\d{2}(?=$|[^\p{L}\p{N}])/g, ' ')
        .replace(/(?:^|[^\p{L}\p{N}])\d{1,2}\s*(?:am|pm|giờ)(?=$|[^\p{L}\p{N}])/giu, ' ');

    // 2. Match option/pack/size first AND strip that exact phrase so its digits never leak into quantity
    const optMatchers = [
        [/(?:^|[^\p{L}\p{N}])(?:box(?:es)?\s+of\s+4|hộp\s+4)(?=$|[^\p{L}\p{N}])/iu, o => o.label === 'Box of 4'],
        [/(?:^|[^\p{L}\p{N}])(?:box(?:es)?\s+of\s+2|hộp\s+2)(?=$|[^\p{L}\p{N}])/iu, o => o.label === 'Box of 2'],
        [/(?:^|[^\p{L}\p{N}])(?:triple(?:\s+shot)?|3\s*shots?)(?=$|[^\p{L}\p{N}])/iu, o => o.label === 'Triple Shot'],
        [/(?:^|[^\p{L}\p{N}])(?:double(?:\s+shot)?|2\s*shots?)(?=$|[^\p{L}\p{N}])/iu, o => o.label === 'Double Shot'],
        [/(?:^|[^\p{L}\p{N}])(?:single(?:\s+shot)?|1\s*shot)(?=$|[^\p{L}\p{N}])/iu, o => o.label === 'Single Shot'],
        [/(?:^|[^\p{L}\p{N}])(?:1\s*kg|1000\s*g)(?=$|[^\p{L}\p{N}])/iu, o => o.label === '1kg'],
        [/(?:^|[^\p{L}\p{N}])(?:500\s*g)(?=$|[^\p{L}\p{N}])/iu, o => o.label === '500g'],
        [/(?:^|[^\p{L}\p{N}])(?:250\s*g)(?=$|[^\p{L}\p{N}])/iu, o => o.label === '250g'],
        [/(?:^|[^\p{L}\p{N}])(?:large(?:\s*\(16\s*oz\))?|16\s*oz|size\s*l|lớn)(?=$|[^\p{L}\p{N}])/iu, o => o.label.includes('Large')],
        [/(?:^|[^\p{L}\p{N}])(?:regular(?:\s*\(12\s*oz\))?|12\s*oz|size\s*m|vừa)(?=$|[^\p{L}\p{N}])/iu, o => o.label.includes('Regular')]
    ];

    for (const [rx, pred] of optMatchers) {
        const matchOpt = options.find(pred);
        if (matchOpt && rx.test(cleaned)) {
            chosen = matchOpt;
            cleaned = cleaned.replace(rx, ' ');
            break;
        }
    }

    // 3. Strip any leftover measurement tokens (70%, 300ml, 250g, etc.)
    cleaned = cleaned.replace(/(?:^|[^\p{L}\p{N}])\d+(?:\.\d+)?\s*(?:g|kg|oz|ml|%|shots?)(?=$|[^\p{L}\p{N}])/giu, ' ');

    // 4. Split around the item alias so unrelated trailing numbers ("for friend 5") aren't treated as quantity
    const escapedAlias = matchInfo.alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const aliasMatch = cleaned.match(new RegExp(`(?:^|[^\\p{L}\\p{N}])(${escapedAlias})(?=$|[^\\p{L}\\p{N}])`, 'iu'));
    let beforeItem = cleaned;
    let afterItem = '';
    if (aliasMatch) {
        const offset = aliasMatch[0].toLowerCase().indexOf(aliasMatch[1].toLowerCase());
        const itemPos = aliasMatch.index + offset;
        beforeItem = cleaned.slice(0, itemPos);
        afterItem = cleaned.slice(itemPos + aliasMatch[1].length);
    }

    // 5. Parse full standalone number BEFORE the item, or explicitly marked AFTER the item (x2, 2 cups, 2 ly)
    let rawNum = null;
    const beforeNum = beforeItem.match(/(?:^|[^\p{L}\p{N}])(-?\d+(?:\.\d+)?)(?=$|[^\p{L}\p{N}])/iu);
    if (beforeNum) {
        rawNum = Number(beforeNum[1]);
    } else {
        const afterNum = afterItem.match(/(?:^|[^\p{L}\p{N}])(?:[x×]\s*(-?\d+(?:\.\d+)?)|(-?\d+(?:\.\d+)?)\s*(?:cups?|bags?|boxes?|packs?|pieces?|ly|cốc|túi|gói|hộp|cái|chiếc))(?=$|[^\p{L}\p{N}])/iu);
        if (afterNum) rawNum = Number(afterNum[1] || afterNum[2]);
    }

    if (rawNum !== null) {
        if (!Number.isInteger(rawNum) || rawNum <= 0) {
            return { error: `Please enter a whole quantity between 1 and ${MAX_CHAT_QTY}.` };
        }
        if (rawNum > MAX_CHAT_QTY) {
            return { error: `You asked for ${rawNum}, but our chat limit is ${MAX_CHAT_QTY} at a time.`, tooMany: true, option: chosen };
        }
        return { option: chosen, qty: rawNum };
    }

    // 6. Parse simple & compound word numbers (e.g., "two", "twenty one", "hai mươi mốt")
    let wordNum = extractWordNumber(beforeItem);
    if (wordNum === null) {
        const afterWordUnit = afterItem.match(/(?:^|[^\p{L}\p{N}])(.{1,30}?)\s*(?:cups?|bags?|boxes?|packs?|ly|cốc|túi|gói|hộp)(?=$|[^\p{L}\p{N}])/iu);
        if (afterWordUnit) wordNum = extractWordNumber(afterWordUnit[1]);
    }

    if (wordNum !== null) {
        if (wordNum <= 0) {
            return { error: `Please enter a whole quantity between 1 and ${MAX_CHAT_QTY}.` };
        }
        if (wordNum > MAX_CHAT_QTY) {
            return { error: `You asked for ${wordNum}, but our chat limit is ${MAX_CHAT_QTY} at a time.`, tooMany: true, option: chosen };
        }
        return { option: chosen, qty: wordNum };
    }

    return { option: chosen, qty: 1 };
}

function isOrderIntent(q) {
    const isNegated = /(?:^|[^\p{L}\p{N}])(?:don't|dont|do not|didn't|won't|wouldn't|can't|cannot|never|not|stop|cancel|không|ko|đừng|chưa|khỏi)(?:\s+(?:really|ever|actually|just|please|want|wanna|need|like|going|gonna|to|có|mà|muốn|cần|nên|định)){0,4}\s+(?:add|order|buy|get|give|want|like|put|thêm|mua|đặt|lấy)(?=$|[^\p{L}\p{N}])/iu.test(q);
    if (isNegated) return false;

    const explicitCmd = hasWord(q, ['add', 'order', 'buy', 'get me', 'give me', 'thêm', 'mua', 'đặt', 'lấy cho']);
    const infoDesire = /(?:^|[^\p{L}\p{N}])(?:i want|i'd like|id like|tôi muốn|mình muốn|em muốn)\s+(?:to\s+)?(?:know|ask|see|check|learn|compare|hear|find|biết|hỏi|xem|tìm)(?=$|[^\p{L}\p{N}])/iu.test(q);
    const softDesire = !infoDesire && hasWord(q, ['i want', "i'd like", 'id like', 'tôi muốn', 'cho tôi']);

    if (!explicitCmd && !softDesire) return false;

    const politeAdd = /(?:^|[^\p{L}\p{N}])(?:can you|could you|please|pls|giúp|hộ)\s+(?:add|order|get me|give me|thêm|đặt)(?=$|[^\p{L}\p{N}])/iu.test(q);
    if (!politeAdd) {
        if (hasWord(q, ['should i', 'how do i', 'how to', 'what if', 'do you have', 'do you sell', 'how much', 'what is the price', 'know the price', 'có bán', 'có nên', 'làm sao', 'bao nhiêu', 'mấy tiền'])) {
            return false;
        }
        if (q.includes('?') && !explicitCmd) return false;
    }

    return true;
}
function buildLiveContext() {
    const { entries } = getCartTotals();
    const bagText = entries.length
        ? entries.map(([, e]) => `${e.qty}x ${find(e.id).name} (${e.variant})`).join(', ')
        : 'Empty';

    return {
        vnTime: $('#vnTime')?.textContent?.trim() || 'Unknown',
        status: $('#shopStatus')?.textContent?.trim() || 'Unknown',
        temp: $('#hnTemp')?.textContent?.trim() || 'Unknown',
        weather: $('#hnDesc')?.textContent?.trim() || 'Unknown',
        user: currentUser ? currentUser.username : 'Guest',
        bag: bagText
    };
}

async function fetchWithBackoff(url, options, maxRetries = 2) {
    let delay = 800;
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        const res = await fetch(url, options);
        if (res.ok || (res.status !== 429 && res.status < 500) || attempt === maxRetries) {
            return res;
        }
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2;
    }
}

async function askGemini(userText) {
    chatHistory.push({ role: 'user', parts: [{ text: userText.slice(0, 500) }] });
    if (chatHistory.length > 12) chatHistory = chatHistory.slice(-12);

    // System prompt is enforced server-side in worker.js so visitors cannot override it
    const payload = {
        contents: chatHistory,
        context: buildLiveContext()
    };

    const res = await fetchWithBackoff(PROXY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    const data = res ? await res.json().catch(() => ({})) : {};
    if (!res || !res.ok || !data.reply) {
        chatHistory.pop();
        throw new Error(data.error || `HTTP ${res ? res.status : 'network'}`);
    }

    if (data.model && chatStatusText) {
        chatStatusText.textContent = `AI Online · ${data.model}`;
    }

    chatHistory.push({ role: 'model', parts: [{ text: data.reply }] });
    return data.reply;
}

function replyOffline(raw) {
    const q = raw.toLowerCase().trim();
    const matchedItem = findBestMenuItem(q);

    if (hasWord(q, ['promo', 'coupon', 'code', 'discount', 'voucher', 'mã giảm giá', 'giảm giá'])) {
        return {
            text: 'Active promo codes at checkout:\n• EMBER10 — 10% off your first order\n• COFFEE5 — $5 off orders $15+\n• FREESHIP — Free local delivery'
        };
    }

    if (matchedItem && !hasWord(q, ['recommend', 'suggest', 'weather', 'gợi ý', 'thời tiết'])) {
        const tagNote = matchedItem.tag ? ` [${matchedItem.tag}]` : '';
        return {
            text: `${matchedItem.name}${tagNote} — ${money(matchedItem.price)}\n${matchedItem.beanType} · ${matchedItem.roast} roast (${matchedItem.origin})\n${matchedItem.desc}`,
            actions: [makeAddAction(matchedItem), makeDetailAction(matchedItem)]
        };
    }

    if (hasWord(q, ['weather', 'forecast', 'temp', 'temperature', 'hanoi', 'rain', 'rainy', 'sunny', 'hot', 'cold', 'recommend', 'suggest', 'thời tiết', 'mưa', 'nóng', 'lạnh', 'gợi ý'])) {
        const tempText = $('#hnTemp')?.textContent?.trim() || '--°C';
        const descText = $('#hnDesc')?.textContent?.trim() || '';
        const tipText = $('#weatherTip')?.textContent?.trim() || '';
        const tempNum = parseInt(tempText, 10);

        if (Number.isNaN(tempNum)) {
            return {
                text: `Live Hanoi weather is still loading, so I'd go with our bestselling Flat White or Ethiopia Guji pour over.`,
                actions: [makeAddAction(find('fw')), makeAddAction(find('eth'))]
            };
        }

        let pickId = 'eth';
        if (/rain|drizzle|shower|storm/i.test(descText)) pickId = 'fw';
        else if (tempNum >= 28) pickId = 'cbr';
        else if (tempNum <= 18) pickId = 'moc';
        else if (/evening/i.test(tipText)) pickId = 'hb';

        const pick = find(pickId);
        return {
            text: `Right now in Hanoi: ${tempText} (${descText}).\nI'd grab the ${pick.name} (${money(pick.price)}) — ${pick.desc}`,
            actions: [makeAddAction(pick), makeDetailAction(pick)]
        };
    }

    if (hasWord(q, ['cart', 'bag', 'my order', 'checkout', 'total', 'giỏ', 'giỏ hàng'])) {
        const { entries, count, total } = getCartTotals();
        if (!entries.length) {
            return {
                text: 'Your bag is empty right now. Ask for bestsellers or type "add flat white".',
                actions: [makeCategoryAction('All')]
            };
        }
        const summary = entries.map(([, e]) => `${e.qty}× ${find(e.id).name} (${e.variant})`).join(', ');
        return {
            text: `You have ${count} item${count > 1 ? 's' : ''} in your bag (${money(total)}): ${summary}.`
        };
    }

    if (hasWord(q, ['hour', 'hours', 'open', 'close', 'time', 'schedule', 'giờ', 'mở cửa', 'đóng cửa'])) {
        const status = $('#shopStatus')?.textContent?.trim() || 'Checking hours';
        const time = $('#vnTime')?.textContent?.trim() || '';
        return {
            text: `Status: ${status}${time ? ` (${time})` : ''}.\nMon–Fri: 7:00am – 6:00pm\nSaturday: 8:00am – 6:00pm\nSunday: 8:00am – 4:00pm`
        };
    }

    if (hasWord(q, ['bestseller', 'bestsellers', 'popular', 'best', 'menu', 'price', 'list', 'giá', 'thực đơn'])) {
        const picks = MENU.filter(m => m.tag);
        return {
            text: 'Featured picks:\n' + picks.map(m => `• ${m.name} (${m.tag}) — ${money(m.price)}`).join('\n'),
            actions: [makeCategoryAction('All')]
        };
    }

    return {
        text: 'I can help with Ember & Bean coffee, Arabica/Robusta beans, promo codes, store hours, and Hanoi weather picks! Try asking for bestsellers or type "add 2 flat white".'
    };
}

async function sendChat(raw) {
    const text = raw.trim();
    if (!text || chatBusy) return;

    addChatMessage('user', text);
    chatInput.value = '';

    const q = text.toLowerCase();
    if (isOrderIntent(q)) {
        const matches = findMatchedMenuItems(q);

        if (matches.length > 1) {
            const names = matches.map(m => m.item.name);
            const uniqueItems = [...new Map(matches.map(m => [m.item.id, m.item])).values()];
            addChatMessage(
                'bot',
                `Please add one item at a time so I get each size and quantity right (for example: "add 2 ${names[0]}", then "add 1 ${names[1]}").`,
                uniqueItems.slice(0, 3).map(makeAddAction)
            );
            return;
        }

        if (matches.length === 1) {
            const matchedItem = matches[0].item;
            const parsed = parseOrderDetails(q, matches[0]);
            if (parsed.error) {
                const actions = parsed.tooMany ? [{
                    label: `+ Add ${MAX_CHAT_QTY}× ${matchedItem.name}`,
                    onClick: btn => {
                        addToCart(matchedItem.id, parsed.option, MAX_CHAT_QTY);
                        btn.textContent = 'Added ✓';
                        btn.disabled = true;
                    }
                }] : [];
                addChatMessage('bot', parsed.error, actions);
                return;
            }

            const { option, qty } = parsed;
            addToCart(matchedItem.id, option, qty);
            addChatMessage('bot', `Added ${qty}× ${matchedItem.name} (${option.label} — ${money(option.price * qty)}) to your bag.`, [
                makeDetailAction(matchedItem),
                makeCategoryAction(matchedItem.category)
            ]);
            return;
        }
    }

    chatBusy = true;
    chatSendBtn.disabled = true;
    const typingBubble = addTypingIndicator();

    try {
        const replyText = await askGemini(text);
        typingBubble.remove();

        const mentioned = findBestMenuItem(replyText.toLowerCase());
        const actions = mentioned
            ? [makeAddAction(mentioned), makeDetailAction(mentioned)]
            : [];
        addChatMessage('bot', replyText, actions);
    } catch (err) {
        typingBubble.remove();
        const fallback = replyOffline(text);
        addChatMessage('bot', fallback.text, fallback.actions || []);
    } finally {
        chatBusy = false;
        chatSendBtn.disabled = false;
        chatInput.focus();
    }
}

function addWelcomeMessage() {
    const greeting = currentUser ? `Hey ${currentUser.username}` : 'Hey there';
    addChatMessage('bot', `${greeting}! I'm Ember Barista. Ask me about our beans (Arabica & Robusta), promo codes, brewing tips, or Hanoi weather picks—or say "add 2 flat white".`);
}

function toggleChat(forceOpen) {
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !chatPanel.classList.contains('open');
    chatPanel.classList.toggle('open', shouldOpen);
    chatFab.setAttribute('aria-expanded', String(shouldOpen));

    if (shouldOpen) {
        if (!chatStarted) {
            chatStarted = true;
            addWelcomeMessage();
        }
        chatInput.focus();
    }
}

chatFab.addEventListener('click', () => toggleChat());
$('#chatClose').addEventListener('click', () => toggleChat(false));

$('#chatResetBtn').addEventListener('click', () => {
    chatHistory = [];
    chatMessages.innerHTML = '';
    addWelcomeMessage();
    chatInput.focus();
});

$('#chatChips').addEventListener('click', e => {
    const btn = e.target.closest('[data-ask]');
    if (btn) sendChat(btn.dataset.ask);
});

$('#chatForm').addEventListener('submit', e => {
    e.preventDefault();
    sendChat(chatInput.value);
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && chatPanel.classList.contains('open')) {
        toggleChat(false);
    }
});

// --- Boot ---
initTheme();
renderFilters();
renderMenu();
renderBlogFilters();
renderBlogGrid();
renderAuthUI();
renderCart();
initVietnamTime();
initHanoiWeather();
setInterval(initHanoiWeather, 10 * 60 * 1000);