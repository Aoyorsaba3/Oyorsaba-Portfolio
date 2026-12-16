
/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {

    menuToggle.addEventListener("click", function () {

        siteNav.classList.toggle("active");

        const isOpen = siteNav.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    // Close menu after clicking a link

    siteNav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            siteNav.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        });

    });


    // Close menu with Escape key

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            siteNav.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        }

    });

}


/* =========================
   PROJECT FILTERS
========================= */

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedFilter = button.dataset.filter;

        // Update the active button
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        // Find the project cards when the button is clicked
        const projectCards = document.querySelectorAll(".project-card");

        projectCards.forEach(function(card) {

            const projectCategory = card.dataset.category;

            const shouldShow =
                selectedFilter === "all" ||
                selectedFilter === projectCategory;

            // Hide or show the card
            card.hidden = !shouldShow;

        });

    });

});

/* SCROLL REVEAL ANIMATIONS */

const revealElements = document.querySelectorAll(
    ".hero-content, .hero-image, .hero-backdrop, " +
    ".about-intro, .about-bio, .creative-section, " +
    ".skills-section, .work-intro, .project-card, " +
    ".contact-intro, .contact-details, .contact-bottom, " +
    ".bebe-intro, .bebe-section, .bebe-final-section"
);
// Add the reveal class to each selected element
revealElements.forEach(function(element) {
    element.classList.add("reveal");
});

// Watch elements as they enter the screen
if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(function(entries, observer) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function(element) {
        revealObserver.observe(element);
    });

} else {

    // Fallback for older browsers
    revealElements.forEach(function(element) {
        element.classList.add("is-visible");
    });

}

/* NAVIGATION: HIGHLIGHT CURRENT PAGE */

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".site-nav a").forEach(function(link) {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});


/* CONTACT: INTERACTIVE QUOTE */

const quoteButton = document.querySelector(".quote-sparkle");
const quoteBanner = document.querySelector(".contact-bottom");
const quoteMain = document.querySelector(".quote-main");
const quoteSub = document.querySelector(".quote-sub");

const quoteMessages = [
    {
        main: "GOOD THINGS START WITH A CONVERSATION.",
        sub: "Have an idea? Let's make something meaningful."
    },
    {
        main: "CREATIVITY BEGINS WITH CURIOSITY.",
        sub: "Explore new ideas. Discover new possibilities."
    },
    {
        main: "MAKE SOMETHING THAT MEANS SOMETHING.",
        sub: "Every creative journey starts somewhere."
    }
];

let quoteIndex = 0;

if (quoteButton && quoteBanner && quoteMain && quoteSub) {

    quoteButton.addEventListener("click", function() {

        quoteIndex = (quoteIndex + 1) % quoteMessages.length;

        quoteBanner.classList.remove("message-changing");

        quoteMain.textContent = quoteMessages[quoteIndex].main;
        quoteSub.textContent = quoteMessages[quoteIndex].sub;

        // Restart the animation
        void quoteBanner.offsetWidth;

        quoteBanner.classList.add("message-changing");
    });

}

/* BACK TO TOP BUTTON */

const backToTopButtons = document.querySelectorAll(".back-to-top");

backToTopButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});


// ==============================
// IMAGE LIGHTBOX
// ==============================

const lightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

if (lightbox && lightboxImage && lightboxCaption) {

    const projectImages = Array.from(
    document.querySelectorAll(
        ".project-gallery .gallery-item img, " +
        ".featured-image img, " +
        ".bebe-title-gallery img, " +
        ".reacheats-page img"
    )
);

    const closeButton = lightbox.querySelector(".lightbox-close");
    const prevButton = lightbox.querySelector(".lightbox-prev");
    const nextButton = lightbox.querySelector(".lightbox-next");

    let currentImageIndex = 0;
    let previousFocus = null;

    // Display selected image
    function showLightboxImage(index) {

        currentImageIndex =
            (index + projectImages.length) % projectImages.length;

        const selectedImage = projectImages[currentImageIndex];

        lightboxImage.src =
            selectedImage.currentSrc || selectedImage.src;

        lightboxImage.alt = selectedImage.alt;

        const caption = selectedImage
            .closest("figure")
            ?.querySelector("figcaption");

        lightboxCaption.textContent =
            caption?.textContent.trim() || selectedImage.alt;
    }

    // Open lightbox
    function openLightbox(index) {

        if (projectImages.length === 0) return;

        previousFocus = document.activeElement;

        showLightboxImage(index);

        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.classList.add("lightbox-open");

        closeButton.focus();
    }

    // Close lightbox
    function closeLightbox() {

        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.classList.remove("lightbox-open");

        lightboxImage.src = "";

        if (previousFocus) {
            previousFocus.focus();
        }
    }

    // Click images to open
    projectImages.forEach((image, index) => {

        image.addEventListener("click", () => {
            openLightbox(index);
        });

    });

    // Previous image
    prevButton.addEventListener("click", () => {
        showLightboxImage(currentImageIndex - 1);
    });

    // Next image
    nextButton.addEventListener("click", () => {
        showLightboxImage(currentImageIndex + 1);
    });

    // Close button
    closeButton.addEventListener("click", closeLightbox);

    // Click outside image to close
    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

    // Keyboard controls
    document.addEventListener("keydown", (event) => {

        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowLeft") {
            showLightboxImage(currentImageIndex - 1);
        }

        if (event.key === "ArrowRight") {
            showLightboxImage(currentImageIndex + 1);
        }

    });

}

/* ==============================
   FIGMA PROJECT IMAGE VIEWER
============================== */

const figmaLightbox = document.getElementById("figmaLightbox");

if (figmaLightbox) {

    const lightboxImage = document.getElementById("figmaLightboxImage");
    const lightboxCaption = document.getElementById("figmaLightboxCaption");

    const closeButton = figmaLightbox.querySelector(".figma-lightbox-close");
    const prevButton = figmaLightbox.querySelector(".figma-lightbox-prev");
    const nextButton = figmaLightbox.querySelector(".figma-lightbox-next");

    let currentImages = [];
    let currentIndex = 0;
    let previousFocus = null;

    // Open a project's image viewer
    document.querySelectorAll(".figma-project-card").forEach(card => {

        const phone = card.querySelector(".phone-preview");

        phone.setAttribute("tabindex", "0");
        phone.setAttribute("role", "button");
        phone.setAttribute("aria-label", "View project screens");

        phone.addEventListener("click", () => {

            // Only use the original sequence, not its animation duplicate
            const images = card.querySelectorAll(
                ".phone-sequence:not([aria-hidden='true']) img"
            );

            currentImages = Array.from(images).map(img => ({
                src: img.src,
                alt: img.alt
            }));

            currentIndex = 0;
            previousFocus = phone;

            if (currentImages.length) {
                showFigmaImage();

                figmaLightbox.classList.add("active");
                figmaLightbox.setAttribute("aria-hidden", "false");
                document.body.classList.add("figma-lightbox-open");

                closeButton.focus();
            }
        });

        // Keyboard support
        phone.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                phone.click();
            }
        });
    });

    // Display selected image
    function showFigmaImage() {
        const image = currentImages[currentIndex];

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent =
            `${currentIndex + 1} / ${currentImages.length}`;
    }

    // Next image
    nextButton.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % currentImages.length;
        showFigmaImage();
    });

    // Previous image
    prevButton.addEventListener("click", () => {
        currentIndex =
            (currentIndex - 1 + currentImages.length) % currentImages.length;

        showFigmaImage();
    });

    // Close viewer
    function closeFigmaLightbox() {
        figmaLightbox.classList.remove("active");
        figmaLightbox.setAttribute("aria-hidden", "true");

        document.body.classList.remove("figma-lightbox-open");

        lightboxImage.src = "";
        previousFocus?.focus();
    }

    closeButton.addEventListener("click", closeFigmaLightbox);

    // Close when clicking outside the image
    figmaLightbox.addEventListener("click", event => {
        if (event.target === figmaLightbox) {
            closeFigmaLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener("keydown", event => {

        if (!figmaLightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeFigmaLightbox();
        }

        if (event.key === "ArrowRight") {
            nextButton.click();
        }

        if (event.key === "ArrowLeft") {
            prevButton.click();
        }
    });
}
// RESUME POPUP

const resumeModal = document.getElementById("resumeModal");
const openResume = document.getElementById("openResume");
const closeResume = document.getElementById("closeResume");

if (resumeModal && openResume && closeResume) {

    openResume.addEventListener("click", (e) => {
        e.preventDefault();

        resumeModal.classList.add("active");
        resumeModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    });

    closeResume.addEventListener("click", () => {
        resumeModal.classList.remove("active");
        resumeModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    });

    resumeModal.addEventListener("click", (e) => {
        if (e.target === resumeModal) {
            resumeModal.classList.remove("active");
            resumeModal.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && resumeModal.classList.contains("active")) {
            resumeModal.classList.remove("active");
            resumeModal.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        }
    });
}