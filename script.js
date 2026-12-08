// PriceFlex billing toggle, mobile menu, and small interactive details.
document.addEventListener("DOMContentLoaded", () => {
  const billingButtons = document.querySelectorAll(".billing-button");
  const prices = document.querySelectorAll(".price");
  const billingLabels = document.querySelectorAll(".billing-label");
  const billingCaptions = document.querySelectorAll(".billing-caption");
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-navigation");
  const toast = document.querySelector(".toast");
  let toastTimer;

  // Read each plan's prices from its HTML data attributes.
  billingButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const billingPeriod = button.dataset.billing;
      const isYearly = billingPeriod === "yearly";

      billingButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      prices.forEach((price) => {
        const amount = price.dataset[billingPeriod];
        price.textContent = `₹${Number(amount).toLocaleString("en-IN")}`;
      });

      billingLabels.forEach((label) => {
        label.textContent = isYearly ? "/ year" : "/ month";
      });

      billingCaptions.forEach((caption) => {
        caption.textContent = isYearly ? "Billed annually" : "Billed monthly";
      });
    });
  });

  // Expand and collapse the mobile navigation with its real button.
  if (menuToggle && navigation) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      navigation.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  // Give plan buttons clear feedback without pretending a payment was made.
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3500);
  };

  document.querySelectorAll(".plan-cta").forEach((button) => {
    button.addEventListener("click", () => {
      showToast(`${button.dataset.plan} plan selected. Contact our team to get started.`);
    });
  });

  // Keep the copyright year current without editing the page each year.
  document.querySelector("#current-year").textContent = new Date().getFullYear();
});
