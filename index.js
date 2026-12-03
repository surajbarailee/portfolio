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

// Udemy pile: the sticker says how many courses are listed, so the number never goes stale
document.querySelector(".shelf .count").textContent = document.querySelectorAll(".shelf li").length;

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

// Overtaking: every few seconds a car pulls up behind the one ahead, flashes its lights twice and rockets
// over it: up on a thruster underneath, forward on one at the back, down into the gap ahead. Then the two
// slowly drift into each other's spots. The choreography is CSS (.overtake in index.css); this picks who and
// measures where to tailgate and where to land.
const race = document.querySelector(".race");
const cars = [...race.querySelectorAll(".car")]; // kept in left-to-right order
const spots = cars.map((car) => car.style.getPropertyValue("--left"));
setInterval(() => {
  const busy = race.matches(":hover") || race.querySelector(":focus-visible, .overtake"); // never pull a car from under the pointer
  if (busy || document.documentElement.classList.contains("paused") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const i = Math.floor(Math.random() * (cars.length - 1));
  const [back, front, next] = cars.slice(i, i + 3);
  const [a, b] = [back, front].map((car) => car.getBoundingClientRect()); // jostle included; it freezes for the overtake
  const end = next ? next.getBoundingClientRect().left : race.clientWidth; // the gap ahead runs to here
  const shift = back.offsetLeft - a.left; // viewport x → back's `left`
  back.style.setProperty("--tail", b.left - a.width * 1.15 + shift + "px");
  back.style.setProperty("--land", (b.right + end - a.width) / 2 + shift + "px"); // ponytail: phone gaps are narrower than a car, so there it squeezes in bumper to bumper
  back.style.setProperty("--from", spots[i]);
  front.style.setProperty("--from", spots[i + 1]);
  back.style.setProperty("--left", spots[i + 1]); // swap spots; the keyframes get them there
  front.style.setProperty("--left", spots[i]);
  back.classList.add("overtake");
  front.classList.add("overtaken");
  [cars[i], cars[i + 1]] = [front, back];
  back.onanimationend = (e) => {
    if (e.animationName !== "settle") return; // the last thing to finish, 8s in
    back.classList.remove("overtake");
    front.classList.remove("overtaken");
  };
}, 10000);
