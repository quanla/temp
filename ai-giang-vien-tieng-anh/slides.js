const slides = document.querySelectorAll("main > section");
const previous = document.querySelector("#prev");
const next = document.querySelector("#next");
const full = document.querySelector("#full");
const counter = document.querySelector("output");
let current = 0;

function show(index) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    counter.textContent = [current + 1, slides.length].join(" / ");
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

full.hidden = !document.fullscreenEnabled;
full.onclick = toggleFullscreen;
document.onfullscreenchange = () => {
    full.textContent = document.fullscreenElement ? "Thu nhỏ" : "Toàn màn hình";
};
previous.onclick = () => show(current - 1);
next.onclick = () => show(current + 1);
document.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === " " && event.target.matches("button, a")) return;
    switch (event.key) {
        case "ArrowRight": case "PageDown": case " ": show(current + 1); break;
        case "ArrowLeft": case "PageUp": show(current - 1); break;
        case "Home": show(0); break;
        case "End": show(slides.length - 1); break;
        case "f": case "F": toggleFullscreen(); break;
        default: return;
    }
    event.preventDefault();
});
show(0);
