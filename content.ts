export {};

interface MemoryContainer {
  date: string;
  style: "envelope" | "gift" | "note" | "scrapbook";
  title: string;
  question: string;
  answer: string;
  memory: string;
  editableNote?: string;
}

interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  date: string;
  category: "beautiful" | "funny" | "together";
  kind?: "image" | "video";
}

interface BoraContent {
  secretCode: string;
  letterTitle: string;
  letter: string[];
  signature: string;
  memories: MemoryContainer[];
  gallery: GalleryPhoto[];
  surprise: GalleryPhoto[];
}

declare global {
  interface Window {
    BoraContent: BoraContent;
  }
}

window.BoraContent = {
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
    {
      date: "July 9th",
      style: "envelope",
      title: "Remember This Morning?",
      question: "Do you remember asking me whether I had started my SIWES?",
      answer: "Nope. 😂",
      memory: "You opened the conversation with a good morning and asked about my SIWES. That little conversation deserves a place in our history."
    },
    {
      date: "July 11th",
      style: "gift",
      title: "A Little Favour…",
      question: "Do you remember the little favour you asked me for?",
      answer: "A ₦5,000 PalmPay transfer.",
      memory: "And I replied that I had sent it. Some conversations are simple, but they still become part of the story."
    },
    {
      date: "July 13th",
      style: "note",
      title: "How Was Your Day?",
      question: "Do you remember telling me how your day went?",
      answer: "You said it was good and that your day went well.",
      memory: "Little updates, ordinary conversations and checking in on each other. Sometimes, those are the things that make a connection meaningful."
    },
    {
      date: "July",
      style: "scrapbook",
      title: "The Conversation We Remember",
      question: "July had its own little conversations, moments and memories.",
      answer: "Some were funny, some were ordinary.",
      memory: "But they all became part of the journey."
    }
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
