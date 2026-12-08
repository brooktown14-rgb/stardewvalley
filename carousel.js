const slider = document.getElementById("screenshotSlider");
const cards = document.querySelectorAll(".screenshot-card");
const dots = document.querySelectorAll("#mediaDots span");

let activeImage = 2;
let scrollAmount = 0;
let lastDirection = 0;

const isMobile = window.matchMedia("(max-width: 478px)");

function updateCarousel() {
    cards.forEach((card, index) => {
        card.classList.remove("main-screenshot");
        card.classList.add("side-screenshot");

        if (index === activeImage) {
            card.classList.remove("side-screenshot");
            card.classList.add("main-screenshot");
        }

        if (dots[index]) {
            dots[index].classList.toggle("active", index === activeImage);
        }
    });

    // Only scroll automatically on mobile
    if (isMobile.matches) {
        cards[activeImage].scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center"
        });
    }
}

slider.addEventListener("wheel", function(event) {
    event.preventDefault();

    const movement = Math.abs(event.deltaY) > Math.abs(event.deltaX)
        ? event.deltaY
        : event.deltaX;

    if (movement === 0) return;

    const direction = movement > 0 ? 1 : -1;

    if (direction !== lastDirection) {
        scrollAmount = 0;
        lastDirection = direction;
    }

    scrollAmount += Math.abs(movement);

    if (scrollAmount >= 75) {
        activeImage = (activeImage + direction + cards.length) % cards.length;
        updateCarousel();
        scrollAmount = 0;
    }
}, { passive: false });

// Allow touch swiping on mobile
let touchStartX = 0;

slider.addEventListener("touchstart", function(event) {
    touchStartX = event.touches[0].clientX;
});

slider.addEventListener("touchend", function(event) {
    if (!isMobile.matches) return;

    const touchEndX = event.changedTouches[0].clientX;
    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) < 30) return;

    activeImage = (activeImage + (difference > 0 ? 1 : -1) + cards.length) % cards.length;

    updateCarousel();
});

updateCarousel();