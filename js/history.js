document.addEventListener("DOMContentLoaded", function () {
    const carList = document.querySelector("#car-list");
    const searchInput = document.querySelector("#car-search");
    let cars = [];

    function showCars(carArray) {
        carList.innerHTML = "";
        if (carArray.length === 0) {
            carList.innerHTML = "<p>Автомобили не найдены.</p>";
            return;
        }
        carArray.forEach(car => {
            const card = document.createElement("article");
            card.className = "car-card";
            card.innerHTML = `
                <h3>${car.name}</h3>
                <p class="car-year">Год: ${car.year}</p>
                <p>${car.description}</p>
            `;
            carList.appendChild(card);
        });
    }

    if (carList) {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", "data/cars.json", true);
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
                cars = JSON.parse(xhr.responseText);
                showCars(cars);
            }
        };
        xhr.send();
    }

    if (searchInput && carList) {
        searchInput.addEventListener("input", function () {
            const text = searchInput.value.toLowerCase().trim();
            const filtered = cars.filter(car => car.name.toLowerCase().includes(text));
            showCars(filtered);
        });
    }

    const articles = [
        { title: "История создания ГАЗ-21", desc: "Как создавалась легенда советских дорог и её технические особенности." },
        { title: "ГАЗель: рабочий лошадка", desc: "История самого популярного коммерческого автомобиля в стране." },
        { title: "Конструкторское бюро ГАЗ", desc: "Люди и технологии, которые проектировали будущее отечественного автопрома." }
    ];

    const articlesList = document.getElementById("articles-list");
    const articleSearch = document.getElementById("article-search");

    function renderArticles(list) {
        if (!articlesList) return;
        articlesList.innerHTML = "";
        list.forEach(art => {
            const div = document.createElement("div");
            div.className = "article-card";
            div.innerHTML = `<h3>${art.title}</h3><p>${art.desc}</p>`;
            articlesList.appendChild(div);
        });
    }

    renderArticles(articles);

    if (articleSearch) {
        articleSearch.addEventListener("input", (e) => {
            const val = e.target.value.toLowerCase();
            const filtered = articles.filter(a => a.title.toLowerCase().includes(val));
            renderArticles(filtered);
        });
    }
});