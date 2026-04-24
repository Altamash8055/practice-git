document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bookingForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());

    const {
      name,
      phone,
      address,
      mapLocation,
      workplace
    } = data;

    /* 🔴 CHANGE TO YOUR NUMBER */
    const SERVICE_PROVIDER_NUMBER = "919970536794";

    const providerMessage = `
🚗 New Car Coating Booking

Name: ${name}
Phone: ${phone}
Address: ${address}
Work Location: ${workplace}

📍 Google Maps:
${mapLocation}
    `.trim();

    const clientMessage = `
Hi ${name}! 👋

Thanks for booking AutoCoat Pro.
We’ve received your request and will contact you shortly.

🚗✨ AutoCoat Pro
    `.trim();

    const providerURL =
      `https://wa.me/${SERVICE_PROVIDER_NUMBER}?text=${encodeURIComponent(providerMessage)}`;

    const clientURL =
      `https://wa.me/${phone}?text=${encodeURIComponent(clientMessage)}`;

    window.open(providerURL, "_blank");

    setTimeout(() => {
      window.open(clientURL, "_blank");
    }, 800);

    form.reset();
  });
});
