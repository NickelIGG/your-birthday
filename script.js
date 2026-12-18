
/* =================================
   MUSIC BUTTON
================================= */

const soundButton = document.getElementById("soundButton");
const birthdayMusic = document.getElementById("birthdayMusic");

let musicPlaying = false;

soundButton.addEventListener("click", () => {

    if (musicPlaying) {

        birthdayMusic.pause();
        soundButton.textContent = "🔇";
        musicPlaying = false;

    } else {

        birthdayMusic.play()
            .then(() => {
                soundButton.textContent = "🔊";
                musicPlaying = true;
            })
            .catch(error => {
                console.log("Не удалось запустить музыку:", error);
            });

    }

});


/* =================================
   MEMORY PHOTOS
================================= */

const memoryCards = document.querySelectorAll(".memory-card");

const memoryOverlay = document.getElementById("memoryOverlay");

const openedPhoto = document.getElementById("openedPhoto");

const openedWish = document.getElementById("openedWish");

const closeMemory = document.getElementById("closeMemory");


/* Открываем воспоминание */

memoryCards.forEach(card => {

    card.addEventListener("click", () => {

        const photo = card.querySelector("img");

        // Берём фотографию из выбранной карточки
        openedPhoto.src = photo.src;

        // Берём пожелание из data-wish
        openedWish.textContent = card.dataset.wish;

        memoryOverlay.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


/* Закрываем воспоминание */

function hideMemory() {

    memoryOverlay.classList.remove("active");

    document.body.style.overflow = "";

}


/* Кнопка закрытия */

closeMemory.addEventListener("click", hideMemory);


/* Закрытие при нажатии за пределами карточки */

memoryOverlay.addEventListener("click", (event) => {

    if (event.target === memoryOverlay) {
        hideMemory();
    }

});


/* Закрытие клавишей Escape */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        hideMemory();
    }

});
/* ===== BIRTHDAY CONFETTI ===== */

window.addEventListener("load", () => {

    const layer = document.getElementById("confettiLayer");

    if (!layer) return;

    const colors = [
        "#FFD76A",
        "#FFF0C2",
        "#E8A64B",
        "#D9E8A2",
        "#F5C6A5"
    ];

    // Создаём 45 частиц конфетти
    for (let i = 0; i < 45; i++) {

        const particle = document.createElement("span");

        particle.classList.add("confetti");

        const angle = Math.random() * Math.PI * 2;
        const distance = 70 + Math.random() * 140;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        particle.style.setProperty("--move-x", `${x}px`);
        particle.style.setProperty("--move-y", `${y}px`);

        particle.style.setProperty(
            "--rotation",
            `${Math.random() * 720 - 360}deg`
        );

        particle.style.setProperty(
            "--color",
            colors[Math.floor(Math.random() * colors.length)]
        );

        particle.style.animationDelay = `${Math.random() * 0.25}s`;

        layer.appendChild(particle);

    }

    // Удаляем частицы после анимации
    setTimeout(() => {
        layer.innerHTML = "";
    }, 2500);

});
/* ===== SNOW AND STARS ===== */

const winterEffects = document.getElementById("winterEffects");

if (winterEffects) {

    // Создаём снежинки
    for (let i = 0; i < 35; i++) {

        const snow = document.createElement("span");

        snow.classList.add("snowflake");
        snow.textContent = "❄";

        snow.style.left = `${Math.random() * 100}%`;
        snow.style.fontSize = `${6 + Math.random() * 10}px`;
        snow.style.animationDuration = `${6 + Math.random() * 10}s`;
        snow.style.animationDelay = `${Math.random() * -12}s`;

        winterEffects.appendChild(snow);
    }

    // Создаём мерцающие звёзды
    for (let i = 0; i < 18; i++) {

        const star = document.createElement("span");

        star.classList.add("star");
        star.textContent = "✦";

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.animationDelay = `${Math.random() * 3}s`;

        winterEffects.appendChild(star);
    }
}