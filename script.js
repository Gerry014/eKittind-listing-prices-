const slider = document.getElementById('slider');
const buttons = document.querySelectorAll('.slider-button');
const prevButton = document.querySelector('.slider-button.prev');
const nextButton = document.querySelector('.slider-button.next');

function getScrollStep() {
    const bundle = slider.querySelector('.bundle');
    if (!bundle) return 0;
    const gap = parseFloat(getComputedStyle(slider).columnGap) || 0;
    return bundle.offsetWidth + gap;
}

function slide(direction) {
    const step = getScrollStep();
    slider.scrollBy({
        left: direction === 'left' ? -step : step,
        behavior: 'smooth'
    });
}

function updateButtons() {
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    prevButton.disabled = slider.scrollLeft <= 1;
    nextButton.disabled = slider.scrollLeft >= maxScroll - 1;
}

buttons.forEach((button) => {
    button.addEventListener('click', () => slide(button.dataset.direction));
});

slider.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
        event.preventDefault();
        slide('left');
    } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        slide('right');
    }
});

slider.addEventListener('scroll', updateButtons, { passive: true });
window.addEventListener('resize', updateButtons);
window.addEventListener('load', updateButtons);
updateButtons();
