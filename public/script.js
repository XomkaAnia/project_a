let themeBtn = document.getElementById("themeBtn");
if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark");
        localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "")
    });
}

window.addEventListener("load", function () {
    let theme = localStorage.getItem("theme");
    if (theme == "dark") {
        document.body.classList.add("dark");
    };
});