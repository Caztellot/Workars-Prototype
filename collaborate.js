(() => {
  const ENDPOINT = "https://api.workars.com/collaborate";
  const form = document.getElementById("collab-form");
  if (!form) return;
  const status = form.querySelector(".waitlist-status");
  const button = form.querySelector('button[type="submit"]');
  const t = (s) => (window.workarsTranslateText ? window.workarsTranslateText(s) : s);
  const show = (msg, ok) => { status.textContent = t(msg); status.dataset.state = ok ? "ok" : "error"; };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const v = (name) => form[name].value.trim();
    const email = v("email");
    const link = v("link");
    if (!v("name") || !v("area") || !v("availability") || !v("message")) return show("Please fill in the required fields.", false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return show("Please enter a valid email address.", false);
    if (link && !/^https?:\/\/\S+$/i.test(link)) return show("Please enter a valid link starting with https://", false);
    if (!form.consent.checked) return show("Please check the consent box.", false);
    button.disabled = true;
    show("Sending…", true);
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: v("name"), email, location: v("location"), area: v("area"),
          availability: v("availability"), link, message: v("message"),
          consent: true, lang: window.workarsLanguage || "en", website: form.website.value,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.ok) {
        form.reset();
        show("Thank you! We received your message.", true);
      } else if (data.error === "invalid_email") {
        show("Please enter a valid email address.", false);
      } else if (data.error === "invalid_link") {
        show("Please enter a valid link starting with https://", false);
      } else if (data.error === "missing_fields") {
        show("Please fill in the required fields.", false);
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
