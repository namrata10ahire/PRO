
/* =========================================================
   MCQUAY AIR SOLUTIONS
   COMPLETE RESPONSIVE WEBSITE JAVASCRIPT
   Mobile | Tablet | Laptop | Desktop
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    /* =====================================================
       1. SELECT COMMON ELEMENTS
    ===================================================== */

    const header = document.querySelector(".site-header");

    const menuToggle = document.querySelector(".menu-toggle");

    const mainNav = document.querySelector(".main-nav");

    const enquiryForm = document.querySelector(
        "#whatsappEnquiryForm"
    );


    /* =====================================================
       2. MOBILE NAVIGATION
    ===================================================== */

    function closeMenu() {

        if (!menuToggle || !mainNav) return;

        mainNav.classList.remove("open", "active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }


    function openMenu() {

        if (!menuToggle || !mainNav) return;

        mainNav.classList.add("open", "active");

        menuToggle.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");

    }


    if (menuToggle && mainNav) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Toggle navigation");

        menuToggle.addEventListener("click", function () {

            const isOpen =
                mainNav.classList.contains("open") ||
                mainNav.classList.contains("active");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });


        // Close menu after clicking navigation link

        mainNav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                closeMenu();

            });

        });


        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            if (
                !mainNav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                closeMenu();

            }

        });


        // Close menu using Escape key

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                closeMenu();

            }

        });


        // Close mobile menu when screen becomes desktop

        window.addEventListener("resize", function () {

            if (window.innerWidth > 850) {

                closeMenu();

            }

        });

    }


    /* =====================================================
       3. STICKY HEADER
    ===================================================== */

    function updateHeader() {

        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    }

    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );

    updateHeader();


    /* =====================================================
       4. SMOOTH SCROLLING
    ===================================================== */

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            let target;

            try {

                target = document.querySelector(targetId);

            } catch (error) {

                return;

            }

            if (!target) return;

            event.preventDefault();

            const headerHeight = header
                ? header.offsetHeight
                : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight -
                10;

            window.scrollTo({

                top: targetPosition,

                behavior: "smooth"

            });

        });

    });


    /* =====================================================
       5. SCROLL REVEAL ANIMATION
    ===================================================== */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -30px 0px"
            }

        );


        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("visible");

        });

    }


    /* =====================================================
       6. ACTIVE NAVIGATION LINK
    ===================================================== */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navLinks = document.querySelectorAll(
        ".main-nav .nav-link"
    );


    function updateActiveNavigation() {

        if (!sections.length || !navLinks.length) return;

        let currentSection = "";

        const headerHeight = header
            ? header.offsetHeight
            : 0;

        const scrollPosition =
            window.scrollY + headerHeight + 120;


        sections.forEach(function (section) {

            const sectionTop =
                section.offsetTop;

            const sectionBottom =
                sectionTop + section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionBottom
            ) {

                currentSection = section.id;

            }

        });


        if (
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 10
        ) {

            currentSection = sections[sections.length - 1].id;

        }


        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                "#" + currentSection
            ) {

                link.classList.add("active");

            }

        });

    }


    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        updateActiveNavigation
    );

    updateActiveNavigation();


    /* =====================================================
       7. FAQ ACCORDION
    ===================================================== */

    const faqItems = document.querySelectorAll(
        ".faq-list details"
    );

    faqItems.forEach(function (item) {

        item.addEventListener("toggle", function () {

            if (!item.open) return;

            faqItems.forEach(function (otherItem) {

                if (otherItem !== item) {

                    otherItem.open = false;

                }

            });

        });

    });


    /* =====================================================
       8. SERVICE ENQUIRY AUTO SELECTION
    ===================================================== */

    const categorySelect = enquiryForm
        ? enquiryForm.querySelector('[name="category"]')
        : null;


    const serviceLinks = document.querySelectorAll(
        "[data-service]"
    );


    serviceLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (!categorySelect) return;

            const selectedService =
                this.dataset.service;

            const matchingOption = Array.from(
                categorySelect.options
            ).find(function (option) {

                return option.value === selectedService;

            });


            if (matchingOption) {

                categorySelect.value = selectedService;

                categorySelect.dispatchEvent(
                    new Event("change", { bubbles: true })
                );

            }

        });

    });


    /* =====================================================
       9. BUY / SELL AUTO SELECTION
    ===================================================== */

    const tradeLinks = document.querySelectorAll(
        "[data-trade]"
    );


    tradeLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (!categorySelect) return;

            const selectedTrade =
                this.dataset.trade;

            const matchingOption = Array.from(
                categorySelect.options
            ).find(function (option) {

                return option.value === selectedTrade;

            });


            if (matchingOption) {

                categorySelect.value = selectedTrade;

                categorySelect.dispatchEvent(
                    new Event("change", { bubbles: true })
                );

            }

        });

    });


    /* =====================================================
       10. IMAGE GALLERY LIGHTBOX
    ===================================================== */

    const lightbox = document.querySelector(".lightbox");

    const lightboxImage = lightbox
        ? lightbox.querySelector("img")
        : null;

    const lightboxClose = lightbox
        ? lightbox.querySelector(".lightbox-close")
        : null;

    const galleryItems = document.querySelectorAll(
        ".gallery-item"
    );


    function openLightbox(item) {

        if (!lightbox || !lightboxImage) return;

        const image = item.querySelector("img");

        if (!image) return;

        const fullImage =
            item.getAttribute("data-full") ||
            image.getAttribute("src");

        if (!fullImage) return;

        lightboxImage.src = fullImage;

        lightboxImage.alt =
            image.alt || "Gallery image";

        lightbox.classList.add("open");

        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        if (lightboxClose) {

            lightboxClose.focus();

        }

    }


    function closeLightbox() {

        if (!lightbox) return;

        lightbox.classList.remove("open");

        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }


    galleryItems.forEach(function (item) {

        item.addEventListener("click", function () {

            openLightbox(item);

        });

    });


    if (lightboxClose) {

        lightboxClose.addEventListener(
            "click",
            closeLightbox
        );

    }


    if (lightbox) {

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {

                closeLightbox();

            }

        });

    }


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeLightbox();

        }

    });


    /* =====================================================
       11. WHATSAPP ENQUIRY FORM
    ===================================================== */

    if (enquiryForm) {

        enquiryForm.addEventListener("submit", function (event) {

            event.preventDefault();


            const statusMessage = enquiryForm.querySelector(
                ".form-status"
            );


            const formData = new FormData(enquiryForm);


            const name = String(
                formData.get("name") || ""
            ).trim();


            const phone = String(
                formData.get("phone") || ""
            ).replace(/\D/g, "");


            const email = String(
                formData.get("email") || ""
            ).trim();


            const category = String(
                formData.get("category") || ""
            ).trim();


            const brand = String(
                formData.get("brand") || ""
            ).trim();


            const acType = String(
                formData.get("ac_type") || ""
            ).trim();


            const location = String(
                formData.get("location") || ""
            ).trim();


            const appointment = String(
                formData.get("appointment") || ""
            ).trim();


            const message = String(
                formData.get("message") || ""
            ).trim();


            /* REQUIRED FIELD VALIDATION */

            if (
                !name ||
                !phone ||
                !category ||
                !location ||
                !message
            ) {

                alert(
                    "Please fill in all required fields."
                );

                return;

            }


            /* PHONE VALIDATION */

            if (!/^[6-9]\d{9}$/.test(phone)) {

                alert(
                    "Please enter a valid 10-digit Indian mobile number."
                );

                const phoneInput =
                    enquiryForm.querySelector('[name="phone"]');

                if (phoneInput) {

                    phoneInput.focus();

                }

                return;

            }


            /* EMAIL VALIDATION */

            if (
                email &&
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
            ) {

                alert(
                    "Please enter a valid email address."
                );

                const emailInput =
                    enquiryForm.querySelector('[name="email"]');

                if (emailInput) {

                    emailInput.focus();

                }

                return;

            }


            /* PREPARE WHATSAPP MESSAGE */

            const whatsappMessage =

                "NEW AC SERVICE ENQUIRY\n\n" +

                "Name: " + name + "\n" +

                "Mobile: " + phone + "\n" +

                "Email: " + (email || "Not provided") + "\n" +

                "Enquiry Category: " + category + "\n" +

                "AC Brand: " + (brand || "Not provided") + "\n" +

                "AC Type: " + (acType || "Not provided") + "\n" +

                "Location: " + location + "\n" +

                "Preferred Appointment: " +
                (appointment || "Not specified") + "\n" +

                "Message: " + message + "\n\n" +

                "Enquiry sent from Mcquay Air Solutions website.";


            const whatsappNumber = "919763127800";

            const whatsappURL =
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(whatsappMessage);


            /* OPEN WHATSAPP */

            const whatsappWindow = window.open(
                whatsappURL,
                "_blank"
            );


            if (whatsappWindow) {

                whatsappWindow.opener = null;

                if (statusMessage) {

                    statusMessage.textContent =
                        "WhatsApp opened. Please send your enquiry message.";

                }

            } else {

                if (statusMessage) {

                    statusMessage.textContent =
                        "Opening WhatsApp. If it does not open, please allow pop-ups.";

                }

                window.location.assign(whatsappURL);

            }

        });

    }


    /* =====================================================
       12. PHONE INPUT FILTER
    ===================================================== */

    const phoneInputs = document.querySelectorAll(
        'input[name="phone"], input[type="tel"]'
    );


    phoneInputs.forEach(function (input) {

        input.setAttribute("inputmode", "numeric");

        input.setAttribute("maxlength", "10");

        input.addEventListener("input", function () {

            this.value = this.value
                .replace(/\D/g, "")
                .slice(0, 10);

        });

    });


    /* =====================================================
       13. FOOTER CURRENT YEAR
    ===================================================== */

    const yearElement = document.getElementById("year");

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }


    /* =====================================================
       14. BACK TO TOP BUTTON
    ===================================================== */

    const backToTop = document.querySelector(
        ".back-to-top, #backToTop"
    );


    function updateBackToTop() {

        if (!backToTop) return;

        backToTop.classList.toggle(
            "show",
            window.scrollY > 400
        );

    }


    window.addEventListener(
        "scroll",
        updateBackToTop,
        { passive: true }
    );

    updateBackToTop();


    if (backToTop) {

        backToTop.addEventListener("click", function (event) {

            event.preventDefault();

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }


    /* =====================================================
       15. VIDEO RESPONSIVE SUPPORT
    ===================================================== */

    const videos = document.querySelectorAll(
        ".video-frame video"
    );


    videos.forEach(function (video) {

        video.setAttribute("playsinline", "");

        video.setAttribute("preload", "metadata");

        video.addEventListener("loadedmetadata", function () {

            video.style.height = "auto";

            video.style.maxHeight = "none";

        });

    });


    /* =====================================================
       16. CONTACT LINKS
    ===================================================== */

    const whatsappLinks = document.querySelectorAll(
        'a[href*="wa.me/"]'
    );


    whatsappLinks.forEach(function (link) {

        link.setAttribute("target", "_blank");

        link.setAttribute("rel", "noopener noreferrer");

    });


    /* =====================================================
       17. PAGE LOADED
    ===================================================== */

    document.body.classList.add("page-loaded");


    console.log(
        "Mcquay Air Solutions website loaded successfully."
    );

});
