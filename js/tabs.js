const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        tabButtons.forEach(function (b) {
            b.classList.remove("active");
        });
        tabPanels.forEach(function (p) {
            p.classList.remove("active");
        });

        button.classList.add("active");
        document.getElementById(button.dataset.tab).classList.add("active");
    });
});