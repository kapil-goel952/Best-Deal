/* Best Deal - shared vanilla JavaScript */
document.addEventListener("DOMContentLoaded", () => {
    // Add an accessible mobile menu to each page that has navigation links.
    const nav = document.querySelector("nav");
    const navLinks = nav?.querySelector(".nav-links");

    if (nav && navLinks) {
        const toggle = document.createElement("button");
        toggle.className = "nav-toggle";
        toggle.type = "button";
        toggle.setAttribute("aria-label", "Open navigation menu");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-controls", "site-navigation");
        toggle.innerHTML = "&#9776;";
        navLinks.id = "site-navigation";
        nav.insertBefore(toggle, navLinks);

        toggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", String(isOpen));
            toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
            toggle.innerHTML = isOpen ? "&times;" : "&#9776;";
        });

        navLinks.querySelectorAll("a").forEach(link => {
            const current = link.getAttribute("href")?.split("#")[0].toLowerCase();
            if (current && current === window.location.pathname.split("/").pop().toLowerCase()) {
                link.setAttribute("aria-current", "page");
            }
            link.addEventListener("click", () => {
                navLinks.classList.remove("is-open");
                toggle.setAttribute("aria-expanded", "false");
                toggle.setAttribute("aria-label", "Open navigation menu");
                toggle.innerHTML = "&#9776;";
            });
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                navLinks.classList.remove("is-open");
                toggle.setAttribute("aria-expanded", "false");
                toggle.innerHTML = "&#9776;";
            }
        });
    }

    // Live inventory search and filters.
    const inventoryGrid = document.querySelector(".cars-grid");
    if (inventoryGrid) {
        const searchInput = document.querySelector("#car-search");
        const brandFilter = document.querySelector("#brand-filter");
        const priceFilter = document.querySelector("#price-filter");
        const clearButton = document.querySelector("#clear-filters");
        const cards = [...inventoryGrid.querySelectorAll(".car-card")];
        const count = document.querySelector("#results-count");

        const applyFilters = () => {
            const query = (searchInput?.value || "").trim().toLowerCase();
            const brand = brandFilter?.value || "all";
            const priceRange = priceFilter?.value || "all";
            let visible = 0;

            cards.forEach(card => {
                const name = card.dataset.name || card.querySelector("h3")?.textContent.toLowerCase() || "";
                const cardBrand = card.dataset.brand || "";
                const price = Number(card.dataset.price || 0);
                const matchesSearch = name.includes(query);
                const matchesBrand = brand === "all" || cardBrand === brand;
                let matchesPrice = true;

                if (priceRange === "under-50000") matchesPrice = price < 50000;
                if (priceRange === "under-100000") matchesPrice = price <= 100000;
                if (priceRange === "over-100000") matchesPrice = price > 100000;

                const show = matchesSearch && matchesBrand && matchesPrice;
                card.hidden = !show;
                if (show) visible++;
            });

            if (count) count.textContent = `Showing ${visible} of ${cards.length} cars`;
            let emptyMessage = inventoryGrid.querySelector(".no-results");
            if (visible === 0 && !emptyMessage) {
                emptyMessage = document.createElement("p");
                emptyMessage.className = "no-results";
                emptyMessage.textContent = "No cars match your search. Try changing the filters.";
                inventoryGrid.appendChild(emptyMessage);
            } else if (visible > 0 && emptyMessage) {
                emptyMessage.remove();
            }
        };

        [searchInput, brandFilter, priceFilter].forEach(control => {
            control?.addEventListener(control === searchInput ? "input" : "change", applyFilters);
        });
        clearButton?.addEventListener("click", () => {
            if (searchInput) searchInput.value = "";
            if (brandFilter) brandFilter.value = "all";
            if (priceFilter) priceFilter.value = "all";
            applyFilters();
            searchInput?.focus();
        });
        applyFilters();
    }

    // Contact form: front-end validation and clear feedback only.
    const contactForm = document.querySelector("#contact-form-fields");
    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();
            if (!contactForm.reportValidity()) return;
            const status = contactForm.querySelector("#form-status");
            if (status) {
                status.textContent = "Thanks! Your message is ready, but this demo form is not connected to a server yet.";
                status.setAttribute("role", "status");
            }
            contactForm.reset();
        });
    }

    // Back-to-top control.
    const topButton = document.createElement("button");
    topButton.className = "back-to-top";
    topButton.type = "button";
    topButton.setAttribute("aria-label", "Back to top");
    topButton.textContent = "↑";
    document.body.appendChild(topButton);
    window.addEventListener("scroll", () => {
        topButton.classList.toggle("is-visible", window.scrollY > 400);
    }, { passive: true });
    topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});