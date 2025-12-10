document.addEventListener('DOMContentLoaded', function () {
    const slides = document.querySelector('.slides');
    const slide = document.querySelectorAll('.slide');
    const next = document.querySelector('.next');
    const prev = document.querySelector('.prev');
    let currentIndex = 0;

    function showNextSlide() {
        currentIndex = (currentIndex + 1) % slide.length;
        updateSlidePosition();
    }

    function showPrevSlide() {
        currentIndex = (currentIndex - 1 + slide.length) % slide.length;
        updateSlidePosition();
    }

    function updateSlidePosition() {
        slides.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    next.addEventListener('click', showNextSlide);
    prev.addEventListener('click', showPrevSlide);

    // Automatically move to the next slide every 3 seconds
    setInterval(showNextSlide, 3000);
});
