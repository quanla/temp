const slides = [...document.querySelectorAll("main > section")];
const prevButton = document.querySelector("#prev");
const nextButton = document.querySelector("#next");
const fullButton = document.querySelector("#full");
const counter = document.querySelector("nav > output");
let current = 0;

function slideFromHash() {
    const n = parseInt(location.hash.slice(1), 10);
    return Number.isFinite(n) ? n - 1 : 0;
}

function show(index) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    prevButton.disabled = current === 0;
    nextButton.disabled = current === slides.length - 1;
    counter.textContent = `${current + 1} / ${slides.length}`;
    history.replaceState(null, "", `#${current + 1}`);
    window.scrollTo(0, 0);
}

function toggleFullscreen() {
    if (document.fullscreenElement) {
        document.exitFullscreen();
    } else if (document.fullscreenEnabled) {
        document.activeElement.blur();
        document.body.requestFullscreen();
    }
}

fullButton.hidden = !document.fullscreenEnabled;
fullButton.onclick = toggleFullscreen;
document.onfullscreenchange = () => {
    fullButton.textContent = document.fullscreenElement ? "Thu nhỏ" : "Toàn màn hình";
};
prevButton.onclick = () => show(current - 1);
nextButton.onclick = () => show(current + 1);
window.onhashchange = () => show(slideFromHash());

document.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === " " && event.target.matches("button, a")) return;
    switch (event.key) {
        case "ArrowRight": case "ArrowDown": case "PageDown": case " ": show(current + 1); break;
        case "ArrowLeft": case "ArrowUp": case "PageUp": show(current - 1); break;
        case "Home": show(0); break;
        case "End": show(slides.length - 1); break;
        case "f": case "F": toggleFullscreen(); break;
        default: return;
    }
    event.preventDefault();
});

let touchX = null;
document.addEventListener("touchstart", event => { touchX = event.touches[0].clientX; }, { passive: true });
document.addEventListener("touchend", event => {
    if (touchX === null) return;
    const dx = event.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 60) show(current + (dx < 0 ? 1 : -1));
});

show(slideFromHash());
