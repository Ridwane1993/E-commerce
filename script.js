const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

if (menuToggle && primaryNavigation) {
    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        primaryNavigation.classList.toggle("is-open", !isExpanded);
    });

    primaryNavigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menuToggle.setAttribute("aria-expanded", "false");
            primaryNavigation.classList.remove("is-open");
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && primaryNavigation.classList.contains("is-open")) {
            menuToggle.setAttribute("aria-expanded", "false");
            primaryNavigation.classList.remove("is-open");
            menuToggle.focus();
        }
    });
}

const subscribeForm = document.querySelector(".subscribe-form");
const subscribeMessage = document.querySelector("#subscribe-message");

if (subscribeForm && subscribeMessage) {
    subscribeForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(subscribeForm);
        const email = String(formData.get("email") || "").trim();

        if (!email) {
            return;
        }

        subscribeMessage.textContent = `Thanks for subscribing, ${email}!`;
        subscribeForm.reset();
    });
}
