document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("cleobot-widget")) return;

    // стили CleoBot
    const style = document.createElement("style");
    style.textContent = `
        .cleo-trigger {
            position: fixed;
            bottom: 78px;
            right: 20px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: linear-gradient(135deg, #00f2fe, #8a2be2);
            border: 2px solid rgba(255, 255, 255, 0.25);
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 998;
            box-shadow: 0 0 20px rgba(0, 242, 254, 0.5);
            transition: all 0.3s ease;
        }
        .cleo-trigger:hover {
            transform: scale(1.1) rotate(-6deg);
            box-shadow: 0 0 30px rgba(0, 242, 254, 0.85), 0 0 15px rgba(138, 43, 226, 0.7);
        }
        .cleo-badge {
            position: absolute;
            top: -3px;
            right: -3px;
            width: 13px;
            height: 13px;
            background: #2ed573;
            border: 2px solid #0b0d14;
            border-radius: 50%;
        }
        .cleo-window {
            display: none;
            position: fixed;
            bottom: 140px;
            right: 20px;
            width: 340px;
            max-width: calc(100vw - 40px);
            height: 440px;
            background: #131722;
            border: 1px solid rgba(0, 242, 254, 0.45);
            border-radius: 18px;
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.6), 0 0 25px rgba(0, 242, 254, 0.2);
            z-index: 999;
            flex-direction: column;
            overflow: hidden;
            animation: cleoPop 0.25s ease;
        }
        .cleo-window.open { display: flex; }
        @keyframes cleoPop {
            from { opacity: 0; transform: translateY(15px) scale(0.96); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .cleo-header {
            background: linear-gradient(90deg, rgba(0, 242, 254, 0.15), rgba(138, 43, 226, 0.2));
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            padding: 14px 16px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .cleo-title-wrap { display: flex; align-items: center; gap: 10px; }
        .cleo-avatar {
            width: 34px;
            height: 34px;
            border-radius: 10px;
            background: linear-gradient(135deg, #00f2fe, #8a2be2);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            font-weight: 800;
        }
        .cleo-name { font-weight: 700; color: #f0f4f8; font-size: 0.98rem; display: block; }
        .cleo-status { font-size: 0.75rem; color: #2ed573; display: block; }
        .cleo-close {
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.12);
            color: #f0f4f8;
            width: 28px;
            height: 28px;
            border-radius: 8px;
            cursor: pointer;
        }
        .cleo-close:hover { background: #00f2fe; color: #000; }
        .cleo-messages {
            flex: 1;
            padding: 14px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        .cleo-msg {
            max-width: 82%;
            padding: 10px 13px;
            border-radius: 14px;
            font-size: 0.88rem;
            line-height: 1.45;
            word-wrap: break-word;
        }
        .cleo-msg.bot {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(0, 242, 254, 0.2);
            color: #e2e8f0;
            align-self: flex-start;
            border-bottom-left-radius: 4px;
        }
        .cleo-msg.user {
            background: linear-gradient(90deg, #0284c7, #6d28d9);
            color: #fff;
            align-self: flex-end;
            border-bottom-right-radius: 4px;
        }
        .cleo-msg a { color: #38bdf8; font-weight: 600; }
        .cleo-quick {
            padding: 8px 12px;
            display: flex;
            gap: 6px;
            overflow-x: auto;
            border-top: 1px solid rgba(255, 255, 255, 0.06);
            scrollbar-width: none;
        }
        .cleo-quick::-webkit-scrollbar { display: none; }
        .cleo-chip {
            background: rgba(0, 242, 254, 0.1);
            border: 1px solid rgba(0, 242, 254, 0.3);
            color: #7dd3fc;
            padding: 5px 10px;
            border-radius: 12px;
            font-size: 0.78rem;
            white-space: nowrap;
            cursor: pointer;
            transition: 0.2s;
        }
        .cleo-chip:hover { background: #00f2fe; color: #000; }
        .cleo-input-wrap {
            display: flex;
            padding: 10px;
            gap: 8px;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
            background: #0e121b;
        }
        .cleo-input {
            flex: 1;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.14);
            border-radius: 10px;
            padding: 9px 12px;
            color: #fff;
            font-size: 0.88rem;
            outline: none;
        }
        .cleo-input:focus { border-color: #00f2fe; }
        .cleo-send {
            background: linear-gradient(90deg, #00f2fe, #8a2be2);
            border: none;
            color: #fff;
            border-radius: 10px;
            padding: 0 14px;
            font-weight: 700;
            cursor: pointer;
        }
    `;
    document.head.appendChild(style);

    // База знаний CleoBot
    const knowledge = [
        {
            keys: ["привет", "хай", "ку", "здарова", "hello", "hi"],
            answer: "Привет! 👋 Я <b>CleoBot</b> — цифровой помощник Creativer Community. Чем могу помочь?"
        },
        {
            keys: ["лаунчер", "aurora", "аврора", "скачать"],
            answer: "<b>Aurora Launcher</b> — наша безопасная платформа для Minecraft без вирусов! Сейчас лаунчер в разработке. Подробности на странице <a href='aurora.html'>Aurora Launcher</a>."
        },
        {
            keys: ["дискорд", "discord", "дс", "сервер", "ip", "айпи", "майнкрафт"],
            answer: "Вся информация об игровом сервере Minecraft, ивенты и общение проходят в нашем официальном Discord: <a href='https://discord.gg' target='_blank'>Вступить в Discord →</a>"
        },
        {
            keys: ["заявк", "модер", "админ", "набор", "команд"],
            answer: "Посмотреть текущий состав можно в разделе <a href='staff.html'>Команда</a>. А анкета в модераторы находится на странице <a href='apply.html'>Подать заявку</a> (сейчас набор временно закрыт)."
        },
        {
            keys: ["правил", "бан", "мут", "наказан"],
            answer: "Все правила поведения в чатах и голосовых каналах собраны на странице <a href='rules.html'>Правила</a>. Советую ознакомиться!"
        },
        {
            keys: ["креативер", "creativer", "ютуб", "youtube", "тикток", "tiktok"],
            answer: "<b>Creativer</b> (Владислав) — основатель сообщества, ютубер и стример. Все его официальные каналы есть в разделе <a href='socials.html'>Соц сети</a>."
        },
        {
            keys: ["кто ты", "что умеешь", "cleo", "клео"],
            answer: "Я <b>CleoBot</b>! Помогаю игрокам ориентироваться на сайте Creativer Community, подсказываю ссылки, правила и новости проектов."
        }
    ];

    function getBotReply(text) {
        const q = text.toLowerCase();
        for (let item of knowledge) {
            if (item.keys.some(k => q.includes(k))) {
                return item.answer;
            }
        }
        return "Хм, я пока не знаю точного ответа на этот вопрос 🤔 Загляни в раздел <a href='faq.html'>FAQ</a> или спроси ребят в нашем <a href='https://discord.gg' target='_blank'>Discord</a>!";
    }

    // интерфейс чата
    const container = document.createElement("div");
    container.id = "cleobot-widget";
    container.innerHTML = `
        <button class="cleo-trigger" id="cleo-open-btn" title="Чат с CleoBot">
            <span class="cleo-badge"></span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8" y2="16"/><line x1="16" y1="16" x2="16" y2="16"/></svg>
        </button>

        <div class="cleo-window" id="cleo-window">
            <div class="cleo-header">
                <div class="cleo-title-wrap">
                    <div class="cleo-avatar">CB</div>
                    <div>
                        <span class="cleo-name">CleoBot</span>
                        <span class="cleo-status">● В сети</span>
                    </div>
                </div>
                <button class="cleo-close" id="cleo-close-btn">✕</button>
            </div>
            <div class="cleo-messages" id="cleo-messages">
                <div class="cleo-msg bot">Привет! Я <b>CleoBot</b> ✨ Спроси меня про сервер, Discord, правила или Aurora Launcher!</div>
            </div>
            <div class="cleo-quick">
                <span class="cleo-chip" data-q="Что такое Aurora Launcher?">🚀 Лаунчер</span>
                <span class="cleo-chip" data-q="Как попасть на сервер?">⛏️ Сервер</span>
                <span class="cleo-chip" data-q="Как подать заявку?">🛡️ Модерация</span>
                <span class="cleo-chip" data-q="Где ваши соц сети?">📺 Соц сети</span>
            </div>
            <div class="cleo-input-wrap">
                <input type="text" class="cleo-input" id="cleo-input" placeholder="Напиши сообщение..." autocomplete="off">
                <button class="cleo-send" id="cleo-send">➤</button>
            </div>
        </div>
    `;
    document.body.appendChild(container);
    const win = document.getElementById("cleo-window");
    const msgs = document.getElementById("cleo-messages");
    const input = document.getElementById("cleo-input");
    document.getElementById("cleo-open-btn").onclick = () => win.classList.toggle("open");
    document.getElementById("cleo-close-btn").onclick = () => win.classList.remove("open");
    function sendMessage(text) {
        if (!text.trim()) return;
        const userDiv = document.createElement("div");
        userDiv.className = "cleo-msg user";
        userDiv.textContent = text;
        msgs.appendChild(userDiv);
        input.value = "";
        msgs.scrollTop = msgs.scrollHeight;
        const typingDiv = document.createElement("div");
        typingDiv.className = "cleo-msg bot";
        typingDiv.textContent = "CleoBot печатает...";
        msgs.appendChild(typingDiv);
        msgs.scrollTop = msgs.scrollHeight;
        setTimeout(() => {
            typingDiv.innerHTML = getBotReply(text);
            msgs.scrollTop = msgs.scrollHeight;
        }, 550);
    }
    document.getElementById("cleo-send").onclick = () => sendMessage(input.value);
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") sendMessage(input.value);
    });
    document.querySelectorAll(".cleo-chip").forEach(chip => {
        chip.onclick = () => sendMessage(chip.getAttribute("data-q"));
    });
});