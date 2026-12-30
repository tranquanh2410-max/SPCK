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