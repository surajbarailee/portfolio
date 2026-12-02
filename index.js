// Blob cursor. Blobity already skips touch screens and reduced-motion users;
// this guard only covers its CDN failing to load.
if (typeof Blobity === "function") {
  new Blobity({
    licenseKey: "opensource",
    invert: true, // white blob + difference blend: visible on the paper and on the ink band
    dotColor: getComputedStyle(document.documentElement).getPropertyValue("--accent").trim(),
    size: 20,
    dotSize: 10,
    radius: 6,
    focusableElementsOffsetX: 6,
    focusableElementsOffsetY: 4,
  });
}

// Background logos. Each gets a fixed depth (0 = far, 1 = near): near ones are bigger,
// darker, faster and roll more, which sells the parallax. Every pass re-rolls its height and logo.
const logos = ["python.png", "django.svg", "postgres.png", "js.png", "typescript.png", "vue.svg", "docker.svg", "aws.png", "firebase.svg"];
const sky = document.querySelector(".sky");
for (let i = 0; i < 14; i++) {
  const logo = new Image();
  const depth = Math.random();
  const duration = 36 - depth * 22; // seconds to cross the screen
  logo.alt = "";
  logo.style.cssText = `--size: ${1.5 + depth * 3.5}rem; --spin: ${-(1 + depth)}turn; opacity: ${0.07 + depth * 0.13}; z-index: ${Math.round(depth * 10)};
    animation-duration: ${duration}s; animation-delay: ${-Math.random() * duration}s;`; // negative delay: screen starts populated
  const reroll = () => {
    logo.src = "assets/images/" + logos[Math.floor(Math.random() * logos.length)];
    logo.style.top = Math.random() * 92 + "%";
  };
  logo.addEventListener("animationiteration", reroll);
  reroll();
  sky.append(logo);
}

// The rope's flutter is SVG animation, which CSS can't pause: handle it here.
const rope = document.querySelector(".rope");
if (matchMedia("(prefers-reduced-motion: reduce)").matches) rope.pauseAnimations();

const motion = document.querySelector(".motion");
motion.addEventListener("click", () => {
  const paused = document.documentElement.classList.toggle("paused");
  motion.textContent = paused ? "Play motion" : "Pause motion";
  if (paused) rope.pauseAnimations();
  else rope.unpauseAnimations();
});

// Overtaking: every few seconds a car leapfrogs the one ahead and they swap places for good.
// The legs, arms and leap are CSS (.overtake in index.css); this only picks who and moves them.
const race = document.querySelector(".race");
const cars = [...race.querySelectorAll(".car")]; // kept in left-to-right order
const spots = cars.map((car) => car.style.getPropertyValue("--left"));
setInterval(() => {
  const busy = race.matches(":hover") || race.querySelector(":focus-visible, .overtake"); // never pull a car from under the pointer
  if (busy || document.documentElement.classList.contains("paused") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const i = Math.floor(Math.random() * (cars.length - 1));
  const [back, front] = [cars[i], cars[i + 1]];
  [cars[i], cars[i + 1]] = [front, back];
  back.style.setProperty("--left", spots[i + 1]);
  front.style.setProperty("--left", spots[i]);
  back.classList.add("overtake");
  front.classList.add("overtaken");
  back.addEventListener("animationend", () => {
    back.classList.remove("overtake");
    front.classList.remove("overtaken");
  }, { once: true });
}, 4000);
