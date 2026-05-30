function slide(direction) {
    const slider = document.getElementById('slider');
    const bundle = slider.querySelector('.bundle');
    if (!bundle) return;            
    const style = window.getComputedStyle(bundle);
    const marginRight = parseFloat(style.marginRight) || 0;
    const marginLeft = parseFloat(style.marginLeft) || 0;
    const scrollStep = bundle.offsetWidth + marginRight + marginLeft;
    if (direction === 'left') {
        slider.scrollLeft -= scrollStep;
    } else {
        slider.scrollLeft += scrollStep;
    }
}