(() => {
  "use strict";

  const plans = {
    starter: { name: "Starter", price: 349, image: "images/starter.jpg" },
    pro: { name: "Pro", price: 649, image: "images/pro.jpg" },
    elite: { name: "Elite", price: 849, image: "images/elite.jpg" }
  };

  const params = new URLSearchParams(window.location.search);
  const plan = plans[(params.get("plan") || "").toLowerCase()];
  if (!plan) {
    window.location.replace("index.html");
    return;
  }

  const $ = (id) => document.getElementById(id);
  $("plan-name").textContent = plan.name;
  $("plan-amount").textContent = `₹${plan.price}`;
  document.title = `TradeMind AI — ${plan.name} Payment`;

  const qr = $("qr-image");
  const placeholder = $("qr-placeholder");
  qr.src = plan.image;
  qr.addEventListener("load", () => {
    // The bundled demo QR files are placeholders; replace them with real QR images.
    placeholder.classList.add("hidden");
  });
  qr.addEventListener("error", () => {
    qr.classList.add("broken");
    placeholder.classList.remove("hidden");
  });

  const form = $("utr-form");
  const input = $("utr");
  const error = $("error");
  const submit = $("submit-button");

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
    submit.querySelector("span").textContent = "…";
    window.location.href = `https://wa.me/919083946648?text=${encodeURIComponent(message)}`;
  });
})();
