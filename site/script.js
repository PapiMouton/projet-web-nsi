let theme = localStorage.getItem("theme");

const themeButton = document.getElementById("theme-button");

function init() {

    const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    };

    document.getElementById("date").innerHTML = new Date().toLocaleDateString(undefined, options);

    if (theme == "dark") {
        document.body.classList.toggle("dark-mode");
        themeButton.innerHTML = '☀️ <span>Mode clair</span>';
    }
}


themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");


    if (document.body.classList.contains("dark-mode")) {
        themeButton.innerHTML = '☀️ <span>Mode clair</span>';
        localStorage.setItem("theme", "dark");
    } else {
        themeButton.innerHTML = '🌙 <span>Mode sombre</span>';
        localStorage.setItem("theme", "light");
    }

});