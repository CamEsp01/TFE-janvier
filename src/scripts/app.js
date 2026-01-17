'use strict';

// BURGER MENU

const burger = document.getElementById('burger');
const menu = document.getElementById('menuList');

if (burger && menu) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('open');
        menu.classList.toggle('active');
        document.body.classList.toggle("menu-open");
    });
}

// LENIS + SCROLLTRIGGER

if (typeof Lenis !== "undefined" && typeof gsap !== "undefined") {
    window.lenis = new Lenis({ duration: 1.2 });

    if (typeof ScrollTrigger !== "undefined" && ScrollTrigger.update) {
        window.lenis.on("scroll", ScrollTrigger.update);
    }

    gsap.ticker.add((time) => {
        window.lenis.raf(time * 1000);
    });
}

const arrow = document.querySelector(".arrow");
const intro = document.querySelector("#intro");

if (arrow && intro) {
    arrow.addEventListener("click", (e) => {
        e.preventDefault();

        if (window.lenis) {
            window.lenis.scrollTo(intro, {
                duration: 1.2,
                offset: 0,
            });
        } else {
            intro.scrollIntoView({ behavior: "smooth" });
        }
    });
}

if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

// ANIMATION GSAP 

function initHomeGsap() {

    if (typeof gsap === "undefined") return;

    gsap.registerPlugin();

    const lines = document.querySelectorAll(".title__line, .title__middle");
    const goldWord = document.querySelector(".title--big .gold");

    gsap.from(lines, {
        opacity: 0,
        y: 80,
        duration: 1,
        stagger: 0.35,
        ease: "back.out(1.7)"
    });

    if (goldWord) {
        gsap.fromTo(
            goldWord,
            { textShadow: "0 0 0px rgba(230,194,139,0)" },
            {
                textShadow: "0 0 18px rgba(230,194,139,0.6)",
                duration: 1.4,
                delay: 1,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            }
        );
    }
}

if (document.body.classList.contains("page--home")) {
    initHomeGsap();
}





