(() => {
  const ENDPOINT = "https://api.workars.com/waitlist";
  const form = document.getElementById("waitlist-form");
  if (!form) return;
  const status = form.querySelector(".waitlist-status");
  const button = form.querySelector('button[type="submit"]');
  const t = (s) => (window.workarsTranslateText ? window.workarsTranslateText(s) : s);
  const show = (msg, ok) => { status.textContent = t(msg); status.dataset.state = ok ? "ok" : "error"; };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return show("Please enter a valid email address.", false);
    if (!form.consent.checked) return show("Please check the consent box.", false);
    button.disabled = true;
    show("Sending…", true);
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          role: form.role.value,
          consent: true,
          lang: window.workarsLanguage || "en",
          website: form.website.value,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.ok) {
        form.reset();
        show("You're on the list. Thank you!", true);
      } else if (data.error === "invalid_email") {
        show("Please enter a valid email address.", false);
      } else {
        show("Something went wrong. Please try again.", false);
      }
    } catch {
      show("Something went wrong. Please try again.", false);
    } finally {
      button.disabled = false;
    }
  });
})();
