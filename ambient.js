(() => {
  // Fondo ambiental de Workars (demostración). Ver privacy.html.
  const lang = ["es", "pt"].includes(window.workarsLanguage) ? window.workarsLanguage : "en";
  const T = {
    en: {
      title: "Your Workars background",
      text: "Workars adapts its background color to an estimate of the weather and air quality where you are. We will ask your browser for your location. If you decline or it fails, we roughly estimate it from your browser's time zone (no external service is used to locate you), and Open-Meteo provides the weather and air data. Coordinates are rounded to about 10 km and are never stored.",
      detail: "“Accept all” also saves, on this device, your choice and the last estimated weather (not your location). “Only necessary” keeps just what the site needs: your language and this choice for the current session.",
      all: "Accept all",
      necessary: "Only necessary",
      prefs: "Cookie and location preferences",
      browser: "Background estimated from your browser location.",
      timezone: "Background estimated from your time zone (approximate).",
      neutral: "Background: neutral Workars color (no estimate available).",
      air: { good: "Air quality: good.", moderate: "Air quality: moderate.", poor: "Air quality: low. We use calm tones; lighter outdoor plans may be more comfortable." },
      weather: { clear: "Weather: clear.", clouds: "Weather: cloudy.", rain: "Weather: rain.", night: "It is night." }
    },
    es: {
      title: "Tu fondo de Workars",
      text: "Workars adapta el color de su fondo a una estimación del clima y la calidad del aire donde estás. Pediremos tu ubicación al navegador. Si la rechazas o falla, la estimaremos de forma aproximada con la zona horaria de tu navegador (no se usa ningún servicio externo para ubicarte), y Open-Meteo aporta los datos de clima y aire. Las coordenadas se redondean a unos 10 km y nunca se guardan.",
      detail: "“Aceptar todas” también guarda, en este dispositivo, tu elección y el último clima estimado (no tu ubicación). “Solo necesarias” conserva solo lo que el sitio necesita: tu idioma y esta elección durante la sesión actual.",
      all: "Aceptar todas",
      necessary: "Solo necesarias",
      prefs: "Preferencias de cookies y ubicación",
      browser: "Fondo estimado con la ubicación de tu navegador.",
      timezone: "Fondo estimado con tu zona horaria (aproximado).",
      neutral: "Fondo: color neutro de Workars (sin estimación disponible).",
      air: { good: "Calidad del aire: buena.", moderate: "Calidad del aire: moderada.", poor: "Calidad del aire: baja. Usamos tonos tranquilos; planes al aire libre más ligeros pueden ser más cómodos." },
      weather: { clear: "Clima: despejado.", clouds: "Clima: nublado.", rain: "Clima: lluvia.", night: "Es de noche." }
    },
    pt: {
      title: "Seu fundo da Workars",
      text: "A Workars adapta a cor do fundo a uma estimativa do clima e da qualidade do ar onde você está. Vamos pedir sua localização ao navegador. Se você recusar ou falhar, estimaremos de forma aproximada pelo fuso horário do seu navegador (nenhum serviço externo é usado para localizá-lo), e o Open-Meteo fornece os dados de clima e ar. As coordenadas são arredondadas para cerca de 10 km e nunca são armazenadas.",
      detail: "“Aceitar todos” também salva, neste dispositivo, sua escolha e o último clima estimado (não sua localização). “Somente necessários” mantém apenas o que o site precisa: seu idioma e esta escolha durante a sessão atual.",
      all: "Aceitar todos",
      necessary: "Somente necessários",
      prefs: "Preferências de cookies e localização",
      browser: "Fundo estimado pela localização do navegador.",
      timezone: "Fundo estimado pelo seu fuso horário (aproximado).",
      neutral: "Fundo: cor neutra da Workars (sem estimativa disponível).",
      air: { good: "Qualidade do ar: boa.", moderate: "Qualidade do ar: moderada.", poor: "Qualidade do ar: baixa. Usamos tons calmos; planos ao ar livre mais leves podem ser mais confortáveis." },
      weather: { clear: "Clima: limpo.", clouds: "Clima: nublado.", rain: "Clima: chuva.", night: "É noite." }
    }
  }[lang];

  const root = document.documentElement;
  // Ciudad representativa por zona horaria IANA [lat, lon]; aproximado, sin llamadas externas.
  const ZONES = {
    "America/Mexico_City": [19.4, -99.1], "America/Monterrey": [25.7, -100.3], "America/Tijuana": [32.5, -117.0], "America/Cancun": [21.2, -86.8],
    "America/Bogota": [4.7, -74.1], "America/Lima": [-12.0, -77.0], "America/Santiago": [-33.4, -70.7], "America/Argentina/Buenos_Aires": [-34.6, -58.4],
    "America/Sao_Paulo": [-23.5, -46.6], "America/Caracas": [10.5, -66.9], "America/Montevideo": [-34.9, -56.2], "America/Guayaquil": [-2.2, -79.9],
    "America/La_Paz": [-16.5, -68.1], "America/Asuncion": [-25.3, -57.6], "America/Panama": [9.0, -79.5], "America/Costa_Rica": [9.9, -84.1],
    "America/Guatemala": [14.6, -90.5], "America/El_Salvador": [13.7, -89.2], "America/Tegucigalpa": [14.1, -87.2], "America/Managua": [12.1, -86.3],
    "America/Havana": [23.1, -82.4], "America/Santo_Domingo": [18.5, -69.9], "America/Puerto_Rico": [18.5, -66.1], "America/Jamaica": [18.0, -76.8],
    "America/New_York": [40.7, -74.0], "America/Detroit": [42.3, -83.0], "America/Toronto": [43.7, -79.4], "America/Chicago": [41.9, -87.6],
    "America/Winnipeg": [49.9, -97.1], "America/Denver": [39.7, -105.0], "America/Edmonton": [53.5, -113.5], "America/Phoenix": [33.4, -112.1],
    "America/Los_Angeles": [34.1, -118.2], "America/Vancouver": [49.3, -123.1], "America/Anchorage": [61.2, -149.9], "America/Halifax": [44.6, -63.6],
    "Pacific/Honolulu": [21.3, -157.9],
    "Europe/London": [51.5, -0.1], "Europe/Dublin": [53.3, -6.3], "Europe/Lisbon": [38.7, -9.1], "Europe/Madrid": [40.4, -3.7],
    "Europe/Paris": [48.9, 2.4], "Europe/Brussels": [50.8, 4.4], "Europe/Amsterdam": [52.4, 4.9], "Europe/Berlin": [52.5, 13.4],
    "Europe/Zurich": [47.4, 8.5], "Europe/Rome": [41.9, 12.5], "Europe/Vienna": [48.2, 16.4], "Europe/Prague": [50.1, 14.4],
    "Europe/Warsaw": [52.2, 21.0], "Europe/Stockholm": [59.3, 18.1], "Europe/Oslo": [59.9, 10.8], "Europe/Copenhagen": [55.7, 12.6],
    "Europe/Helsinki": [60.2, 24.9], "Europe/Athens": [38.0, 23.7], "Europe/Istanbul": [41.0, 29.0], "Europe/Kiev": [50.5, 30.5],
    "Europe/Kyiv": [50.5, 30.5], "Europe/Moscow": [55.8, 37.6], "Europe/Bucharest": [44.4, 26.1], "Europe/Budapest": [47.5, 19.0],
    "Africa/Cairo": [30.0, 31.2], "Africa/Lagos": [6.5, 3.4], "Africa/Nairobi": [-1.3, 36.8], "Africa/Johannesburg": [-26.2, 28.0],
    "Africa/Casablanca": [33.6, -7.6], "Africa/Algiers": [36.8, 3.1], "Africa/Accra": [5.6, -0.2], "Africa/Addis_Ababa": [9.0, 38.7],
    "Asia/Dubai": [25.2, 55.3], "Asia/Riyadh": [24.7, 46.7], "Asia/Jerusalem": [31.8, 35.2], "Asia/Tehran": [35.7, 51.4],
    "Asia/Karachi": [24.9, 67.0], "Asia/Kolkata": [19.1, 72.9], "Asia/Calcutta": [19.1, 72.9], "Asia/Dhaka": [23.8, 90.4],
    "Asia/Bangkok": [13.8, 100.5], "Asia/Ho_Chi_Minh": [10.8, 106.7], "Asia/Jakarta": [-6.2, 106.8], "Asia/Singapore": [1.35, 103.8],
    "Asia/Kuala_Lumpur": [3.1, 101.7], "Asia/Manila": [14.6, 121.0], "Asia/Hong_Kong": [22.3, 114.2], "Asia/Shanghai": [31.2, 121.5],
    "Asia/Taipei": [25.0, 121.6], "Asia/Seoul": [37.6, 127.0], "Asia/Tokyo": [35.7, 139.7],
    "Australia/Sydney": [-33.9, 151.2], "Australia/Melbourne": [-37.8, 145.0], "Australia/Brisbane": [-27.5, 153.0], "Australia/Perth": [-31.9, 115.9],
    "Pacific/Auckland": [-36.8, 174.8]
  };
  const CONSENT_KEY = "workars-consent";
  const CACHE_KEY = "workars-ambient";
  const CACHE_MS = 30 * 60 * 1000;
  let consent = null;
  let result = { condition: "neutral", air: "good", source: "neutral" };

  const read = (storage, key) => {
    try { return storage.getItem(key); } catch { return null; }
  };
  const write = (storage, key, value) => {
    try { storage.setItem(key, value); } catch { /* sin almacenamiento: el fondo funciona igual */ }
  };
  const remove = (storage, key) => {
    try { storage.removeItem(key); } catch { /* nada que borrar */ }
  };

  function loadConsent() {
    const stored = read(window.localStorage, CONSENT_KEY) || read(window.sessionStorage, CONSENT_KEY);
    return stored === "all" || stored === "necessary" ? stored : null;
  }

  function saveConsent(value) {
    consent = value;
    remove(window.localStorage, CONSENT_KEY);
    remove(window.sessionStorage, CONSENT_KEY);
    if (value === "all") {
      write(window.localStorage, CONSENT_KEY, "all");
    } else {
      write(window.sessionStorage, CONSENT_KEY, "necessary");
    }
    cacheResult();
  }

  function cacheResult() {
    if (consent !== "all" || result.source === "neutral") return remove(window.localStorage, CACHE_KEY);
    write(window.localStorage, CACHE_KEY, JSON.stringify({ ...result, at: Date.now() }));
  }

  function readCache() {
    try {
      const c = JSON.parse(read(window.localStorage, CACHE_KEY) || "null");
      if (c && Date.now() - c.at < CACHE_MS && T.weather[c.condition] && T.air[c.air] && (c.source === "browser" || c.source === "timezone")) return c;
    } catch { /* caché inválida */ }
    return null;
  }

  function apply() {
    root.dataset.ambient = result.air === "poor" ? "poor" : result.condition;
    const note = document.getElementById("ambient-note");
    if (!note) return;
    const parts = result.source === "neutral"
      ? [T.neutral]
      : [T[result.source], T.weather[result.condition], T.air[result.air]];
    note.textContent = parts.join(" ");
  }

  function codeToCondition(code, isDay) {
    if (!isDay) return "night";
    if (code <= 1) return "clear";
    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(code)) return "rain";
    return "clouds";
  }

  function aqiToAir(aqi) {
    if (aqi == null) return "good";
    if (aqi <= 40) return "good";
    if (aqi <= 80) return "moderate";
    return "poor";
  }

  const round = (n) => Number(n).toFixed(1);

  async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error("http");
    return response.json();
  }

  async function estimate(lat, lon, source) {
    const [weather, air] = await Promise.all([
      fetchJson(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=weather_code,is_day`),
      fetchJson(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=european_aqi`).catch(() => null)
    ]);
    if (!weather.current) throw new Error("no weather");
    result = {
      condition: codeToCondition(weather.current.weather_code, weather.current.is_day === 1),
      air: aqiToAir(air && air.current && air.current.european_aqi),
      source
    };
  }

  function browserPosition() {
    return new Promise((resolve, reject) => {
      if (!("geolocation" in navigator)) return reject(new Error("unsupported"));
      navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: false, maximumAge: 600000, timeout: 15000 });
    });
  }

  async function run() {
    try {
      const position = await browserPosition();
      await estimate(round(position.coords.latitude), round(position.coords.longitude), "browser");
    } catch {
      try {
        const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const point = ZONES[zone];
        if (!point) throw new Error("zone");
        await estimate(round(point[0]), round(point[1]), "timezone");
      } catch {
        result = { condition: "neutral", air: "good", source: "neutral" };
      }
    }
    cacheResult();
    apply();
  }

  function showBanner() {
    if (document.getElementById("consent-banner")) return;
    const banner = document.createElement("section");
    banner.id = "consent-banner";
    banner.className = "consent-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-labelledby", "consent-title");
    const title = document.createElement("h2");
    title.id = "consent-title";
    title.textContent = T.title;
    const text = document.createElement("p");
    text.textContent = T.text;
    const detail = document.createElement("p");
    detail.className = "consent-detail";
    detail.textContent = T.detail;
    const actions = document.createElement("div");
    actions.className = "consent-actions";
    const choose = (value) => {
      saveConsent(value);
      banner.remove();
      const prefs = document.getElementById("consent-prefs");
      if (prefs) prefs.focus();
    };
    const all = document.createElement("button");
    all.type = "button";
    all.className = "primary-button";
    all.textContent = T.all;
    all.addEventListener("click", () => choose("all"));
    const necessary = document.createElement("button");
    necessary.type = "button";
    necessary.className = "secondary-button";
    necessary.textContent = T.necessary;
    necessary.addEventListener("click", () => choose("necessary"));
    actions.append(all, necessary);
    banner.append(title, text, detail, actions);
    document.body.append(banner);
  }

  function buildStrip() {
    const strip = document.createElement("div");
    strip.className = "ambient-strip container";
    const note = document.createElement("p");
    note.id = "ambient-note";
    note.setAttribute("role", "status");
    const prefs = document.createElement("button");
    prefs.type = "button";
    prefs.id = "consent-prefs";
    prefs.className = "ambient-prefs";
    prefs.textContent = T.prefs;
    prefs.addEventListener("click", showBanner);
    strip.append(note, prefs);
    const footer = document.querySelector(".site-footer");
    if (footer) footer.before(strip);
    else document.body.append(strip);
  }

  function start() {
    consent = loadConsent();
    buildStrip();
    const cached = consent === "all" ? readCache() : null;
    if (cached) {
      result = { condition: cached.condition, air: cached.air, source: cached.source };
      apply();
    } else {
      run();
      apply();
    }
    if (!consent) showBanner();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
