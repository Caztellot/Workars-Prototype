(() => {
  // Fondo ambiental de Workars (demostración).
  const lang = ["es", "pt"].includes(window.workarsLanguage) ? window.workarsLanguage : "en";
  const T = {
    en: {
      title: "Ambient background",
      toggle: "Ambient background",
      intro: "Demo: the background color reflects an estimate of weather and air quality. Nothing is saved.",
      condition: "Weather",
      air: "Air quality",
      moment: "Moment",
      conditions: { clear: "Clear", clouds: "Cloudy", rain: "Rain", night: "Night" },
      airs: { good: "Good", moderate: "Moderate", poor: "Low" },
      moments: { today: "Today: informed decision", tomorrow: "Tomorrow: result" },
      airNote: {
        good: "Air quality: good.",
        moderate: "Air quality: moderate.",
        poor: "Air quality: low. Calm tones are used; lighter outdoor plans may be more comfortable."
      },
      locate: "Use my approximate location",
      locating: "Estimating…",
      consent: "Only if you press the button, your browser asks permission and your approximate area (rounded to ~10 km) is sent to Open-Meteo, a public weather service. It is not stored.",
      failed: "Could not estimate from your location. Using the neutral Workars background; you can choose manually.",
      source: "Estimated from your approximate location.",
      manual: "Chosen manually."
    },
    es: {
      title: "Fondo ambiental",
      toggle: "Fondo ambiental",
      intro: "Demostración: el color de fondo refleja una estimación del clima y la calidad del aire. No se guarda nada.",
      condition: "Clima",
      air: "Calidad del aire",
      moment: "Momento",
      conditions: { clear: "Despejado", clouds: "Nublado", rain: "Lluvia", night: "Noche" },
      airs: { good: "Buena", moderate: "Moderada", poor: "Baja" },
      moments: { today: "Hoy: decisión informada", tomorrow: "Mañana: resultado" },
      airNote: {
        good: "Calidad del aire: buena.",
        moderate: "Calidad del aire: moderada.",
        poor: "Calidad del aire: baja. Usamos tonos tranquilos; planes al aire libre más ligeros pueden ser más cómodos."
      },
      locate: "Usar mi ubicación aproximada",
      locating: "Estimando…",
      consent: "Solo si pulsas el botón, tu navegador pide permiso y tu zona aproximada (redondeada a ~10 km) se envía a Open-Meteo, un servicio público de clima. No se guarda.",
      failed: "No se pudo estimar desde tu ubicación. Se usa el fondo neutro de Workars; puedes elegir manualmente.",
      source: "Estimado desde tu ubicación aproximada.",
      manual: "Elegido manualmente."
    },
    pt: {
      title: "Fundo ambiental",
      toggle: "Fundo ambiental",
      intro: "Demonstração: a cor de fundo reflete uma estimativa do clima e da qualidade do ar. Nada é salvo.",
      condition: "Clima",
      air: "Qualidade do ar",
      moment: "Momento",
      conditions: { clear: "Limpo", clouds: "Nublado", rain: "Chuva", night: "Noite" },
      airs: { good: "Boa", moderate: "Moderada", poor: "Baixa" },
      moments: { today: "Hoje: decisão informada", tomorrow: "Amanhã: resultado" },
      airNote: {
        good: "Qualidade do ar: boa.",
        moderate: "Qualidade do ar: moderada.",
        poor: "Qualidade do ar: baixa. Usamos tons calmos; planos ao ar livre mais leves podem ser mais confortáveis."
      },
      locate: "Usar minha localização aproximada",
      locating: "Estimando…",
      consent: "Somente se você pressionar o botão, seu navegador pede permissão e sua área aproximada (arredondada a ~10 km) é enviada ao Open-Meteo, um serviço público de clima. Nada é salvo.",
      failed: "Não foi possível estimar pela sua localização. Usando o fundo neutro da Workars; você pode escolher manualmente.",
      source: "Estimado pela sua localização aproximada.",
      manual: "Escolhido manualmente."
    }
  }[lang];

  const root = document.documentElement;
  const state = { condition: "neutral", air: "good", moment: "today", origin: "" };
  try {
    const saved = JSON.parse(window.sessionStorage.getItem("workars-ambient") || "null");
    if (saved && T.conditions[saved.condition] && T.airs[saved.air]) {
      Object.assign(state, { condition: saved.condition, air: saved.air, moment: saved.moment === "tomorrow" ? "tomorrow" : "today", origin: T.manual });
    }
  } catch {
    // La selección manual es opcional.
  }

  const noteEl = () => document.getElementById("ambient-note");

  function apply() {
    root.dataset.ambient = state.air === "poor" ? "poor" : state.condition;
    root.dataset.ambientMoment = state.moment;
    const note = noteEl();
    if (note) {
      const airText = state.condition === "neutral" && !state.origin ? "" : T.airNote[state.air];
      note.textContent = [airText, state.origin].filter(Boolean).join(" ");
    }
  }

  function persist() {
    try {
      window.sessionStorage.setItem("workars-ambient", JSON.stringify({ condition: state.condition, air: state.air, moment: state.moment }));
    } catch {
      // Sin almacenamiento: el fondo funciona igualmente.
    }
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

  async function estimateFromLocation(button) {
    const status = document.getElementById("ambient-status");
    button.disabled = true;
    status.textContent = T.locating;
    try {
      const position = await new Promise((resolve, reject) =>
        navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: false, maximumAge: 600000, timeout: 10000 })
      );
      const lat = position.coords.latitude.toFixed(1);
      const lon = position.coords.longitude.toFixed(1);
      const [weather, air] = await Promise.all([
        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=weather_code,is_day`).then((r) => r.json()),
        fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=european_aqi`).then((r) => r.json())
      ]);
      if (!weather.current) throw new Error("no weather");
      state.condition = codeToCondition(weather.current.weather_code, weather.current.is_day === 1);
      state.air = aqiToAir(air.current && air.current.european_aqi);
      state.origin = T.source;
      status.textContent = "";
      syncControls();
      apply();
    } catch {
      state.condition = "neutral";
      state.air = "good";
      state.origin = "";
      status.textContent = T.failed;
      syncControls();
      apply();
    } finally {
      button.disabled = false;
    }
  }

  function field(id, label, options, key) {
    const wrap = document.createElement("div");
    wrap.className = "ambient-field";
    const l = document.createElement("label");
    l.htmlFor = id;
    l.textContent = label;
    const select = document.createElement("select");
    select.id = id;
    for (const [value, text] of options) {
      const o = document.createElement("option");
      o.value = value;
      o.textContent = text;
      select.append(o);
    }
    select.addEventListener("change", () => {
      state[key] = select.value;
      state.origin = T.manual;
      persist();
      apply();
    });
    wrap.append(l, select);
    return wrap;
  }

  function syncControls() {
    const set = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.value = value;
    };
    set("ambient-condition", state.condition === "neutral" ? "clear" : state.condition);
    set("ambient-air", state.air);
    set("ambient-moment", state.moment);
  }

  function build() {
    const panel = document.createElement("details");
    panel.className = "ambient-panel";
    const summary = document.createElement("summary");
    summary.textContent = T.toggle;
    const body = document.createElement("div");
    body.className = "ambient-body";
    const intro = document.createElement("p");
    intro.textContent = T.intro;
    body.append(
      intro,
      field("ambient-condition", T.condition, Object.entries(T.conditions), "condition"),
      field("ambient-air", T.air, Object.entries(T.airs), "air"),
      field("ambient-moment", T.moment, Object.entries(T.moments), "moment")
    );
    if ("geolocation" in navigator) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "secondary-button ambient-locate";
      button.textContent = T.locate;
      button.addEventListener("click", () => estimateFromLocation(button));
      const consent = document.createElement("p");
      consent.className = "ambient-fineprint";
      consent.textContent = T.consent;
      body.append(button, consent);
    }
    const status = document.createElement("p");
    status.id = "ambient-status";
    status.setAttribute("role", "status");
    const note = document.createElement("p");
    note.id = "ambient-note";
    note.setAttribute("role", "status");
    body.append(status, note);
    panel.append(summary, body);
    document.body.append(panel);
    syncControls();
    apply();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
