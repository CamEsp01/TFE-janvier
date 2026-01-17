'use strict';

let isModalOpen = false;

gsap.registerPlugin(ScrollTrigger);

// Burger Menu

const burger = document.getElementById('burger');
const menu = document.getElementById('menuList');

if (burger && menu) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('open');
        menu.classList.toggle('active');
    });
}

// LENIS + SCROLLTRIGGER

if (typeof Lenis !== "undefined" && typeof gsap !== "undefined") {
    window.lenis = new Lenis({ duration: 1.2 });

    if (typeof ScrollTrigger !== "undefined" && ScrollTrigger.update) {
        window.lenis.on("scroll", ScrollTrigger.update);
    }

    gsap.ticker.add((time) => {
        if (!window.lenis) return;
        if (isModalOpen) return;
        window.lenis.raf(time * 1000);
    });
}

const frames = Array.from(document.querySelectorAll('.especes__frame'));
const wall = document.querySelector('.especes__wall');

const modal = document.getElementById('speModal');
const modalDialog = modal?.querySelector('.speModal__dialog');
if (modalDialog) modalDialog.setAttribute('data-lenis-prevent', '');
const titleText = document.getElementById('speModalTitleText');
const modalBody = document.getElementById('speModalBody');
const modalImg = document.getElementById('speModalImg');

const menuOverlay = document.getElementById('menuOverlay');

// DATA

const ESPECES_CONTENT = {
    loups: {
        title: "Loups-garous",
        img: "assets/images/LoupsModale.webp",
        imgAlt: "Portrait d'un loup-garou",
        body: [
            "Les loups-garous sont apparus à partir de la saison 2, porteurs d’un gène qui ne s’active qu’après avoir tué un être humain. Une fois ce gène déclenché, ils deviennent des loups-garous à vie et sont condamnés à se transformer à chaque pleine lune. Ces transformations sont extrêmement douloureuses, car leurs os se brisent un à un pour leur permettre de prendre leur forme animale. Malgré cette malédiction, ils possèdent une grande force et leurs morsures sont mortelles pour les vampires."
        ]
    },

    hybrides: {
        title: "Hybrides",
        img: "assets/images/HybrideModale.webp",
        imgAlt: "Portrait d'un hybride",
        body: [
            "Les hybrides sont des créatures rares, issues de la fusion entre un vampire et un loup-garou. Ils possèdent les capacités des deux espèces, combinant la force et la rapidité des vampires avec la puissance et l’instinct des loups-garous. Contrairement à ces derniers, ils ne sont pas affectés par la pleine lune et peuvent contrôler leur transformation. Cependant, leur nature instable les rend souvent redoutables, et leur création nécessite un rituel particulier, ce qui explique leur extrême rareté."
        ]
    },

    sorciers: {
        title: "Sorciers",
        img: "assets/images/SorcierModale.webp",
        imgAlt: "Portrait d'un sorcier",
        body: [
            "Les sorciers sont des êtres humains dotés de pouvoirs magiques transmis par le sang. Ils puisent leur magie dans la nature et l’équilibre du monde, utilisant des sorts, des rituels et des incantations pour influencer leur environnement. Leur pouvoir peut être immense, mais il a toujours un prix, car un usage excessif de la magie peut les affaiblir ou les mettre en danger. Bien qu’ils soient mortels, les sorciers jouent un rôle essentiel dans l’équilibre entre les différentes créatures surnaturelles."
        ]
    },

    doppelgangers: {
        title: "Doppelgängers",
        img: "assets/images/DoppelgangerModale.webp",
        imgAlt: "Portrait d'un doppelgänger",
        body: [
            "Les doppelgängers sont des doubles humains identiques, liés par une ancienne malédiction. Ils apparaissent à différentes époques, se ressemblant trait pour trait sans jamais se connaître. Leur existence est étroitement liée à l’équilibre surnaturel, et leur sang possède un pouvoir unique, souvent utilisé dans des rituels puissants. Bien qu’ils mènent une vie normale en apparence, les doppelgängers sont constamment attirés par le surnaturel, comme s’ils ne pouvaient jamais vraiment y échapper."
        ]
    },

    chasseurs: {
        title: "Chasseurs",
        img: "assets/images/ChasseurModale.webp",
        imgAlt: "Portrait d'un chasseur",
        body: [
            "Les chasseurs sont des humains entraînés pour traquer et éliminer les créatures surnaturelles. Transmise de génération en génération ou acquise par l’entraînement, leur mission est souvent dictée par un profond désir de vengeance ou de justice. Ils maîtrisent différentes armes capables de tuer vampires, loups-garous ou autres créatures, et n’hésitent pas à risquer leur vie pour accomplir leur devoir. Malgré leur absence de pouvoirs surnaturels, leur détermination et leur savoir font d’eux des adversaires redoutables."
        ]
    },

    vampires: {
        title: "Vampires",
        img: "assets/images/VampireModale.webp",
        imgAlt: "Portrait d'un vampire",
        body: [
            "Les vampires existent depuis des siècles et naissent à la suite d’une transformation, lorsqu’un humain boit le sang d’un vampire avant de mourir. Une fois transformés, ils deviennent immortels et cessent de vieillir, tout en développant des capacités surnaturelles comme la force, la vitesse ou encore la capacité de guérir rapidement. Ils ont cependant besoin de sang pour survivre et sont très sensibles au soleil, qui peut les affaiblir ou les tuer. Malgré leur immortalité, ils restent vulnérables à certaines choses, notamment les morsures de loups-garous, qui leur sont mortelles."
        ]
    }
};

const toggleNoScroll = (shouldLock) => {
    document.documentElement.classList.toggle('noScroll', shouldLock);
    document.body.classList.toggle('noScroll', shouldLock);
};

// ANIMATION GSAP 

if (frames.length && wall) {
    gsap.from(frames, {
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: wall,
            start: 'top 70%'
        }
    });

    frames.forEach((el, i) => {
        gsap.to(el, {
            y: `+=${i % 2 === 0 ? 8 : 12}`,
            duration: 2.6 + i * 0.08,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1
        });
    });
}

frames.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;

        const dx = (e.clientX - cx) / (r.width / 2);
        const dy = (e.clientY - cy) / (r.height / 2);

        gsap.to(card, {
            rotateY: dx * 18,
            rotateX: -dy * 18,
            scale: 1.05,
            z: 40,
            transformPerspective: 1200,
            duration: 0.2,
            ease: 'power3.out'
        });
    });

    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            z: 0,
            duration: 0.4,
            ease: 'power3.out'
        });
    });
});

// MODALE

let lastFocusedEl = null;
let modalImgReqId = 0;

function openModal(key) {
    if (!modal) return;

    const data = ESPECES_CONTENT[key];
    if (!data) return;

    lastFocusedEl = document.activeElement;

    titleText.classList.add('is-loading');
    modalBody.classList.add('is-loading');
    modalImg.classList.add('is-loading');

    titleText.textContent = '';
    modalBody.innerHTML = '';

    titleText.textContent = data.title;
    modalBody.innerHTML = data.body.map(p => `<p>${p}</p>`).join('');

    modal.classList.add('speModal--open');
    modal.setAttribute('aria-hidden', 'false');
    toggleNoScroll(true);

    isModalOpen = true;
    if (window.lenis) window.lenis.stop();

    gsap.killTweensOf(modalImg);

    modalImg.classList.add('is-loading');
    modalImg.alt = data.imgAlt || data.title;

    const reqId = ++modalImgReqId;

    const wantedSrc = data.img;
    const img = new Image();
    img.decoding = "async";
    img.src = wantedSrc;

    img.onload = () => {
        if (reqId !== modalImgReqId) return;

        modalImg.src = wantedSrc;
        modalImg.alt = data.imgAlt || data.title;

        modalImg.classList.remove('is-loading');
        titleText.classList.remove('is-loading');
        modalBody.classList.remove('is-loading');

        gsap.fromTo(modalImg, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out" });
    };

    img.onerror = () => {
        if (reqId !== modalImgReqId) return;

        titleText.classList.remove('is-loading');
        modalBody.classList.remove('is-loading');
        modalImg.classList.remove('is-loading');
    };

    const backBtn = modal.querySelector('.speModal__back');
    backBtn?.focus();
}

function closeModal() {
    if (!modal) return;

    modal.classList.remove('speModal--open');
    modal.setAttribute('aria-hidden', 'true');

    toggleNoScroll(false);

    isModalOpen = false;
    if (window.lenis) window.lenis.start();

    lastFocusedEl?.focus();
}

document.addEventListener('click', (e) => {
    const closeBtn = e.target.closest("[data-close='true']");
    if (closeBtn && modal?.classList.contains('speModal--open')) {
        closeModal();
        return;
    }

    const frame = e.target.closest('.especes__frame[data-espece]');
    if (!frame) return;

    e.preventDefault();

    const especeKey = frame.dataset.espece;
    openModal(especeKey);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('speModal--open')) {
        closeModal();
    }
});

modal.addEventListener("click", (e) => {
    if (e.target.matches("[data-close='true']")) closeModal();
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("speModal--open")) {
        closeModal();
    }
});