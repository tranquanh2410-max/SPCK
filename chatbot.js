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