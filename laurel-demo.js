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
      label: template.label,
      symbol: template.symbol,
      role: template.role,
      text: template.text,
      project: projects[index % projects.length]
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
    sample.textContent = `${review.role} · fictional demo · not a real review`;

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

    profileName.textContent = profile.name;
    profileRole.textContent = profile.role;
    statueFrame.dataset.profileType = profileKey;
    statue.dataset.profileType = profileKey;
    statue.setAttribute(
      "aria-label",
      `Generic demonstration statuette; profile type is ${profile.accessibleType}. Type is explicitly selected, not inferred.`
    );
    personStatue.classList.toggle("is-hidden", profileKey === "entity");
    entityStatue.classList.toggle("is-hidden", profileKey !== "entity");
    statueMark.textContent = profile.mark;
    statueCaption.textContent = profile.typeLabel;

    count.textContent = String(reviews.length);
    pendant.setAttribute("aria-label", `${reviews.length} fictional Laurels`);
    wreath.replaceChildren(...reviews.map((review) => {
      const leaf = document.createElement("span");
      leaf.className = `laurel-leaf laurel-leaf--${review.sentiment}`;
      return leaf;
    }));

    distribution.textContent =
      `${totals.positive} positive · ${totals.neutral} neutral · ` +
      `${totals.negative} negative fictional Laurel${reviews.length === 1 ? "" : "s"}`;
    announcement.textContent =
      `Demo only: ${reviews.length} fictional Laurels; ${totals.positive} positive, ` +
      `${totals.neutral} neutral, ${totals.negative} negative. No Laurel score or ATP is calculated.`;
    feed.replaceChildren(...reviews.map(makeReviewCard));
  }

  profileSelect.addEventListener("change", () => renderProfile(profileSelect.value));
  renderProfile(profileSelect.value);
})();
