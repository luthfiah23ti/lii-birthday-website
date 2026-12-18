
/* =====================================
   LII'S BIRTHDAY WEBSITE
   PASSWORD & NAVIGATION SYSTEM
===================================== */

// PAGE NAVIGATION

const pages = document.querySelectorAll(".page");

function showPage(pageId) {
    pages.forEach(page => {
        page.classList.remove("active");
    });

    const targetPage = document.getElementById(pageId);

    if (targetPage) {
        targetPage.classList.add("active");
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}


// PASSWORD CONFIGURATION

const birthdayPassword = "20122004";

const passwordInput = document.getElementById("password-input");
const passwordButton = document.getElementById("password-button");
const passwordError = document.getElementById("password-error");
const passwordCard = document.querySelector(".password-card");


function checkPassword() {

    const input = passwordInput.value.trim();

    if (input === birthdayPassword) {

        passwordError.textContent = "";

        showPage("welcome-section");

        passwordInput.value = "";

    } else {

        passwordError.textContent =
            "Oops! Wrong date. Try again, birthday girl! ♡";

        passwordCard.classList.remove("shake");

        // Restart animation
        void passwordCard.offsetWidth;

        passwordCard.classList.add("shake");

        passwordInput.value = "";
        passwordInput.focus();
    }
}


// PASSWORD BUTTON

passwordButton.addEventListener("click", checkPassword);


// ENTER KEY SUPPORT

passwordInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        checkPassword();
    }

});


// WELCOME SCREEN

document.getElementById("start-button")
    .addEventListener("click", function () {

        showPage("gift-section");

    });


// GIFT SCREEN

// GIFT BOX SURPRISE

/* =====================================
   MAGICAL GIFT BOX SURPRISE
===================================== */

const giftBox = document.getElementById("gift-box");
const giftContainer = document.getElementById("gift-container");
const giftMessage = document.getElementById("gift-message");
const giftNextButton = document.getElementById("gift-next-button");

let giftOpened = false;

// CREATE CONFETTI


function createConfetti() {

    const colors = [
        "#F3AFCF",
        "#C8B4EE",
        "#AFCFEF",
        "#FFF0B8",
        "#FFFFFF"
    ];

    const shapes = ["●", "✦", "♥", "✧"];

    // Create fullscreen overlay
    const overlay = document.createElement("div");
    overlay.className = "confetti-overlay";

    document.body.appendChild(overlay);

    // Generate 100 confetti pieces
    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("span");

        confetti.className = "gift-confetti";

        confetti.textContent =
            shapes[Math.floor(Math.random() * shapes.length)];

        confetti.style.left = Math.random() * 100 + "%";

        confetti.style.color =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.fontSize =
            (Math.random() * 15 + 10) + "px";

        confetti.style.animationDuration =
            (Math.random() * 2 + 2.5) + "s";

        confetti.style.animationDelay =
            (Math.random() * 0.8) + "s";

        confetti.style.setProperty(
            "--drift",
            (Math.random() * 180 - 90) + "px"
        );

        overlay.appendChild(confetti);
    }

    // Remove overlay after animation
    setTimeout(() => {
        overlay.remove();
    }, 5500);
}


// OPEN THE GIFT

giftBox.addEventListener("click", function () {

    if (giftOpened) return;

    giftOpened = true;

    // Open gift box
    giftBox.classList.add("opened");

    // Reveal surprise
    giftContainer.classList.add("revealed");

    // Change message
    giftMessage.textContent =
        "SURPRISEEE! This little world is made just for you, Lii! ♡";

    giftMessage.classList.add("show");

    // Show confetti
    createConfetti();

    // Show next button after animation
    setTimeout(() => {

        giftNextButton.classList.remove("hidden");

    }, 1800);

});


// CONTINUE TO BIRTHDAY CAKE

giftNextButton.addEventListener("click", function () {

    showPage("birthday-section");

});



// BIRTHDAY SCREEN

const blowCandlesButton = document.getElementById("blow-candles-button");
const birthdayNextButton = document.getElementById("birthday-next-button");
const wishMessage = document.getElementById("wish-message");

const candles = [
    document.getElementById("candle-one"),
    document.getElementById("candle-two"),
    document.getElementById("candle-three")
];

let candlesBlown = false;

if (blowCandlesButton && birthdayNextButton && wishMessage && candles.every(Boolean)) {

    blowCandlesButton.addEventListener("click", function () {

        if (candlesBlown) return;

        candlesBlown = true;

        candles.forEach(function (candle, index) {
            setTimeout(function () {
                candle.classList.add("blown");
            }, index * 500);
        });

        wishMessage.textContent =
            "YAY! May all your wishes come true, Lii! ♡";

        blowCandlesButton.textContent = "Wish Made! ✨";
        blowCandlesButton.disabled = true;

        setTimeout(function () {
            birthdayNextButton.classList.remove("hidden");
        }, 1800);

    });

    birthdayNextButton.addEventListener("click", function () {
        showPage("memories-section");
    });

} else {
    console.error("Birthday elements not found. Please check the HTML IDs.");
}

// MEMORIES SCREEN

document.getElementById("letter-button")
    .addEventListener("click", function () {

        showPage("letter-section");

    });


// LETTER SCREEN


/* =====================================
   BABYMONSTER CINEMATIC INTRO
===================================== */


/* =====================================
   BABYMONSTER CINEMATIC INTRO
   AUTO PLAY LOCAL VIDEO
===================================== */

const monsterButton = document.getElementById("monster-button");
const monsterIntro = document.getElementById("monster-intro");
const monsterVideo = document.getElementById("monster-local-video");

let monsterStarted = false;

monsterButton.addEventListener("click", function () {

    // Navigate to BABYMONSTER page
    showPage("monster-section");

    // Show black cinematic intro
    monsterIntro.classList.remove("hide");

    // Prevent duplicate playback
    if (monsterStarted) return;

    monsterStarted = true;

    // Start video immediately after user clicks
    if (monsterVideo) {

        monsterVideo.currentTime = 0;
        monsterVideo.volume = 1;

        const playPromise = monsterVideo.play();

        if (playPromise !== undefined) {

            playPromise
                .then(function () {

                    console.log(
                        "BABYMONSTER video is playing! ♡"
                    );

                })
                .catch(function (error) {

                    console.error(
                        "Video autoplay failed:",
                        error
                    );

                    monsterStarted = false;

                });

        }

    }

    // Fade out cinematic intro
    setTimeout(function () {

        monsterIntro.classList.add("hide");

    }, 1800);

});





// BABYMONSTER SCREEN

document.getElementById("finish-button")
    .addEventListener("click", function () {

        showPage("final-section");

    });


console.log("Lii's Birthday Website is ready! ♡");


/* =====================================
   SCRAPBOOK PHOTO LIGHTBOX
===================================== */

const scrapbookPhotos = [
    {
        src: "assets/photos/foto-01.jpeg",
        caption: "Little moments, big memories ♡"
    },
    {
        src: "assets/photos/foto-02.jpeg",
        caption: "A little piece of our story ✨"
    },
    {
        src: "assets/photos/foto-03.jpeg",
        caption: "Sweet memories together ♡"
    },
    {
        src: "assets/photos/foto-04.jpeg",
        caption: "One of my favorite moments!"
    },
    {
        src: "assets/photos/foto-05.jpeg",
        caption: "One of our days ♡"
    },
    {
        src: "assets/photos/foto-06.jpeg",
        caption: "Happy little moments!"
    },
    {
        src: "assets/photos/foto-07.jpeg",
        caption: "Forever in my camera roll"
    },
    {
        src: "assets/photos/foto-08.jpeg",
        caption: "My favorite memories ♡"
    },
    {
        src: "assets/photos/foto-09.jpeg",
        caption: "Sweet memories together"
    },
    {
        src: "assets/photos/foto-10.jpeg",
        caption: "Another favorite day!"
    },
    {
        src: "assets/photos/foto-11.jpeg",
        caption: "Captured moments ♡"
    },
    {
        src: "assets/photos/foto-12.jpeg",
        caption: "To many more years together!"
    }
];

const photoLightbox = document.getElementById("photo-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");

const closeLightbox = document.getElementById("close-lightbox");
const previousPhoto = document.getElementById("previous-photo");
const nextPhoto = document.getElementById("next-photo");

let currentPhotoIndex = 0;


// DISPLAY PHOTO

function displayMemoryPhoto(index) {

    currentPhotoIndex =
        (index + scrapbookPhotos.length) % scrapbookPhotos.length;

    const photo = scrapbookPhotos[currentPhotoIndex];

    lightboxImage.src = photo.src;
    lightboxCaption.textContent = photo.caption;

    photoLightbox.classList.add("active");
}


// OPEN PHOTO

document.querySelectorAll("[data-photo]").forEach(function (photoButton) {

    photoButton.addEventListener("click", function () {

        const index = Number(photoButton.dataset.photo);

        displayMemoryPhoto(index);

    });

});


// NEXT PHOTO

nextPhoto.addEventListener("click", function () {

    displayMemoryPhoto(currentPhotoIndex + 1);

});


// PREVIOUS PHOTO

previousPhoto.addEventListener("click", function () {

    displayMemoryPhoto(currentPhotoIndex - 1);

});


// CLOSE LIGHTBOX

function closePhotoLightbox() {

    photoLightbox.classList.remove("active");

}

closeLightbox.addEventListener("click", closePhotoLightbox);


// CLICK OUTSIDE PHOTO TO CLOSE

photoLightbox.addEventListener("click", function (event) {

    if (event.target === photoLightbox) {
        closePhotoLightbox();
    }

});


// KEYBOARD NAVIGATION

document.addEventListener("keydown", function (event) {

    if (!photoLightbox.classList.contains("active")) return;

    if (event.key === "ArrowRight") {
        displayMemoryPhoto(currentPhotoIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        displayMemoryPhoto(currentPhotoIndex - 1);
    }

    if (event.key === "Escape") {
        closePhotoLightbox();
    }

});


// SWIPE PHOTO ON TABLET AND MOBILE

let touchStartX = 0;

photoLightbox.addEventListener("touchstart", function (event) {

    touchStartX = event.changedTouches[0].screenX;

}, { passive: true });


photoLightbox.addEventListener("touchend", function (event) {

    const touchEndX = event.changedTouches[0].screenX;

    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) < 50) return;

    if (difference > 0) {
        displayMemoryPhoto(currentPhotoIndex + 1);
    } else {
        displayMemoryPhoto(currentPhotoIndex - 1);
    }

}, { passive: true });

console.log("Scrapbook memories are ready! ♡");



/* =====================================
   STAGE 8 - OPEN THE BIRTHDAY LETTER
===================================== */

const openLetterButton = document.getElementById("open-letter-button");
const envelopeArea = document.getElementById("envelope-area");
const letterContent = document.getElementById("letter-content");

let letterOpened = false;

openLetterButton.addEventListener("click", function () {

    if (letterOpened) return;

    letterOpened = true;

    // Open envelope
    envelopeArea.classList.add("opened");

    // Change button text
    openLetterButton.textContent = "Your letter is opening... ♡";
    openLetterButton.disabled = true;

    // Reveal letter
    setTimeout(function () {

        letterContent.classList.add("visible");

        // Hide envelope after opening
        envelopeArea.style.transition = "opacity .7s ease";
        envelopeArea.style.opacity = "0";

        setTimeout(function () {
            envelopeArea.style.display = "none";
        }, 700);

    }, 900);

});



/* =====================================
   STAGE 9 - BABYMONSTER MUSIC EASTER EGG
===================================== */

const revealSongButton = document.getElementById("reveal-song-button");
const songReveal = document.getElementById("song-reveal");
const musicLock = document.getElementById("music-lock");

let songUnlocked = false;

revealSongButton.addEventListener("click", function () {

    if (songUnlocked) return;

    songUnlocked = true;

    // Reveal secret song
    songReveal.classList.add("visible");

    // Hide lock message
    musicLock.style.transition = "opacity .4s ease";
    musicLock.style.opacity = "0";

    setTimeout(function () {
        musicLock.style.display = "none";
    }, 400);

    // Change button
    revealSongButton.textContent = "Surprise Unlocked! ♡";
    revealSongButton.disabled = true;

    // Scroll to revealed song
    setTimeout(function () {
        songReveal.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 500);

});


/* =====================================
   FINAL SECTION - FLOATING PHOTO PHYSICS
===================================== */

const finishStage = document.getElementById(
    "finish-photo-stage"
);

// GANTI NAMA FOTO SESUAI FILE MILIKMU

const finishPhotos = [
    // FOTO BABYMONSTER
    "assets/photos/group-01.jpg",
    "assets/photos/group-02.jpg",
    "assets/photos/ruka.jpg",
    "assets/photos/pharita.jpg",
    "assets/photos/asa.jpg",
    "assets/photos/ahyeon.jpg",
    "assets/photos/rami.jpg",
    "assets/photos/rora.jpg",
    "assets/photos/chiquita.jpg",

    // FOTO KENANGAN KAMU
    "assets/photos/foto-01.jpeg",
    "assets/photos/foto-02.jpeg",
    "assets/photos/foto-03.jpeg",
    "assets/photos/foto-04.jpeg",
    "assets/photos/foto-05.jpeg",
    "assets/photos/foto-06.jpeg",
    "assets/photos/foto-07.jpeg",
    "assets/photos/foto-08.jpeg",
    "assets/photos/foto-09.jpeg",
    "assets/photos/foto-10.jpeg",
    "assets/photos/foto-11.jpeg",
    "assets/photos/foto-12.jpeg"
];


let floatingPhotos = [];
let finishAnimationStarted = false;
let finishAnimationFrame = null;

function createFloatingPhotos() {

    if (!finishStage || finishAnimationStarted) return;

    finishAnimationStarted = true;

    finishPhotos.forEach(function (photo, index) {

        const img = document.createElement("img");

        img.src = photo;
        img.className = "finish-floating-photo";
        img.alt = "Our memories";

        const size = Math.random() * 65 + 90;

        img.style.width = size + "px";
        img.style.aspectRatio = "3 / 4";

        img.draggable = false;

        finishStage.appendChild(img);

        const stageWidth = finishStage.clientWidth;
        const stageHeight = finishStage.clientHeight;

        // Different starting positions
        const side = index % 4;

        let x, y;

        if (side === 0) {
            x = -size;
            y = Math.random() * stageHeight;
        } else if (side === 1) {
            x = stageWidth + size;
            y = Math.random() * stageHeight;
        } else if (side === 2) {
            x = Math.random() * stageWidth;
            y = -size;
        } else {
            x = Math.random() * stageWidth;
            y = stageHeight + size;
        }

        const photoData = {

            element: img,

            x: x,
            y: y,

            size: size,

            vx: (Math.random() - 0.5) * 2.5,
            vy: (Math.random() - 0.5) * 2.5,

            rotation: Math.random() * 360,

            rotationSpeed:
                (Math.random() - 0.5) * 1.5

        };

        floatingPhotos.push(photoData);

        // Make photos appear one by one
        setTimeout(function () {
            img.classList.add("visible");
        }, index * 250);

    });

    animateFloatingPhotos();
}


// PHOTO MOVEMENT

function animateFloatingPhotos() {

    if (!finishStage) return;

    const width = finishStage.clientWidth;
    const height = finishStage.clientHeight;

    floatingPhotos.forEach(function (photo) {

        const element = photo.element;

        const photoWidth = photo.size;
        const photoHeight = photo.size * 1.33;

        // Move
        photo.x += photo.vx;
        photo.y += photo.vy;

        // Rotate
        photo.rotation += photo.rotationSpeed;

        // Bounce LEFT and RIGHT
        if (photo.x <= 0) {

            photo.x = 0;
            photo.vx = Math.abs(photo.vx);

        }

        if (photo.x + photoWidth >= width) {

            photo.x = width - photoWidth;
            photo.vx = -Math.abs(photo.vx);

        }

        // Bounce TOP and BOTTOM
        if (photo.y <= 0) {

            photo.y = 0;
            photo.vy = Math.abs(photo.vy);

        }

        if (photo.y + photoHeight >= height) {

            photo.y = height - photoHeight;
            photo.vy = -Math.abs(photo.vy);

        }

        // Apply movement and rotation
        element.style.transform =
            `translate(${photo.x}px, ${photo.y}px)
             rotate(${photo.rotation}deg)`;

    });

    finishAnimationFrame =
        requestAnimationFrame(animateFloatingPhotos);

}


// START WHEN ENTERING FINAL PAGE

document.getElementById("finish-button")
    .addEventListener("click", function () {

        showPage("final-section");

        if (!finishAnimationStarted) {

            setTimeout(function () {

                createFloatingPhotos();

            }, 300);

        }

    });
