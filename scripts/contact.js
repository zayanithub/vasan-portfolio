(() => {
  const form = document.getElementById("message-form");
  if (!form) return;

  const nameInput = form.elements.namedItem("name");
  const emailInput = form.elements.namedItem("email");
  const messageInput = form.elements.namedItem("message");
  const status = document.getElementById("contact-form-status");
  const submitButton = form.querySelector('button[type="submit"]');
  const submitLabel = submitButton.querySelector(".submit-label");

  [nameInput, emailInput, messageInput].forEach(input => {
    input.addEventListener("input", () => {
      input.setCustomValidity("");
      status.textContent = "";
      status.classList.remove("is-error", "is-info");
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    status.textContent = "";
    status.classList.remove("is-error", "is-info");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    nameInput.setCustomValidity(name.length >= 2 ? "" : "Please enter your name.");
    emailInput.setCustomValidity(email ? "" : "Please enter your email address.");
    messageInput.setCustomValidity(message.length >= 10 ? "" : "Please enter a message of at least 10 characters.");

    if (!form.reportValidity()) return;

    const recipient = form.dataset.recipient;
    if (!recipient) {
      status.textContent = "The contact email address is not configured.";
      status.classList.add("is-error");
      return;
    }

    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent("Portfolio project inquiry")}&body=${encodeURIComponent(body)}`;

    submitButton.disabled = true;
    submitButton.classList.add("is-loading");
    submitButton.setAttribute("aria-busy", "true");
    submitLabel.textContent = "Opening email...";
    status.textContent = "Opening your email app. Your message is not sent until you send it there.";
    status.classList.add("is-info");
    window.location.href = mailto;

    window.setTimeout(() => {
      submitButton.disabled = false;
      submitButton.classList.remove("is-loading");
      submitButton.removeAttribute("aria-busy");
      submitLabel.textContent = "Send Message";
      status.textContent = `If no app opened, email ${recipient} directly. Your message has not been sent yet.`;
    }, 1400);
  });
})();
