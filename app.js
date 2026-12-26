"use strict";
const content = window.BoraContent || {
    secretCode: "BORA",
    letterTitle: "",
    letter: [
        "Bora,\n\nHappy Birthday once again! 💗💗",
        "I know I could have just sent you an ordinary birthday message, but I wanted to do something a little different.\n\nSomething you could open, explore, smile at and hopefully remember.",
        "I’ve known you for quite some time now, and when I look back, I realise that there are quite a number of memories attached to this journey.",
        "We’ve had our conversations, our laughter, our random moments, our busy schedules and those times when life had its own way of keeping everybody occupied.",
        "I genuinely appreciate you.",
        "Your personality, your smile, your humour, your ambition and the little things that make you who you are.",
        "I admire how you’ve continued to stand strong through the different ups and downs, especially during your internship in Ibadan.",
        "Not every experience was easy, but you kept going. I hope you never forget how much strength that takes.",
        "I also hope you keep believing in yourself and everything you’re capable of achieving.",
        "And to my future Senior Developer, I cannot wait to see the amazing things you will accomplish.",
        "One thing you should also know is that being my twin comes with unlimited teasing, occasional disturbance and absolutely no guarantee of peace. 😂",
        "But beyond all the jokes, I genuinely want to see you happy, successful and surrounded by beautiful things.",
        "Thank you for the memories, the conversations and the little moments.",
        "May this new chapter bring you more happiness, growth, opportunities and reasons to smile.",
        "Happy Birthday, Bora.\n\nKeep being amazing."
    ],
    signature: "DANIEL 🥰",
    memories: [
        { date: "July 9th", style: "envelope", title: "Remember This Morning?", question: "Do you remember asking me whether I had started my SIWES?", answer: "Nope. 😂", memory: "You opened the conversation with a good morning and asked about my SIWES. That little conversation deserves a place in our history." },
        { date: "July 11th", style: "gift", title: "A Little Favour…", question: "Do you remember the little favour you asked me for?", answer: "A ₦5,000 PalmPay transfer.", memory: "And I replied that I had sent it. Some conversations are simple, but they still become part of the story." },
        { date: "July 13th", style: "note", title: "How Was Your Day?", question: "Do you remember telling me how your day went?", answer: "You said it was good and that your day went well.", memory: "Little updates, ordinary conversations and checking in on each other. Sometimes, those are the things that make a connection meaningful." },
        { date: "July", style: "scrapbook", title: "The Conversation We Remember", question: "July had its own little conversations, moments and memories.", answer: "Some were funny, some were ordinary.", memory: "But they all became part of the journey." }
    ],
    gallery: [
        { src: "assets/bora-flowers.jpeg", alt: "Bora smiling outdoors", caption: "First Lecture in 400 Level 🎓", date: "A beautiful moment", category: "beautiful", kind: "image" },
        { src: "assets/bora-campus.jpeg", alt: "Bora outside campus", caption: "SIWES Defense — One Chapter Completed ❤️", date: "Campus memory", category: "beautiful", kind: "image" },
        { src: "assets/bora-cinema.jpeg", alt: "Bora at the cinema", caption: "Cinema Hangout 🎬", date: "Cinema outing", category: "funny", kind: "image" },
        { src: "assets/bora-girls.jpeg", alt: "Bora and friends outside", caption: "The QZero Gang — Good People, Good Memories 😂", date: "With the girls", category: "together", kind: "image" },
        { src: "assets/bora-pink-outside.jpeg", alt: "Bora in pink outdoors", caption: "Hmmmm", date: "Out and about", category: "beautiful", kind: "image" },
        { src: "assets/bora-pink-gate.jpeg", alt: "Bora posing by a gate", caption: "A Smile for the Whole Day 🥰", date: "A little pose", category: "beautiful", kind: "image" },
        { src: "assets/new-birthday-1.jpeg", alt: "Birthday photograph", caption: "", date: "", category: "beautiful", kind: "image" },
        { src: "assets/new-birthday-2.jpeg", alt: "Birthday photograph", caption: "", date: "", category: "beautiful", kind: "image" },
        { src: "assets/new-birthday-3.jpeg", alt: "Birthday photograph", caption: "", date: "", category: "beautiful", kind: "image" },
        { src: "assets/new-birthday-4.jpeg", alt: "Birthday photograph", caption: "", date: "", category: "beautiful", kind: "image" },
        { src: "assets/new-birthday-memory.mp4", alt: "Birthday video memory", caption: "", date: "", category: "funny", kind: "video" }
    ],
    surprise: [
        { src: "assets/bora-pink-outside.jpeg", alt: "Bora in pink outdoors", caption: "One more reason to smile.", date: "Favourite moment", category: "beautiful" },
        { src: "assets/bora-pink-gate.jpeg", alt: "Bora by a gate", caption: "Still the main character.", date: "Favourite moment", category: "beautiful" }
    ]
};
const roach = document.querySelector(".cute-roach");
const cockroachCard = document.querySelector(".cockroach-card");
if (cockroachCard) {
    cockroachCard.addEventListener("pointermove", (event) => {
        if (!roach || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
        const pointer = event;
        const card = pointer.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = (pointer.clientX - rect.left) / rect.width - 0.5;
        const y = (pointer.clientY - rect.top) / rect.height - 0.5;
        roach.style.animation = "none";
        roach.style.translate = `${x * 10}px ${y * 8}px`;
    });
    cockroachCard.addEventListener("pointerleave", () => {
        if (!roach)
            return;
        roach.style.translate = "";
        roach.style.animation = "";
    });
}
function renderMemoryContainers() {
    const holder = document.getElementById("memory-containers");
    if (!holder)
        return;
    holder.innerHTML = content.memories.map((memory, index) => `
    <article class="memory-container ${memory.style}" tabindex="0" role="button" aria-expanded="false">
      <div class="container-front">
        <span class="container-date">${memory.date}</span>
        <h3>${memory.title}</h3>
        <p>${memory.question}</p>
        <span class="open-memory">Open <b>↗</b></span>
      </div>
      <div class="container-reveal">
        <button type="button" class="close-memory" aria-label="Close memory">×</button>
        <span class="memory-number">0${index + 1}</span>
        <p class="memory-answer">${memory.answer}</p>
        <p>${memory.memory}</p>
      </div>
    </article>
  `).join("");
    holder.querySelectorAll(".memory-container").forEach((container) => {
        const open = () => {
            holder.querySelectorAll(".memory-container").forEach((item) => item.classList.remove("open"));
            container.classList.add("open");
            container.setAttribute("aria-expanded", "true");
        };
        container.addEventListener("click", (event) => {
            if (!event.target.closest(".close-memory"))
                open();
        });
        container.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ")
                open();
        });
        container.querySelector(".close-memory")?.addEventListener("click", (event) => {
            event.stopPropagation();
            container.classList.remove("open");
            container.setAttribute("aria-expanded", "false");
        });
    });
}
renderMemoryContainers();
const openSecretButton = document.getElementById("open-secret");
const secretIntro = document.getElementById("secret-intro");
const passcodePanel = document.getElementById("passcode-panel");
const letter = document.getElementById("handwritten-letter");
const lockedOut = document.getElementById("locked-out");
const passcodeForm = document.getElementById("passcode-form");
const passcodeInput = document.getElementById("passcode");
const attemptsElement = document.getElementById("attempts");
const errorElement = document.getElementById("passcode-error");
const photoSurprise = document.getElementById("photo-surprise");
let attempts = Number(sessionStorage.getItem("boraAttempts") ?? "10");
if (attempts < 0 || attempts > 10)
    attempts = 10;
function updateAttempts() {
    attemptsElement.textContent = `${attempts} attempt${attempts === 1 ? "" : "s"} remaining`;
    sessionStorage.setItem("boraAttempts", String(attempts));
}
function showPasscode() {
    if (attempts <= 0) {
        secretIntro.hidden = true;
        passcodePanel.hidden = true;
        lockedOut.hidden = false;
        return;
    }
    secretIntro.hidden = true;
    passcodePanel.hidden = false;
    lockedOut.hidden = true;
    letter.hidden = true;
    passcodeInput.focus();
    updateAttempts();
}
openSecretButton.addEventListener("click", showPasscode);
document.getElementById("back-secret")?.addEventListener("click", () => {
    passcodePanel.hidden = true;
    secretIntro.hidden = false;
});
function renderLetter() {
    const letterContent = document.getElementById("letter-content");
    if (!letterContent)
        return;
    letterContent.innerHTML = `
    ${content.letterTitle ? `<h2>${content.letterTitle}</h2>` : ""}
    ${content.letter.map((paragraph) => `<p>${paragraph.replace(/\n/g, "<br>")}</p>`).join("")}
  `;
    const signature = document.getElementById("letter-signature");
    if (signature)
        signature.textContent = content.signature;
}
renderLetter();
passcodeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (attempts <= 0)
        return;
    const entered = passcodeInput.value.trim().toUpperCase();
    if (entered === content.secretCode.toUpperCase()) {
        errorElement.textContent = "";
        passcodePanel.classList.add("unlocking");
        const envelope = document.querySelector(".envelope-locked");
        envelope?.classList.add("opening");
        window.setTimeout(() => {
            passcodePanel.hidden = true;
            letter.hidden = false;
            passcodePanel.classList.remove("unlocking");
            letter.classList.add("revealed");
            photoSurprise.hidden = false;
            renderSurprise();
            letter.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 650);
        return;
    }
    attempts -= 1;
    updateAttempts();
    passcodeInput.select();
    if (attempts === 0) {
        window.setTimeout(() => {
            passcodePanel.hidden = true;
            lockedOut.hidden = false;
            lockedOut.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 250);
    }
    else {
        errorElement.textContent = "Not quite, little detective. Try again 😔";
    }
});
document.getElementById("try-later")?.addEventListener("click", () => {
    attempts = 10;
    updateAttempts();
    lockedOut.hidden = true;
    secretIntro.hidden = false;
    passcodeInput.value = "";
    errorElement.textContent = "";
});
function renderGallery() {
    const holder = document.getElementById("birthday-gallery");
    if (!holder)
        return;
    holder.innerHTML = content.gallery.map((photo, index) => `
    <button class="gallery-photo" type="button" data-category="${photo.category}" data-index="${index}" aria-label="${photo.kind === "video" ? "Play birthday video" : "Open photograph"}">
      ${photo.kind === "video"
        ? `<video src="${photo.src}" controls playsinline preload="metadata" aria-label="${photo.alt}"></video>`
        : `<img src="${photo.src}" alt="${photo.alt}" loading="lazy">`}
      <span class="gallery-photo-info">
        <b>${photo.caption}</b>
        <small>${photo.date}</small>
      </span>
    </button>
  `).join("");
    holder.querySelectorAll(".gallery-photo").forEach((button) => {
        button.addEventListener("click", (event) => {
            const index = Number(button.dataset.index);
            if (content.gallery[index].kind !== "video")
                openLightbox(index);
        });
    });
    document.querySelectorAll(".gallery-filters button").forEach((filterButton) => {
        filterButton.addEventListener("click", () => {
            document.querySelectorAll(".gallery-filters button").forEach((button) => button.classList.remove("active"));
            filterButton.classList.add("active");
            const filter = filterButton.dataset.filter;
            holder.querySelectorAll(".gallery-photo").forEach((photo) => {
                photo.hidden = filter !== "all" && photo.dataset.category !== filter;
            });
        });
    });
    const polaroids = document.getElementById("polaroids");
    if (polaroids) {
        polaroids.innerHTML = content.gallery
            .map((photo, index) => ({ photo, index }))
            .filter(({ photo }) => photo.kind !== "video")
            .map(({ photo, index }, polaroidIndex) => `
      <figure class="polaroid polaroid-${polaroidIndex % 4}" data-index="${index}">
        <img src="${photo.src}" alt="${photo.alt}" loading="lazy">
        <figcaption>${photo.caption}</figcaption>
      </figure>
    `).join("");
        polaroids.querySelectorAll(".polaroid").forEach((polaroid) => {
            polaroid.addEventListener("click", () => openLightbox(Number(polaroid.dataset.index)));
        });
    }
}
renderGallery();
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDate = document.getElementById("lightbox-date");
let lightboxIndex = 0;
function openLightbox(index) {
    lightboxIndex = index;
    updateLightbox();
    if (!lightbox.open)
        lightbox.showModal();
}
function updateLightbox() {
    const photo = content.gallery[lightboxIndex];
    if (!photo)
        return;
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;
    lightboxTitle.textContent = photo.caption;
    lightboxDate.textContent = photo.date;
}
document.getElementById("lightbox-close")?.addEventListener("click", () => lightbox.close());
document.getElementById("lightbox-prev")?.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex - 1 + content.gallery.length) % content.gallery.length;
    updateLightbox();
});
document.getElementById("lightbox-next")?.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex + 1) % content.gallery.length;
    updateLightbox();
});
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox)
        lightbox.close();
});
document.addEventListener("keydown", (event) => {
    if (!lightbox.open)
        return;
    if (event.key === "ArrowLeft")
        document.getElementById("lightbox-prev")?.click();
    if (event.key === "ArrowRight")
        document.getElementById("lightbox-next")?.click();
});
const surpriseGallery = document.getElementById("surprise-gallery");
const surpriseCarousel = document.getElementById("surprise-carousel");
let surpriseIndex = 0;
let surpriseTimer = 0;
function renderSurprise() {
    surpriseCarousel.innerHTML = content.surprise.map((photo, index) => `
    <figure class="surprise-slide ${index === 0 ? "active" : ""}">
      <img src="${photo.src}" alt="${photo.alt}">
      <figcaption>${photo.caption}</figcaption>
    </figure>
  `).join("");
    window.clearInterval(surpriseTimer);
    if (content.surprise.length > 1) {
        surpriseTimer = window.setInterval(() => {
            const slides = surpriseCarousel.querySelectorAll(".surprise-slide");
            slides[surpriseIndex]?.classList.remove("active");
            surpriseIndex = (surpriseIndex + 1) % slides.length;
            slides[surpriseIndex]?.classList.add("active");
        }, 3500);
    }
}
