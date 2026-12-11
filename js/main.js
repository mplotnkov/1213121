document.addEventListener("DOMContentLoaded", function () {
    const h1 = document.querySelector("h1");
    if (h1) console.log("Заголовок страницы:", h1.textContent);

    if (typeof AOS !== "undefined") AOS.init({ duration: 1000, once: true });
    const yearElement = document.querySelector(".current-year");
    if (yearElement) yearElement.textContent = new Date().getFullYear();

    const navigationLinks = document.querySelectorAll(".navigation a");
    let currentPage = window.location.pathname.split("/").pop() || "index.html";
    navigationLinks.forEach(link => {
        if (link.getAttribute("href") === currentPage) link.classList.add("active");
    });

    const menuButton = document.querySelector(".menu-button");
    const navigation = document.querySelector(".navigation");
    if (menuButton && navigation) {
        menuButton.addEventListener("click", () => navigation.classList.toggle("open"));
    }

    const timeBtn = document.getElementById("time-btn");
    if (timeBtn) {
        timeBtn.addEventListener("click", () => {
            alert("Текущее время: " + new Date().toLocaleString());
        });
    }

    const geoInfo = document.getElementById("geo-info");
    if (geoInfo && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                geoInfo.textContent = `Вы находитесь: широта ${position.coords.latitude.toFixed(4)}, долгота ${position.coords.longitude.toFixed(4)}`;
            },
            () => { geoInfo.textContent = "Геолокация недоступна."; }
        );
    }
});