document.documentElement.classList.add("js");

const scentData = {
  spice: {
    name: "Spice",
    description: "Warm and bold with a magnetic edge for evenings that deserve presence.",
    mood: "Mood: Confident",
    style: "Style: Intense",
    image: "./1000377410.jpg",
    alt: "Dark and warm perfume styling for the Spice signature scent"
  },
  zen: {
    name: "Zen",
    description: "Fresh citrus-lavender balance that feels calm, focused, and effortlessly elegant.",
    mood: "Mood: Balanced",
    style: "Style: Refined",
    image: "./1000377409.jpg",
    alt: "Mini perfume atomizer set representing the Zen signature scent"
  },
  aurora: {
    name: "Aurora",
    description: "Soft floral glow with airy sweetness, designed for graceful daywear.",
    mood: "Mood: Radiant",
    style: "Style: Soft Floral",
    image: "./1000377411.jpg",
    alt: "Floral pastel perfume setup for the Aurora signature scent"
  }
};

const tabs = Array.from(document.querySelectorAll(".scent-tab"));
const scentName = document.getElementById("scentName");
const scentDescription = document.getElementById("scentDescription");
const scentMood = document.getElementById("scentMood");
const scentStyle = document.getElementById("scentStyle");
const scentImage = document.getElementById("scentImage");
const cursorOrb = document.querySelector(".cursor-orb");
const heroVisual = document.querySelector(".hero-visual");
const parallaxFrames = Array.from(document.querySelectorAll(".frame[data-depth]"));
const supportsFinePointer = window.matchMedia("(pointer: fine)").matches;

function setScent(name) {
  const scent = scentData[name];
  if (!scent) {
    return;
  }

  scentName.textContent = scent.name;
  scentDescription.textContent = scent.description;
  scentMood.textContent = scent.mood;
  scentStyle.textContent = scent.style;
  scentImage.src = scent.image;
  scentImage.alt = scent.alt;

  tabs.forEach((tab) => {
    const isActive = tab.dataset.scent === name;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => setScent(tab.dataset.scent));
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18
    }
  );

  document.querySelectorAll(".reveal").forEach((section) => {
    revealObserver.observe(section);
  });
} else {
  document.querySelectorAll(".reveal").forEach((section) => {
    section.classList.add("is-visible");
  });
}

if (supportsFinePointer && cursorOrb) {
  window.addEventListener("pointermove", (event) => {
    cursorOrb.style.left = `${event.clientX}px`;
    cursorOrb.style.top = `${event.clientY}px`;
    cursorOrb.style.opacity = "1";
  });

  window.addEventListener("pointerleave", () => {
    cursorOrb.style.opacity = "0";
  });
}

if (supportsFinePointer && heroVisual && parallaxFrames.length > 0) {
  heroVisual.addEventListener("pointermove", (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    parallaxFrames.forEach((frame) => {
      const depth = Number(frame.dataset.depth) || 1;
      const base = frame.dataset.base || "";
      const offsetX = x * 24 * depth;
      const offsetY = y * 18 * depth;
      frame.style.transform = `${base} translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0)`;
    });
  });

  heroVisual.addEventListener("pointerleave", () => {
    parallaxFrames.forEach((frame) => {
      frame.style.transform = frame.dataset.base || "";
    });
  });
}

setScent("spice");
