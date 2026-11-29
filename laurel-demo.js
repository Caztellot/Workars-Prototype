(() => {
  const profileSelect = document.getElementById("laurel-demo-type");
  const profileName = document.getElementById("profile-name");
  const profileRole = document.getElementById("profile-role");
  const statueFrame = document.querySelector(".laurel-statue-frame");
  const statue = document.getElementById("laurel-statue");
  const personStatue = document.getElementById("laurel-person-statue");
  const entityStatue = document.getElementById("laurel-entity-statue");
  const statueMark = document.getElementById("statue-mark");
  const statueCaption = document.getElementById("laurel-statue-caption");
  const pendant = document.querySelector(".laurel-pendant");
  const count = document.getElementById("laurel-count");
  const wreath = document.getElementById("laurel-profile-wreath");
  const distribution = document.getElementById("laurel-distribution");
  const announcement = document.getElementById("laurel-demo-announcement");
  const feed = document.getElementById("laurel-feed");
  const translate = (text) =>
    typeof window.workarsTranslateText === "function" ? window.workarsTranslateText(text) : text;
  const language = () => window.workarsLanguage || "en";
  const format = (template, values) => {
    let result = translate(template);
    for (const [key, value] of Object.entries(values)) {
      result = result.replaceAll(`{${key}}`, value);
    }
    return result;
  };
  const number = (value) =>
    new Intl.NumberFormat(language() === "pt" ? "pt-BR" : language()).format(value);
  const categoryCount = (kind, value) => {
    const forms = {
      es: {
        positive: ["positivo", "positivos"],
        neutral: ["neutral", "neutrales"],
        negative: ["negativo", "negativos"]
      },
      pt: {
        positive: ["positivo", "positivos"],
        neutral: ["neutro", "neutros"],
        negative: ["negativo", "negativos"]
      }
    };
    const locale = forms[language()];
    const label = locale ? locale[kind][value === 1 ? 0 : 1] : kind;
    return `${number(value)} ${label}`;
  };
  const laurelCategoryCount = (kind, value) => {
    if (language() === "en") return categoryCount(kind, value);
    const laurel = language() === "pt"
      ? value === 1 ? "Laurel fictício" : "Laureles fictícios"
      : value === 1 ? "Laurel ficticio" : "Laureles ficticios";
    const adjective = {
      es: {
        positive: value === 1 ? "positivo" : "positivos",
        neutral: value === 1 ? "neutral" : "neutrales",
        negative: value === 1 ? "negativo" : "negativos"
      },
      pt: {
        positive: value === 1 ? "positivo" : "positivos",
        neutral: value === 1 ? "neutro" : "neutros",
        negative: value === 1 ? "negativo" : "negativos"
      }
    }[language()][kind];
    return `${number(value)} ${laurel} ${adjective}`;
  };

  if (
    !profileSelect || !profileName || !profileRole || !statueFrame || !statue ||
    !personStatue || !entityStatue || !statueMark || !statueCaption || !pendant || !count ||
    !wreath || !distribution || !announcement || !feed
  ) {
    throw new Error("Laurel demo is missing a required profile element.");
  }

  const reviewTemplates = {
    positive: {
      label: "Positive Laurel",
      symbol: "+",
      role: "Fictional client",
      text: "The handoff made the next steps easier to understand."
    },
    neutral: {
      label: "Neutral Laurel",
      symbol: "=",
      role: "Fictional organizer",
      text: "The schedule shifted by a day; the update was clear."
    },
    negative: {
      label: "Negative Laurel",
      symbol: "−",
      role: "Fictional employer",
      text: "I needed the scope clarified before the handoff."
    }
  };
  const projects = [
    "Small business scheduling prototype",
    "Community event coordination",
    "Introductory spreadsheet workshop",
    "Example customer-support workflow",
    "Fictional local service project"
  ];
  const profiles = {
    unspecified: {
      name: "Riley Morgan",
      role: "Operations and digital support · Fictional demo · Not verified",
      typeLabel: "Not specified / neutral · generic demo statuette",
      accessibleType: "not specified, neutral representation",
      mark: "—",
      sentiments: ["positive", "neutral", "negative"]
    },
    man: {
      name: "Fictional worker example",
      role: "Operations support · Fictional demo · Not verified",
      typeLabel: "Man · explicitly selected fictional example",
      accessibleType: "man, explicitly selected for this fictional demo",
      mark: "M",
      sentiments: ["positive", "positive", "neutral", "negative"]
    },
    woman: {
      name: "Fictional worker example",
      role: "Project coordination · Fictional demo · Not verified",
      typeLabel: "Woman · explicitly selected fictional example",
      accessibleType: "woman, explicitly selected for this fictional demo",
      mark: "W",
      sentiments: ["positive", "neutral"]
    },
    nonbinary: {
      name: "Fictional worker example",
      role: "Digital support · Fictional demo · Not verified",
      typeLabel: "Non-binary · explicitly selected fictional example",
      accessibleType: "non-binary, explicitly selected for this fictional demo",
      mark: "NB",
      sentiments: ["positive", "neutral", "neutral", "negative"]
    },
    entity: {
      name: "Fictional organization example",
      role: "Institution / entity · Fictional demo · Not verified",
      typeLabel: "Institution / entity · fictional example",
      accessibleType: "institution or entity, explicitly selected for this fictional demo",
      mark: "ORG",
      sentiments: ["positive", "positive", "neutral", "negative", "negative"]
    }
  };

  function makeReview(sentiment, index) {
    const template = reviewTemplates[sentiment];
    if (!template) throw new Error(`Unknown Laurel sentiment: ${sentiment}`);
    return {
      sentiment,
      label: translate(template.label),
      symbol: template.symbol,
      role: translate(template.role),
      text: translate(template.text),
      project: translate(projects[index % projects.length])
    };
  }

  function makeReviewCard(review) {
    const card = document.createElement("article");
    card.className = "laurel-entry";
    card.dataset.sentiment = review.sentiment;
    card.setAttribute("role", "listitem");

    const ornament = document.createElement("span");
    ornament.className = "laurel-corner-decoration";
    ornament.setAttribute("aria-hidden", "true");
    ornament.append(
      document.createElement("span"),
      document.createElement("span"),
      document.createElement("span")
    );

    const body = document.createElement("div");
    body.className = "laurel-entry-body";

    const label = document.createElement("span");
    label.className = "laurel-sentiment-label";
    const symbol = document.createElement("span");
    symbol.setAttribute("aria-hidden", "true");
    symbol.textContent = `${review.symbol} `;
    label.append(symbol, document.createTextNode(review.label));

    const sample = document.createElement("span");
    sample.className = "sample-label";
    sample.textContent = `${review.role} · ${translate("fictional demo · not a real review")}`;

    const project = document.createElement("h3");
    project.textContent = review.project;

    const quote = document.createElement("p");
    quote.textContent = `“${review.text}”`;

    body.append(label, sample, project, quote);
    card.append(ornament, body);
    return card;
  }

  function renderProfile(profileKey) {
    const profile = profiles[profileKey];
    if (!profile) throw new Error(`Unknown Laurel demo profile: ${profileKey}`);

    const reviews = profile.sentiments.map(makeReview);
    const totals = { positive: 0, neutral: 0, negative: 0 };
    for (const review of reviews) totals[review.sentiment] += 1;

    profileName.textContent = translate(profile.name);
    profileRole.textContent = translate(profile.role);
    statueFrame.dataset.profileType = profileKey;
    statue.dataset.profileType = profileKey;
    statue.setAttribute(
      "aria-label",
      format("Generic demonstration statuette; profile type is {type}. Type is explicitly selected, not inferred.", {
        type: translate(profile.accessibleType)
      })
    );
    personStatue.classList.toggle("is-hidden", profileKey === "entity");
    entityStatue.classList.toggle("is-hidden", profileKey !== "entity");
    statueMark.textContent = profile.mark;
    statueCaption.textContent = translate(profile.typeLabel);

    count.textContent = number(reviews.length);
    pendant.setAttribute(
      "aria-label",
      format("{count} fictional Laurels", { count: number(reviews.length) })
    );
    wreath.replaceChildren(...reviews.map((review) => {
      const leaf = document.createElement("span");
      leaf.className = `laurel-leaf laurel-leaf--${review.sentiment}`;
      return leaf;
    }));

    distribution.textContent = format(
      "{positive} · {neutral} · {negative}",
      {
        positive: laurelCategoryCount("positive", totals.positive),
        neutral: laurelCategoryCount("neutral", totals.neutral),
        negative: laurelCategoryCount("negative", totals.negative)
      }
    );
    announcement.textContent = format(
      "Demo only: {count} fictional Laurels; {positive} positive, {neutral} neutral, {negative} negative. No Laurel score or ATP is calculated.",
      {
        count: number(reviews.length),
        positive: categoryCount("positive", totals.positive),
        neutral: categoryCount("neutral", totals.neutral),
        negative: categoryCount("negative", totals.negative)
      }
    );
    feed.replaceChildren(...reviews.map(makeReviewCard));
  }

  profileSelect.addEventListener("change", () => renderProfile(profileSelect.value));
  window.addEventListener("workars:language-ready", () => renderProfile(profileSelect.value));
  renderProfile(profileSelect.value);
})();
