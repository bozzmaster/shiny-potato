let mode = true;

const alternateColors = {
    '--primary-text': '#E3EAF0',
    '--secondary-text': '#A6BAC4',
    '--accent': '#B9A0E8',
    '--primary-bg': '#0b1318',
    '--secondary-bg': '#152229',
    '--border-color': '#354B50'
};

function switchMode() {
    mode = !mode;
    const root = document.documentElement;

    if (mode) {
        Object.keys(alternateColors).forEach((color) => {
            root.style.removeProperty(color);
        });
    } else {
        Object.entries(alternateColors).forEach(([color, value]) => {
            root.style.setProperty(color, value);
        });
    }
}

window.onload = function() {
    const modeSwitch = document.getElementById("modeSwitch");

    modeSwitch.addEventListener("click", (event) => {
        switchMode();
        modeSwitch.setAttribute("aria-pressed", String(!mode));
    })
}