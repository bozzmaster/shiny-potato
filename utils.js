// Portfolio content tabs and theme toggle.
document.addEventListener("DOMContentLoaded", () => {
    const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));
    const tabPanels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
    const modeSwitch = document.getElementById("modeSwitch");
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    function activateTab(selectedButton, moveFocus = false) {
        const panelId = selectedButton.getAttribute("aria-controls");

        tabButtons.forEach((button) => {
            const isSelected = button === selectedButton;
            button.setAttribute("aria-selected", String(isSelected));
            button.tabIndex = isSelected ? 0 : -1;
        });

        tabPanels.forEach((panel) => {
            panel.hidden = panel.id !== panelId;
        });

        if (moveFocus) {
            selectedButton.focus();
        }
    }

    tabButtons.forEach((button, index) => {
        button.addEventListener("click", () => activateTab(button));

        button.addEventListener("keydown", (event) => {
            let nextIndex = index;

            if (event.key === "ArrowRight") {
                nextIndex = (index + 1) % tabButtons.length;
            } else if (event.key === "ArrowLeft") {
                nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
            } else if (event.key === "Home") {
                nextIndex = 0;
            } else if (event.key === "End") {
                nextIndex = tabButtons.length - 1;
            } else {
                return;
            }

            event.preventDefault();
            activateTab(tabButtons[nextIndex], true);
        });
    });

    // Start on the Intro tab.
    const initialTab = document.querySelector('[role="tab"][aria-selected="true"]');
    if (initialTab) activateTab(initialTab);

    // The dark palette is the default. The button switches to the light palette.
    if (modeSwitch) {
        modeSwitch.addEventListener("click", () => {
            const isLight = document.documentElement.dataset.theme !== "light";

            if (isLight) {
                document.documentElement.dataset.theme = "light";
                modeSwitch.setAttribute("aria-pressed", "true");
                modeSwitch.setAttribute("aria-label", "Switch to dark mode");
                modeSwitch.querySelector(".theme-toggle-label").textContent = "Dark mode";
                modeSwitch.querySelector(".theme-toggle-icon").textContent = "☾";
                if (themeMeta) themeMeta.setAttribute("content", "#EDF4EF");
            } else {
                delete document.documentElement.dataset.theme;
                modeSwitch.setAttribute("aria-pressed", "false");
                modeSwitch.setAttribute("aria-label", "Switch to light mode");
                modeSwitch.querySelector(".theme-toggle-label").textContent = "Light mode";
                modeSwitch.querySelector(".theme-toggle-icon").textContent = "☼";
                if (themeMeta) themeMeta.setAttribute("content", "#09090F");
            }
        });
    }

    const projectDialog = document.getElementById("projectDialog");
    if (projectDialog) {
        const projectDialogTitle = document.getElementById("projectDialogTitle");
        const projectDialogType = document.getElementById("projectDialogType");
        const projectDialogDescription = document.getElementById("projectDialogDescription");
        const projectDialogRole = document.getElementById("projectDialogRole");
        const projectDialogScreenshot = document.getElementById("projectDialogScreenshot");
        const screenshotPlaceholder = document.getElementById("projectScreenshotPlaceholder");
        const projectDialogLink = document.getElementById("projectDialogLink");
        const closeProjectDialog = projectDialog.querySelector(".project-dialog-close");
        let lastProjectTrigger = null;

        document.querySelectorAll(".project-card").forEach((card) => {
            card.addEventListener("click", (event) => {
                event.preventDefault();
                lastProjectTrigger = card;
                projectDialogTitle.textContent = card.querySelector("h3").textContent;
                projectDialogType.textContent = card.querySelector(".project-type").textContent;
                projectDialogDescription.textContent = card.querySelector(".project-copy > p:last-child").textContent;
                projectDialogRole.textContent = card.dataset.projectRole || "Add your role for this game.";
                projectDialogLink.href = card.dataset.projectUrl;

                const screenshotUrl = card.dataset.projectScreenshot;
                if (screenshotUrl) {
                    projectDialogScreenshot.src = screenshotUrl;
                    projectDialogScreenshot.alt = `${projectDialogTitle.textContent} screenshot`;
                    projectDialogScreenshot.hidden = false;
                    screenshotPlaceholder.hidden = true;
                } else {
                    projectDialogScreenshot.removeAttribute("src");
                    projectDialogScreenshot.alt = "";
                    projectDialogScreenshot.hidden = true;
                    screenshotPlaceholder.hidden = false;
                }

                projectDialog.showModal();
            });
            card.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    card.click();
                }
            });
        });

        closeProjectDialog.addEventListener("click", () => projectDialog.close());
        projectDialog.addEventListener("click", (event) => {
            if (event.target === projectDialog) projectDialog.close();
        });
        projectDialog.addEventListener("close", () => {
            if (lastProjectTrigger) lastProjectTrigger.focus();
        });
    }
});
