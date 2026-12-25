(() => {
  "use strict";

  // The page is always in one of these states (data-state on #app):
  //   closed -> open -> alarm -> revealed -> closed (next door)

  const listed = (window.CREW_CONFIG && window.CREW_CONFIG.doors) || [];
  const DOOR_COLORS = ["#c8323c", "#6f8fae", "#e39a1f", "#23909b", "#e0672f"];
  const CONFETTI = ["⚓", "🐟", "🦆", "🐙", "🦀"];
  const ALARM_MS = 1300;
  const SLAM_MS = 420;

  const $ = (id) => document.getElementById(id);
  const app = $("app");
  const door = $("door");
  const photo = $("photo");
  const link = $("link");
  const next = $("btn-next");
  const soundBtn = $("btn-sound");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let doors = [];
  let index = 0;
  let soundOn = true;
  let audio = null;

  const rand = (min, max) => min + Math.random() * (max - min);
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, reducedMotion.matches ? 0 : ms));

  function say(title, subtitle) {
    $("title").textContent = title;
    $("subtitle").textContent = subtitle;
  }

  /* ---------- sound ---------- */

  function wakeAudio() {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === "suspended") audio.resume();
    } catch (err) {
      audio = null;
    }
  }

  // Glide one oscillator through a list of pitches, spread evenly over `length`.
  function glide(pitches, { type = "triangle", delay = 0, length = 0.3, volume = 0.15, filter = 0 } = {}) {
    if (!soundOn || !audio) return;
    const t = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(pitches[0], t);
    pitches.slice(1).forEach((f, i) => {
      osc.frequency.exponentialRampToValueAtTime(f, t + (length * (i + 1)) / (pitches.length - 1));
    });
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.exponentialRampToValueAtTime(volume, t + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, t + length);
    if (filter) {
      const band = audio.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = filter;
      osc.connect(band).connect(gain);
    } else {
      osc.connect(gain);
    }
    gain.connect(audio.destination);
    osc.start(t);
    osc.stop(t + length + 0.02);
  }

  const sounds = {
    creak: () => glide([70, 130, 90, 190, 120, 260], { type: "sawtooth", length: 0.8, filter: 900, volume: 0.3 }),
    // Bosun's whistle: someone is being piped aboard.
    whistle: () => glide([1100, 1100, 1900, 1900, 1900, 1150], { type: "sine", delay: 0.7, length: 0.9, volume: 0.1 }),
    // "Ah-OOO-gah", twice.
    alarm: () => [0, 0.65].forEach((delay) =>
      glide([170, 420, 420, 190], { type: "sawtooth", delay, length: 0.6, filter: 700, volume: 0.4 })),
    launch: () => {
      glide([900, 110], { length: 0.35, volume: 0.25 });
      glide([1250, 1240], { type: "sine", delay: 0.5, length: 1.1, volume: 0.15 });
    },
    slam: () => glide([140, 35], { type: "square", length: 0.25, volume: 0.25 }),
  };

  /* ---------- the four moments ---------- */

  function showDoor() {
    const sailor = doors[index];
    app.dataset.state = "closed";
    app.style.setProperty("--door", DOOR_COLORS[index % DOOR_COLORS.length]);

    $("sign").textContent = sailor.sign;
    $("photo-img").src = sailor.src;
    $("photo-name").textContent = sailor.name;
    photo.setAttribute("aria-label", `Photo of ${sailor.name}. Click it.`);
    $("link-text").textContent = sailor.link;
    link.href = sailor.url;
    link.hidden = true;
    $("confetti").replaceChildren();

    door.setAttribute("aria-label", `Open the hatch. The sign says: ${sailor.sign}`);
    door.disabled = false;
    photo.disabled = true;
    say("Do not open this hatch", `Hatch ${index + 1} of ${doors.length}. That's an order.`);
  }

  function openDoor() {
    if (app.dataset.state !== "closed") return;
    wakeAudio();
    app.dataset.state = "open";
    door.disabled = true;
    photo.disabled = false;
    photo.focus({ preventScroll: true });
    say(`${doors[index].name} on deck!`, "Salute the photo. Do NOT poke the photo.");
    sounds.creak();
    sounds.whistle();
  }

  async function pokePhoto() {
    if (app.dataset.state !== "open") return;
    app.dataset.state = "alarm";
    say("You poked the photo", "AWOOOGA! AWOOOGA! Battle stations!");
    sounds.alarm();
    await wait(ALARM_MS);

    app.dataset.state = "revealed";
    photo.disabled = true;
    link.hidden = false;
    link.focus({ preventScroll: true });
    say("Link torpedo away!", doors[index].says);
    next.textContent = index === doors.length - 1 ? "Set sail again. Learn nothing." : "Seal it. Next hatch.";
    sounds.launch();
    confetti();
  }

  async function slamDoor() {
    if (app.dataset.state !== "revealed") return;
    app.dataset.state = "closed";
    link.hidden = true;
    sounds.slam();
    // Swap the sailor only once the door hides it.
    await wait(SLAM_MS);
    index = (index + 1) % doors.length;
    showDoor();
    door.focus({ preventScroll: true });
  }

  function confetti() {
    if (reducedMotion.matches) return;
    for (let i = 0; i < 36; i++) {
      const bit = document.createElement("i");
      bit.textContent = CONFETTI[i % CONFETTI.length];
      bit.style.left = rand(0, 100) + "%";
      bit.style.fontSize = rand(18, 38) + "px";
      bit.style.animationDelay = rand(0, 0.7) + "s";
      bit.style.animationDuration = rand(1.8, 3.4) + "s";
      bit.style.setProperty("--drift", rand(-80, 80) + "px");
      $("confetti").append(bit);
    }
  }

  /* ---------- setup ---------- */

  // The door watches you.
  window.addEventListener("pointermove", (e) => {
    if (app.dataset.state !== "closed") return;
    for (const eye of document.querySelectorAll(".eye")) {
      const box = eye.getBoundingClientRect();
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height / 2);
      const reach = Math.min(1, Math.hypot(dx, dy) / 80) * box.width * 0.22;
      const angle = Math.atan2(dy, dx);
      eye.firstElementChild.style.translate = `${Math.cos(angle) * reach}px ${Math.sin(angle) * reach}px`;
    }
  });

  door.addEventListener("click", openDoor);
  photo.addEventListener("click", pokePhoto);
  next.addEventListener("click", slamDoor);
  soundBtn.addEventListener("click", () => {
    soundOn = !soundOn;
    soundBtn.setAttribute("aria-pressed", String(soundOn));
  });

  // Load every photo up front so a missing file drops that door instead of
  // leaving someone staring at an empty frame.
  function loadDoor(sailor) {
    const src = "crew/" + encodeURI(sailor.photo);
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ ...sailor, src });
      img.onerror = () => {
        console.warn("Could not load crew picture:", src);
        resolve(null);
      };
      img.src = src;
    });
  }

  Promise.all(listed.map(loadDoor)).then((loaded) => {
    doors = loaded.filter(Boolean);
    if (doors.length) showDoor();
    else say("Man overboard", "No photos found. Add some to the crew folder and list them in crew/crew.js.");
  });
})();
