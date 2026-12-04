
/* =====================================================
   BEST DEAL - MAIN JAVASCRIPT
   Shared interactive functionality
===================================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* =================================================
       1. MOBILE NAVIGATION
    ================================================= */

    const navbar = document.querySelector("nav");
    const navLinks = navbar?.querySelector(".nav-links");

    if (navbar && navLinks) {

        // Prevent creating duplicate hamburger buttons.
        let menuButton = navbar.querySelector(".nav-toggle");

        if (!menuButton) {

            menuButton = document.createElement("button");

            menuButton.className = "nav-toggle";
            menuButton.type = "button";

            menuButton.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.setAttribute(
                "aria-controls",
                navLinks.id || "site-navigation"
            );

            menuButton.textContent = "☰";

            navLinks.id = navLinks.id || "site-navigation";

            navbar.insertBefore(menuButton, navLinks);
        }


        // Function to close the mobile menu.

        function closeMenu() {

            navLinks.classList.remove("is-open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuButton.textContent = "☰";
        }


        // Hamburger button click event.

        menuButton.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("is-open");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuButton.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );

            menuButton.textContent = isOpen ? "×" : "☰";

        });


        // Highlight the current page.

        const currentPage =
            window.location.pathname.split("/").pop().toLowerCase()
            || "index.html";

        navLinks.querySelectorAll("a").forEach(link => {

            const linkPage = new URL(
                link.href,
                window.location.href
            ).pathname.split("/").pop().toLowerCase();

            if (linkPage === currentPage) {

                link.classList.add("active");

                link.setAttribute(
                    "aria-current",
                    "page"
                );

            } else {

                link.classList.remove("active");
                link.removeAttribute("aria-current");

            }

        });


        // Close menu after selecting a navigation link.

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        // Close menu when clicking outside the navbar.

        document.addEventListener("click", event => {

            if (
                navLinks.classList.contains("is-open") &&
                !navbar.contains(event.target)
            ) {

                closeMenu();

            }

        });


        // Close menu using Escape key.

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                closeMenu();

            }

        });


        // Reset menu when switching to desktop width.

        window.addEventListener("resize", () => {

            if (window.innerWidth > 768) {

                closeMenu();

            }

        });

    }


    /* =================================================
       2. INVENTORY SEARCH AND FILTERS
    ================================================= */

    const inventoryGrid = document.querySelector(".cars-grid");

    if (inventoryGrid) {

        const searchInput =
            document.querySelector("#car-search");

        const brandFilter =
            document.querySelector("#brand-filter");

        const priceFilter =
            document.querySelector("#price-filter");

        const clearButton =
            document.querySelector("#clear-filters");

        const resultsCount =
            document.querySelector("#results-count");

        const carCards = [
            ...inventoryGrid.querySelectorAll(".car-card")
        ];


        // Get the price of a car.

        function getCarPrice(card) {

            const storedPrice = Number(card.dataset.price);

            if (
                card.dataset.price &&
                Number.isFinite(storedPrice)
            ) {

                return storedPrice;

            }

            const priceText =
                card.querySelector(".price")?.textContent || "";

            const extractedPrice = Number(
                priceText.replace(/[^\d.]/g, "")
            );

            return Number.isFinite(extractedPrice)
                ? extractedPrice
                : 0;

        }


        // Get the brand of a car.

        function getCarBrand(card) {

            if (card.dataset.brand) {

                return card.dataset.brand.toLowerCase();

            }

            const name =
                card.querySelector("h3")?.textContent.toLowerCase()
                || "";

            if (name.includes("bmw")) return "bmw";
            if (name.includes("audi")) return "audi";
            if (name.includes("mercedes")) return "mercedes";

            return "";

        }


        // Apply search and filtering.

        function applyFilters() {

            const searchText =
                searchInput?.value.trim().toLowerCase() || "";

            const selectedBrand =
                brandFilter?.value || "all";

            const selectedPrice =
                priceFilter?.value || "all";

            let visibleCars = 0;


            carCards.forEach(card => {

                const carName =
                    card.dataset.name?.toLowerCase()
                    || card.querySelector("h3")?.textContent.toLowerCase()
                    || "";

                const carBrand = getCarBrand(card);

                const carPrice = getCarPrice(card);


                // Search condition.

                const matchesSearch =
                    carName.includes(searchText) ||
                    card.textContent.toLowerCase().includes(searchText);


                // Brand condition.

                const matchesBrand =
                    selectedBrand === "all" ||
                    carBrand === selectedBrand;


                // Price condition.

                let matchesPrice = true;

                if (selectedPrice === "under-50000") {

                    matchesPrice = carPrice < 50000;

                }

                else if (selectedPrice === "under-100000") {

                    matchesPrice = carPrice <= 100000;

                }

                else if (selectedPrice === "over-100000") {

                    matchesPrice = carPrice > 100000;

                }


                // Final visibility condition.

                const shouldDisplay =
                    matchesSearch &&
                    matchesBrand &&
                    matchesPrice;


                card.hidden = !shouldDisplay;

                if (shouldDisplay) {

                    visibleCars++;

                }

            });


            // Update result count.

            if (resultsCount) {

                resultsCount.textContent =
                    `Showing ${visibleCars} of ${carCards.length} cars`;

            }


            // No results message.

            let noResults =
                inventoryGrid.querySelector(".no-results");


            if (visibleCars === 0) {

                if (!noResults) {

                    noResults = document.createElement("p");

                    noResults.className = "no-results";

                    noResults.textContent =
                        "No cars found. Try changing your search or filters.";

                    inventoryGrid.appendChild(noResults);

                }

            }

            else if (noResults) {

                noResults.remove();

            }

        }


        // Live search while typing.

        searchInput?.addEventListener(
            "input",
            applyFilters
        );


        // Brand filter.

        brandFilter?.addEventListener(
            "change",
            applyFilters
        );


        // Price filter.

        priceFilter?.addEventListener(
            "change",
            applyFilters
        );


        // Clear all filters.

        clearButton?.addEventListener("click", () => {

            if (searchInput) {

                searchInput.value = "";

            }

            if (brandFilter) {

                brandFilter.value = "all";

            }

            if (priceFilter) {

                priceFilter.value = "all";

            }

            applyFilters();

            searchInput?.focus();

        });


        // Initial inventory display.

        applyFilters();

    }


    /* =================================================
       3. CONTACT FORM VALIDATION
    ================================================= */

    const contactForm = document.querySelector(
        "#contact-form-fields"
    );

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();


            // Check required form fields.

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                return;

            }


            // Find or create feedback message.

            let statusMessage =
                contactForm.querySelector("#form-status");


            if (!statusMessage) {

                statusMessage = document.createElement("p");

                statusMessage.id = "form-status";

                contactForm.appendChild(statusMessage);

            }


            // Display success-style feedback.

            statusMessage.textContent =
                "Thank you! Your message has been received by this demo form. It is not connected to a server yet.";

            statusMessage.setAttribute(
                "role",
                "status"
            );

            statusMessage.style.color = "#4ade80";


            // Clear form fields.

            contactForm.reset();

        });

    }


    /* =================================================
       4. BACK TO TOP BUTTON
    ================================================= */

    const backToTop = document.createElement("button");

    backToTop.className = "back-to-top";

    backToTop.type = "button";

    backToTop.setAttribute(
        "aria-label",
        "Back to top"
    );

    backToTop.textContent = "↑";

    document.body.appendChild(backToTop);


    // Show button when scrolling down.

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            backToTop.classList.add("is-visible");

        }

        else {

            backToTop.classList.remove("is-visible");

        }

    }, { passive: true });


    // Scroll smoothly to the top.

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth"

        });

    });


    /* =================================================
       5. IMAGE FALLBACK
    ================================================= */

    document.querySelectorAll("img").forEach(image => {

        image.addEventListener("error", () => {

            image.classList.add("image-error");

            image.alt = image.alt
                ? `${image.alt} (Image unavailable)`
                : "Image unavailable";

        }, { once: true });

    });


    /* =================================================
       JAVASCRIPT INITIALIZATION COMPLETE
    ================================================= */

    console.log("Best Deal website initialized successfully!");

});
