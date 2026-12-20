
/* ==========================================
   SECTION NAVIGATION
   ========================================== */

function showSection(sectionId) {

    const sections = document.querySelectorAll(".section");

    sections.forEach(function(section) {

        section.classList.remove("active");

    });


    const target = document.getElementById(sectionId);

    target.classList.add("active");


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });


    /* Trigger animation again */

    const content = target.querySelector(".content");

    if (content) {

        content.classList.remove("content-reveal");

        void content.offsetWidth;

        content.classList.add("content-reveal");

    }

}


/* ==========================================
   BACKGROUND PARTICLES
   ========================================== */

const particleContainer =
    document.getElementById("particles");


for (let i = 0; i < 40; i++) {

    const particle =
        document.createElement("div");


    particle.classList.add("particle");


    particle.style.left =
        Math.random() * 100 + "%";


    particle.style.top =
        Math.random() * 100 + "%";


    particle.style.animationDuration =
        (6 + Math.random() * 8) + "s";


    particle.style.animationDelay =
        (Math.random() * 5) + "s";


    particleContainer.appendChild(particle);

}


/* ==========================================
   BUTTON RIPPLE EFFECT
   ========================================== */

const buttons =
    document.querySelectorAll("button");


buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        button.classList.add("button-click");

        setTimeout(function() {

            button.classList.remove("button-click");

        }, 500);

    });

});


/* ==========================================
   FINAL HEART EFFECT
   ========================================== */

const heart =
    document.querySelector(".heart");


if (heart) {

    heart.addEventListener("click", function() {

        heart.classList.add("heart-beat");

        setTimeout(function() {

            heart.classList.remove("heart-beat");

        }, 1200);

    });

}



/* ==========================================
   TYPEWRITER EFFECT
   ========================================== */

function typeWriter(element, text, speed = 55) {

    element.textContent = "";

    let index = 0;


    function write() {

        if (index < text.length) {

            element.textContent +=
                text.charAt(index);

            index++;

            setTimeout(write, speed);

        }

    }


    write();

}


/* ==========================================
   START TYPEWRITER
   ========================================== */

window.addEventListener("load", function() {

    const title =
        document.querySelector("#opening h1");


    if (title) {

        typeWriter(
            title,
            "For Rajnik",
            100
        );

    }

});



/* ==========================================
   CHAOS CARD INTERACTION
   ========================================== */

const memoryCards =
    document.querySelectorAll(".memory-card");


memoryCards.forEach(function(card) {

    card.classList.add("collapsed");


    card.addEventListener("click", function() {

        card.classList.toggle("collapsed");

        card.classList.toggle("expanded");

    });

});




/* ==========================================
   CORRELATION COUNTER
   ========================================== */

function animateCorrelation() {

    const element =
        document.getElementById(
            "correlation-number"
        );


    if (!element) return;


    let start = 0;

    const end = 1;

    const duration = 2500;

    const startTime =
        performance.now();


    function update(currentTime) {

        const elapsed =
            currentTime - startTime;


        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        /* Smooth easing */

        const eased =
            1 - Math.pow(
                1 - progress,
                3
            );


        const value =
            start +
            (end - start) *
            eased;


        element.textContent =
            value.toFixed(3);


        if (progress < 1) {

            requestAnimationFrame(update);

        }

    }


    requestAnimationFrame(update);

}


/* ==========================================
   START WHEN STATISTICS SECTION OPENS
   ========================================== */

const originalShowSection =
    window.showSection;


window.showSection =
function(sectionId) {

    originalShowSection(sectionId);


    if (sectionId === "statistics") {

        setTimeout(
            animateCorrelation,
            700
        );

    }

};




function revealFinalMessage() {

    const message =
        document.querySelector(
            ".final-message"
        );


    if (!message) return;


    const text =
        message.innerText.trim();


    message.innerHTML = "";


    const lines =
        text.split("\n");


    lines.forEach(function(line, index) {

        const span =
            document.createElement("span");


        span.textContent =
            line;


        span.style.display =
            "block";


        span.style.opacity =
            "0";


        span.style.transform =
            "translateY(15px)";


        span.style.transition =
            "all 0.8s ease";


        span.style.transitionDelay =
            (index * 0.25) + "s";


        message.appendChild(span);


        setTimeout(function() {

            span.style.opacity = "1";

            span.style.transform =
                "translateY(0)";

        }, 100);

    });

}


const originalShowSection2 =
    window.showSection;


window.showSection =
function(sectionId) {

    originalShowSection2(sectionId);


    if (sectionId === "final") {

        setTimeout(
            revealFinalMessage,
            500
        );

    }

};


/* RAJNIK BIRTHDAY - CONTINUOUS BACKGROUND MUSIC */

(() => {

    let birthdayAudio = null;
    let musicStarted = false;
    let musicStarting = false;

    function initializeBirthdayMusic() {

        if (birthdayAudio) return;

        birthdayAudio = new Audio(
            new URL("assets/birthday_theme.wav", document.baseURI).href
        );

        birthdayAudio.loop = true;
        birthdayAudio.volume = 0.45;
        birthdayAudio.preload = "auto";

        async function startMusic() {

            if (musicStarted || musicStarting) return;

            musicStarting = true;

            try {

                const playback = birthdayAudio.play();

                if (playback !== undefined) {
                    await playback;
                }

                musicStarted = true;

                // Remove fallback listeners only after playback succeeds.
                removeInteractionListeners();

                console.log("Birthday soundtrack started.");

            } catch (error) {

                // Keep listening. A later genuine interaction can retry.
                musicStarted = false;

                console.log(
                    "Waiting for an allowed playback interaction."
                );

            } finally {

                musicStarting = false;

            }
        }

        function handleInteraction() {

            // play() is invoked directly from the user's interaction.
            startMusic();

        }

        function removeInteractionListeners() {

            document.removeEventListener(
                "pointerdown", handleInteraction, true
            );

            document.removeEventListener(
                "touchend", handleInteraction, true
            );

            document.removeEventListener(
                "click", handleInteraction, true
            );

            document.removeEventListener(
                "keydown", handleInteraction, true
            );
        }

        // Register mobile and desktop interaction fallbacks.
        document.addEventListener(
            "pointerdown", handleInteraction, true
        );

        document.addEventListener(
            "touchend", handleInteraction, true
        );

        document.addEventListener(
            "click", handleInteraction, true
        );

        document.addEventListener(
            "keydown", handleInteraction, true
        );

        // First attempt: automatic playback on page load.
        startMusic();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeBirthdayMusic,
            { once: true }
        );

    } else {

        initializeBirthdayMusic();

    }

})();
