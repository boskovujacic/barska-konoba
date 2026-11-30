function toggleMenu() {
    const menu = document.querySelector(".nav-links");
    const button = document.querySelector(".menu-button");

        if (!menu || !button) return;

    menu.classList.toggle("open");

    const isOpen = menu.classList.contains("open");

    button.setAttribute("aria-expanded", isOpen);
    button.setAttribute(
        "aria-label",
        isOpen ? "Zatvori navigacioni meni" : "Otvori navigacioni meni"
    );
}
let currentImage = 0;
let previousFocus = null;
const galleryImages = document.querySelectorAll(".gallery-grid img");

function openImage(image) {
     previousFocus = document.activeElement;
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");

    currentImage = Array.from(galleryImages).indexOf(image);

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add("open");
}

function closeImage() {
    const lightbox = document.getElementById("lightbox");

    lightbox.classList.remove("open");

    if (previousFocus) {
        previousFocus.focus();
    }
}
function previousImage() {
    currentImage--;
    if (galleryImages.length === 0) return;
    if (currentImage < 0) {
        currentImage = galleryImages.length - 1;
    }

    updateLightbox();
}

function nextImage() {
    currentImage++;
    if (galleryImages.length === 0) return;
    if (currentImage >= galleryImages.length) {
        currentImage = 0;
    }

    updateLightbox();
}

function updateLightbox() {
    const lightboxImage = document.getElementById("lightbox-image");

    lightboxImage.src = galleryImages[currentImage].src;
    lightboxImage.alt = galleryImages[currentImage].alt;
}
document.addEventListener("keydown", function(event) {

    const lightbox = document.getElementById("lightbox");
if (!lightbox || !lightbox.classList.contains("open")) {
        return;
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "Escape") {
        closeImage();
    }

});
const contactForm = document.querySelector(".contact-form");

if (contactForm) {

        contactForm.addEventListener("input", function() {
        const successMessage = document.getElementById("form-success");

        if (successMessage) {
            successMessage.classList.remove("show");
        }
    });

    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = "ŠALJEMO...";

        const formData = new FormData(contactForm);

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {

                const successMessage = document.getElementById("form-success");

                successMessage.classList.add("show");

                contactForm.reset();

            } else {

                alert("Došlo je do greške. Pokušajte ponovo.");

            }

        } catch (error) {

            alert("Nije moguće poslati poruku. Provjerite internet konekciju.");

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = originalText;

        }

    });

}