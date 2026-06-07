window.onload = function () {
    alert("Welcome to Rosari's Portfolio 🚀");
};


let skills = document.querySelectorAll(".skills li");

skills.forEach(skill => {
    skill.addEventListener("click", function () {
        skill.style.background = "#38bdf8";
        skill.style.color = "#0f172a";
    });
});

function toggleMode() {
    document.body.classList.toggle("dark");
}