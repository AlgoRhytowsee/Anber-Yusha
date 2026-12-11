
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

async function toggleMusic() {

    if (music.paused) {
        try {
            await music.play();
            musicBtn.innerHTML = "♫ Turn off music";
        } catch (error) {
            alert("গানটি চালু করা যায়নি। আবার চেষ্টা করো।");
        }
    } else {
        music.pause();
        musicBtn.innerHTML = "♫ গান চালাও";
    }
}

// Floating hearts

const hearts = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 18) + "px";
    heart.style.animationDuration = (7 + Math.random() * 7) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 15000);
}

setInterval(createHeart, 1000);
