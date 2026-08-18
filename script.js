const opening = document.getElementById("opening");
const startBtn = document.getElementById("startBtn");

const music = document.getElementById("birthdayMusic");
const musicBtn = document.getElementById("musicBtn");

const envelope = document.getElementById("envelope");
const openLetter = document.getElementById("openLetter");
const finalLetter = document.getElementById("finalLetter");


// ==========================================
// START SURPRISE
// ==========================================

startBtn.addEventListener("click", () => {

    // Start music
    music.play()
        .then(() => {
            musicBtn.classList.add("show");
        })
        .catch(() => {
            console.log("Music could not autoplay.");
            musicBtn.classList.add("show");
        });


    // Hide opening
    opening.classList.add("hide");


    // Start floating hearts
    startHearts();

});


// ==========================================
// MUSIC BUTTON
// ==========================================

musicBtn.addEventListener("click", () => {

    if (music.paused) {

        music.play();

        musicBtn.innerHTML = "♪";

    } else {

        music.pause();

        musicBtn.innerHTML = "🔇";

    }

});


// ==========================================
// ENVELOPE
// ==========================================

openLetter.addEventListener("click", () => {

    envelope.classList.toggle("open");

    if (envelope.classList.contains("open")) {

        openLetter.innerHTML = "❤️ Our Letter";

        setTimeout(() => {

            finalLetter.classList.add("show");

            finalLetter.scrollIntoView({
                behavior: "smooth"
            });

        }, 900);

    }

});


// ==========================================
// FLOATING HEARTS
// ==========================================

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart-float";

    heart.innerHTML = "♥";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (10 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    heart.style.opacity =
        0.3 + Math.random() * 0.5;

    document.body.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, 10000);

}


function startHearts() {

    setInterval(() => {

        createHeart();

    }, 1200);

}