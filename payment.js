(() => {
  "use strict";

  const plans = {
    starter: { name: "Starter", price: 349, image: "starter.jpg" },
    pro: { name: "Pro", price: 549, image: "pro.jpg" },
    elite: { name: "Elite", price: 849, image: "elite.jpg" }
  };

  const params = new URLSearchParams(window.location.search);
  const plan = plans[(params.get("plan") || "").toLowerCase()];

  if (!plan) {
    window.location.replace("index.html");
    return;
  }

  const $ = (id) => document.getElementById(id);

  const planName = $("plan-name");
  const planAmount = $("plan-amount");
  const qr = $("qr-image");
  const placeholder = $("qr-placeholder");
  const form = $("utr-form");
  const input = $("utr");
  const error = $("error");
  const submit = $("submit-button");

  if (!planName || !planAmount || !qr || !placeholder || !form || !input || !error || !submit) {
    console.error("TradeMind AI: Required payment page elements are missing.");
    return;
  }

  planName.textContent = plan.name;
  planAmount.textContent = `₹${plan.price}`;
  document.title = `TradeMind AI — ${plan.name} Payment`;

  // QR images are stored in the main website folder.
  qr.src = plan.image;
  qr.alt = `${plan.name} Plan payment QR code`;

  qr.addEventListener("load", () => {
    qr.classList.remove("broken");
    placeholder.classList.add("hidden");
  });

  qr.addEventListener("error", () => {
    qr.classList.add("broken");
    placeholder.classList.remove("hidden");
    console.error(`QR image not found: ${plan.image}`);
  });

  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, 12);
    error.textContent = "";
    input.removeAttribute("aria-invalid");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const utr = input.value.trim();

    if (!/^\d{12}$/.test(utr)) {
      error.textContent = "Please enter a valid 12-digit numeric UTR.";
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }

    const message = [
      "Hello TradeMind AI Team!",
      "",
      `I want to purchase the ${plan.name} Plan.`,
      `Plan: ${plan.name}`,
      `Amount: ₹${plan.price}`,
      `UTR: ${utr}`,
      "",
      "Please verify my payment."
    ].join("\n");

    submit.disabled = true;

    const buttonText = submit.querySelector("span");
    if (buttonText) {
      buttonText.textContent = "Opening WhatsApp...";
    }

    window.location.href =
      `https://wa.me/919083946648?text=${encodeURIComponent(message)}`;
  });
})();
