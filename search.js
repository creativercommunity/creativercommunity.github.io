var страницы = [
    { url: "index.html", название: "Главная", ключи: "главная креатив сайт информация видео" },
    { url: "about.html", название: "О нём", ключи: "креатив владислав ютубер kogama minecraft roblox стример" },
    { url: "socials.html", название: "Соц сети", ключи: "youtube tiktok discord соцсети подписаться" },
    { url: "faq.html", название: "FAQ", ключи: "вопросы ответы faq сервер minecraft как попасть" },
    { url: "rules.html", название: "Правила", ключи: "правила дискорд сервер бан мут спам рейд" },
    { url: "apply.html", название: "Заявка на модератора", ключи: "заявка модератор форма подать" }
];

function открыть_поиск() {
    var окно = document.getElementById("search-overlay");
    окно.classList.add("show");
    document.getElementById("search-input").focus();
}

function закрыть_поиск() {
    var окно = document.getElementById("search-overlay");
    окно.classList.remove("show");
    document.getElementById("search-input").value = "";
    document.getElementById("search-results").innerHTML = "";
}

function искать() {
    var запрос = document.getElementById("search-input").value.toLowerCase().trim();
    var результаты = document.getElementById("search-results");

    if (запрос === "") {
        результаты.innerHTML = "";
        return;
    }

    var найдено = [];

    for (var i = 0; i < страницы.length; i++) {
        var стр = страницы[i];
        if (стр.название.toLowerCase().indexOf(запрос) !== -1 || стр.ключи.indexOf(запрос) !== -1) {
            найдено.push(стр);
        }
    }

    if (найдено.length === 0) {
        результаты.innerHTML = "<div class='no-result'>Ничего не найдено</div>";
        return;
    }

    результаты.innerHTML = "";

    for (var j = 0; j < найдено.length; j++) {
        var ссылка = document.createElement("a");
        ссылка.href = найдено[j].url;
        ссылка.className = "search-result";
        ссылка.textContent = найдено[j].название;
        результаты.appendChild(ссылка);
    }
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        закрыть_поиск();
    }
});