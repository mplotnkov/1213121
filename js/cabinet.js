document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.querySelector("#contact-form");
    const formStatus = document.querySelector("#form-status");
    const nameInput = document.querySelector("#user-name");
    const messageInput = document.querySelector("#user-message");
    const greetingBlock = document.querySelector("#greeting-block");

    const savedData = localStorage.getItem("gazUser");
    if (savedData) {
        const data = JSON.parse(savedData);
        if (greetingBlock) {
            greetingBlock.style.display = "block";
            greetingBlock.textContent = `Добрый день, ${data.name}!`;
        }
        if (nameInput) nameInput.value = data.name;
        if (messageInput) messageInput.value = data.text;
    }

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const userName = nameInput.value.trim();
            const userMessage = messageInput.value.trim();

            if (userName === "" || userMessage === "") {
                formStatus.textContent = "Заполните имя и отзыв.";
                return;
            }

            const data = { name: userName, text: userMessage };
            localStorage.setItem("gazUser", JSON.stringify(data));

            contactForm.style.display = "none"; 
            if (greetingBlock) {
                greetingBlock.style.display = "block";
                greetingBlock.textContent = `Добрый день, ${userName}! Сообщение успешно сохранено.`;
            }
        });
    }

    setupMediaControls("site-video", "video-controls");
    setupMediaControls("site-audio", "audio-controls");
});

function setupMediaControls(mediaId, controlsContainerId) {
    const media = document.getElementById(mediaId);
    const container = document.getElementById(controlsContainerId);
    if (!media || !container) return;

    container.innerHTML = `
        <button class="media-btn" onclick="document.getElementById('${mediaId}').play()">Запустить</button>
        <button class="media-btn" onclick="document.getElementById('${mediaId}').pause()">Пауза</button>
        <button class="media-btn" onclick="skipMedia('${mediaId}', 15)">+15 сек</button>
        <button class="media-btn" onclick="skipMedia('${mediaId}', -15)">-15 сек</button>
    `;
}

function skipMedia(id, seconds) {
    const media = document.getElementById(id);
    if (media) media.currentTime += seconds;
}