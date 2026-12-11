
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", function () {
    document.getElementById("worlds").scrollIntoView({
        behavior: "smooth"
    });
});
