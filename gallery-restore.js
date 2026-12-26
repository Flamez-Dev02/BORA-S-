const restoredPhotos = [
  { src: "assets/bora-flowers.jpeg", caption: "First Lecture in 400 Level 🎓", alt: "Bora smiling outdoors" },
  { src: "assets/bora-campus.jpeg", caption: "SIWES Defense — One Chapter Completed ❤️", alt: "Bora outside campus" },
  { src: "assets/bora-cinema.jpeg", caption: "Cinema Hangout 🎬", alt: "Bora at the cinema" },
  { src: "assets/bora-girls.jpeg", caption: "The QZero Gang — Good People, Good Memories 😂", alt: "Bora and friends outside" },
  { src: "assets/bora-pink-outside.jpeg", caption: "Hmmmm", alt: "Bora in pink outdoors" },
  { src: "assets/bora-pink-gate.jpeg", caption: "A Smile for the Whole Day 🥰", alt: "Bora posing by a gate" },
  { src: "assets/new-birthday-1.jpeg", caption: "", alt: "Birthday photograph" },
  { src: "assets/new-birthday-2.jpeg", caption: "", alt: "Birthday photograph" },
  { src: "assets/new-birthday-3.jpeg", caption: "", alt: "Birthday photograph" },
  { src: "assets/new-birthday-4.jpeg", caption: "", alt: "Birthday photograph" }
];

function restorePolaroids() {
  const polaroids = document.getElementById("polaroids");
  if (!polaroids) return;
  polaroids.innerHTML = restoredPhotos.map((photo, index) => `
    <figure class="polaroid polaroid-${index % 4}">
      <img src="${photo.src}" alt="${photo.alt}" loading="lazy">
      <figcaption>${photo.caption}</figcaption>
    </figure>
  `).join("");
}

restorePolaroids();
