document.addEventListener("DOMContentLoaded", function () {
    if (!document.querySelector(".winter-garland")) {
        const garland = document.createElement("div");
        garland.className = "winter-garland";
        const bulbCount = Math.floor(window.innerWidth / 45);
        for (let i = 0; i < bulbCount; i++) {
            const bulb = document.createElement("div");
            bulb.className = "garland-bulb";
            garland.appendChild(bulb);
        }
        document.body.appendChild(garland);
    }

    if (!document.querySelector('meta[name="viewport"]')) {
        const meta = document.createElement("meta");
        meta.name = "viewport";
        meta.content = "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no";
        document.head.appendChild(meta);
    }

const isHomePage = window.location.pathname.endsWith("index.html") || window.location.pathname === "/" || window.location.pathname.endsWith("/");
    const mainContent = document.querySelector(".main-content");
    if (isHomePage && mainContent && !document.querySelector(".winter-banner-card")) {
        const greeting = document.createElement("div");
        greeting.className = "winter-banner-card";
        greeting.innerHTML = `
            <h3>🎄 С наступающим Новым 2027 годом и Рождеством! ❄️</h3>
            <p>Команда <strong>Creativer Community</strong> поздравляет вас с зимними праздниками!</p>
        `;
        mainContent.insertBefore(greeting, mainContent.firstChild);
    }

    const canvas = document.createElement("canvas");
    canvas.id = "winter-snow-canvas";
    canvas.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:98;";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const flakes = Array.from({ length: 75 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 3 + 1.5,
        speedY: Math.random() * 1.3 + 0.6,
        speedX: Math.random() * 0.6 - 0.3
    }));

    let snowEnabled = localStorage.getItem("winter_snow") !== "off";
    canvas.style.display = snowEnabled ? "block" : "none";

    function animateSnow() {
        if (snowEnabled) {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = "rgba(224, 242, 254, 0.85)";
            ctx.beginPath();
            for (let f of flakes) {
                ctx.moveTo(f.x, f.y);
                ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                f.y += f.speedY;
                f.x += f.speedX;
                if (f.y > height) {
                    f.y = -5;
                    f.x = Math.random() * width;
                }
            }
            ctx.fill();
        }
        requestAnimationFrame(animateSnow);
    }
    animateSnow();

    const toggleBtn = document.createElement("button");
    toggleBtn.className = "snow-toggle-btn" + (snowEnabled ? "" : " snow-off");
    toggleBtn.innerHTML = "❄️";
    toggleBtn.title = snowEnabled ? "Выключить снег" : "Включить снег";

    toggleBtn.onclick = function () {
        snowEnabled = !snowEnabled;
        canvas.style.display = snowEnabled ? "block" : "none";
        toggleBtn.classList.toggle("snow-off", !snowEnabled);
        toggleBtn.title = snowEnabled ? "Выключить снег" : "Включить снег";
        localStorage.setItem("winter_snow", snowEnabled ? "on" : "off");
    };

    const banner = document.querySelector(".banner");
    if (banner) {
        banner.appendChild(toggleBtn);
    } else {
        document.body.appendChild(toggleBtn);
    }

const siteNews = [
        {
            date: "Декабрь 2026",
            title: "❄️ Зимнее обновление сайта!",
            text: "Добавили новогоднюю атмосферу: падающий снег, гирлянду и праздничное оформление к 2027 году."
        },
        {
            date: "Обновление v1.4",
            title: "🛡️ Новый раздел «Команда»",
            text: "Теперь на сайте можно посмотреть актуальный состав администрации, кураторов, модераторов и хелперов."
        }
    ];

    const header = document.querySelector("header");
    const logo = header ? header.querySelector(".logo") : null;
    if (header && logo && !document.querySelector(".news-nav-btn")) {
        const leftWrap = document.createElement("div");
        leftWrap.className = "header-left";
        header.insertBefore(leftWrap, logo);
        leftWrap.appendChild(logo);

        const newsBtn = document.createElement("button");
        newsBtn.className = "news-nav-btn";
        newsBtn.innerHTML = `<span class="news-dot"></span> Новости`;
        leftWrap.appendChild(newsBtn);

        const modal = document.createElement("div");
        modal.className = "news-modal-overlay";
        modal.innerHTML = `
            <div class="news-modal-box">
                <div class="news-modal-header">
                    <h3>📰 Новости проекта</h3>
                    <button class="news-modal-close">✕</button>
                </div>
                <div class="news-list">
                    ${siteNews.map(n => `
                        <div class="news-item">
                            <span class="news-date">${n.date}</span>
                            <h4>${n.title}</h4>
                            <p>${n.text}</p>
                        </div>
                    `).join("")}
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        newsBtn.onclick = () => modal.classList.add("show");
        modal.querySelector(".news-modal-close").onclick = () => modal.classList.remove("show");
        modal.onclick = (e) => { if (e.target === modal) modal.classList.remove("show"); };
    }

const bannerCard = document.querySelector(".winter-banner-card");
    if (bannerCard && !document.getElementById("ny-timer-wrap")) {
        const timerWrap = document.createElement("div");
        timerWrap.id = "ny-timer-wrap";
        bannerCard.appendChild(timerWrap);

        const targetDate = new Date("2027-01-01T00:00:00+03:00").getTime();

        function updateTimer() {
            const now = Date.now();
            const diff = targetDate - now;

            if (diff <= 0) {
                timerWrap.innerHTML = `<div class="ny-done-msg">🎉 С Новым 2027 годом! Ура! 🥂</div>`;
                clearInterval(timerInterval);
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((diff / (1000 * 60)) % 60);
            const seconds = Math.floor((diff / 1000) % 60);

            const pad = (n) => String(n).padStart(2, "0");

            timerWrap.innerHTML = `
                <div class="ny-timer">
                    <div class="ny-timer-box"><span class="ny-timer-num">${pad(days)}</span><span class="ny-timer-label">Дней</span></div>
                    <div class="ny-timer-box"><span class="ny-timer-num">${pad(hours)}</span><span class="ny-timer-label">Часов</span></div>
                    <div class="ny-timer-box"><span class="ny-timer-num">${pad(minutes)}</span><span class="ny-timer-label">Минут</span></div>
                    <div class="ny-timer-box"><span class="ny-timer-num">${pad(seconds)}</span><span class="ny-timer-label">Секунд</span></div>
                </div>
            `;
        }

        updateTimer();
        const timerInterval = setInterval(updateTimer, 1000);
    }
});