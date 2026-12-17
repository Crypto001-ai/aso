import "@fontsource-variable/bodoni-moda/standard.css";
import "@fontsource-variable/bodoni-moda/standard-italic.css";
import "./fonts.css";
import "./styles.css";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { mountWax } from "./wax.js";

gsap.registerPlugin(ScrollTrigger);
gsap.ticker.lagSmoothing(0);

const root = document.documentElement;
const params = new URLSearchParams(location.search);
const capture = params.has("capture");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (capture) root.classList.add("capture");

const ambient = [];
let lenis = null;
let intro = null;
let scrollStarted = false;

function fitWordmark() {
  const el = document.querySelector(".wordmark");
  if (!el) return;
  const target = window.innerWidth * 0.9;
  const maxH = window.innerHeight * (window.innerWidth < 900 ? 0.34 : 0.46);
  let lo = 64;
  let hi = Math.max(120, window.innerWidth * 0.42);
  for (let i = 0; i < 14; i += 1) {
    const mid = (lo + hi) / 2;
    el.style.fontSize = `${mid}px`;
    if (el.scrollWidth > target) hi = mid;
    else lo = mid;
  }
  el.style.fontSize = `${lo}px`;
  const box = el.getBoundingClientRect();
  if (box.height > maxH && box.height > 0) {
    el.style.fontSize = `${lo * (maxH / box.height)}px`;
  }
  const mark = document.querySelector(".mark");
  const line = document.querySelector(".hairline");
  const faces = el.querySelectorAll(".glyph.face");
  if (mark && line && faces.length) {
    const markBox = mark.getBoundingClientRect();
    let bottom = 0;
    faces.forEach((face) => {
      bottom = Math.max(bottom, face.getBoundingClientRect().bottom);
    });
    line.style.top = `${bottom - markBox.top + 18}px`;
  }
}

function letterboxShift() {
  const mark = document.querySelector(".mark");
  if (!mark) return 42;
  const gap = Math.min(mark.getBoundingClientRect().height + 78, window.innerHeight * 0.7);
  const curtain = window.innerHeight * 0.52;
  const edge = (window.innerHeight - gap) / 2;
  const move = curtain - edge;
  return Math.max(18, Math.min(70, (move / curtain) * 100));
}

function startScroll() {
  root.classList.remove("is-intro");
  if (scrollStarted) return;
  scrollStarted = true;
  if (lenis) lenis.start();
}

function updateProgress() {
  const bar = document.querySelector(".scroll-progress");
  if (!bar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? window.scrollY / max : 0;
  bar.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
}

function sectionTop(sel) {
  const el = document.querySelector(sel);
  if (!el) return 0;
  return el.getBoundingClientRect().top + window.scrollY;
}

function setupAmbient() {
  document.querySelectorAll(".wax").forEach((el, i) => {
    const tween = gsap.to(el, {
      x: -180,
      duration: 22,
      ease: "none",
      repeat: -1,
      paused: true,
    });
    tween.__shift = (i * 3.1) % 22;
    tween.time(tween.__shift);
    if (!capture && !reduce) tween.play();
    if (capture) ambient.push(tween);
  });

  const track = document.querySelector(".marquee-track");
  if (track) {
    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 28,
      ease: "none",
      repeat: -1,
      paused: true,
    });
    tween.__shift = 0;
    if (!capture && !reduce) tween.play();
    if (capture) ambient.push(tween);
  }
}

function setupIntro() {
  const shift = letterboxShift();
  gsap.set(".ch .glyph", { clipPath: "inset(0% 0% 100% 0%)" });
  gsap.set(".hero-bottom", { autoAlpha: 0, y: 24 });
  gsap.set(".nav", { autoAlpha: 0, y: -10 });
  gsap.set(".scroll-progress", { autoAlpha: 0 });
  gsap.set(".hairline", { scaleX: 0 });

  intro = gsap.timeline({ paused: true });
  intro.to(".curtain-top", { yPercent: -shift, duration: 0.72, ease: "power3.out" }, 0.08);
  intro.to(".curtain-bottom", { yPercent: shift, duration: 0.72, ease: "power3.out" }, 0.08);
  intro.to(
    ".ch .glyph",
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.9,
      ease: "power4.out",
      stagger: (i) => Math.floor(i / 2) * 0.11,
    },
    0.28,
  );
  intro.to(".hairline", { scaleX: 1, duration: 0.75, ease: "power3.inOut" }, 0.85);
  intro.to(".curtain-top", { yPercent: -110, duration: 1.05, ease: "power4.inOut" }, 1.85);
  intro.to(".curtain-bottom", { yPercent: 110, duration: 1.05, ease: "power4.inOut" }, 1.85);
  intro.to(".nav", { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out" }, 2.3);
  intro.to(".hero-bottom", { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" }, 2.35);
  intro.to(".scroll-progress", { autoAlpha: 1, duration: 0.35 }, 2.45);

  if (reduce) {
    intro.progress(1);
    gsap.set(".curtain-top, .curtain-bottom", { autoAlpha: 0 });
    startScroll();
    return;
  }

  if (capture) {
    intro.pause(0);
    root.classList.add("is-intro");
    return;
  }

  root.classList.add("is-intro");
  intro.eventCallback("onComplete", startScroll);
  intro.play(0);
}

function setupScroll() {
  if (reduce) return;

  gsap.to(".mark", {
    y: () => -Math.min(140, window.innerHeight * 0.14),
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });

  gsap.to(".ch", {
    x: (i) => (i - 1) * Math.min(70, window.innerWidth * 0.035),
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });

  gsap.to(".hero-bridge", {
    y: () => Math.min(110, window.innerHeight * 0.12),
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });

  gsap.to(".watermark", {
    y: 90,
    ease: "none",
    scrollTrigger: { trigger: ".essay", start: "top bottom", end: "bottom top", scrub: true },
  });

  gsap.fromTo(
    ".swatch",
    { clipPath: "inset(100% 0% 0% 0%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      ease: "none",
      stagger: 0.06,
      scrollTrigger: { trigger: ".palette", start: "top 72%", end: "top 28%", scrub: true },
    },
  );

  gsap.fromTo(
    ".collection-head .kicker, .collection-title, .collection-deck",
    { y: 36, autoAlpha: 0 },
    {
      y: 0,
      autoAlpha: 1,
      ease: "none",
      stagger: 0.04,
      scrollTrigger: { trigger: ".collection-head", start: "top 75%", end: "top 45%", scrub: true },
    },
  );

  gsap.utils.toArray(".look").forEach((look) => {
    gsap.fromTo(
      look.querySelectorAll(".garment, .look-copy > *"),
      { y: 36, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        ease: "none",
        stagger: 0.035,
        scrollTrigger: { trigger: look, start: "top 80%", end: "top 50%", scrub: true },
      },
    );
  });

  gsap.fromTo(
    ".rooms li",
    { y: 28, autoAlpha: 0 },
    {
      y: 0,
      autoAlpha: 1,
      ease: "none",
      stagger: 0.05,
      scrollTrigger: { trigger: ".rooms", start: "top 80%", end: "top 50%", scrub: true },
    },
  );

  const deck = document.querySelector(".bridge-deck");
  if (deck && typeof deck.getTotalLength === "function") {
    const length = deck.getTotalLength();
    gsap.set(deck, { strokeDasharray: length, strokeDashoffset: length });
    gsap.to(deck, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: { trigger: "#flagship", start: "top 78%", end: "top 42%", scrub: true },
    });
  }

  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px)", () => {
    const lines = gsap.utils.toArray(".manifesto-line");
    ScrollTrigger.create({
      id: "manifesto",
      trigger: "#manifesto",
      start: "top top",
      end: "+=170%",
      pin: true,
      scrub: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        const index = Math.min(lines.length - 1, Math.floor(self.progress * lines.length));
        lines.forEach((line, i) => line.classList.toggle("is-on", i === index));
      },
    });

    const track = document.querySelector(".runway-track");
    gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: "none",
      scrollTrigger: {
        id: "runway",
        trigger: "#runway",
        start: "top top",
        end: () => `+=${Math.max(0, track.scrollWidth - window.innerWidth)}`,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => updateRunwayCount(self.progress),
      },
    });
  });
}

function updateRunwayCount(progress) {
  const track = document.querySelector(".runway-track");
  const label = document.querySelector("#runway-count");
  if (!track || !label) return;
  const panels = track.children.length;
  const index = Math.min(panels - 1, Math.floor(progress * panels * 0.9999));
  label.textContent = `${String(index + 1).padStart(2, "0")} / ${String(panels).padStart(2, "0")}`;
}

function setupCursor() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!fine || reduce || capture) return;
  const cursor = document.querySelector(".cursor");
  const dot = cursor.querySelector(".cursor-dot");
  const ring = cursor.querySelector(".cursor-ring");
  root.classList.add("has-cursor");
  let x = window.innerWidth * 0.62;
  let y = window.innerHeight * 0.4;
  let rx = x;
  let ry = y;
  window.addEventListener(
    "pointermove",
    (event) => {
      x = event.clientX;
      y = event.clientY;
      cursor.classList.add("is-on");
    },
    { passive: true },
  );
  document.addEventListener("pointerover", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    cursor.classList.toggle("is-hidden", Boolean(target && target.closest("input, textarea")));
    cursor.classList.toggle("is-hot", Boolean(target && target.closest("a, button")));
  });
  gsap.ticker.add(() => {
    rx += (x - rx) * 0.18;
    ry += (y - ry) * 0.18;
    dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
  });
}

function setupChrome() {
  const index = document.querySelector("#index");
  const openBtn = document.querySelector(".nav-index");
  const closeBtn = document.querySelector(".index-close");
  let lockedOverflow = "";

  const lock = (on) => {
    if (lenis) {
      if (on) lenis.stop();
      else if (scrollStarted) lenis.start();
      return;
    }
    if (on) {
      lockedOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = lockedOverflow;
    }
  };

  const closeIndex = () => {
    index.classList.remove("is-open");
    openBtn.setAttribute("aria-expanded", "false");
    lock(false);
    window.setTimeout(() => {
      if (!index.classList.contains("is-open")) index.hidden = true;
    }, 280);
    openBtn.focus();
  };

  const openIndex = () => {
    index.hidden = false;
    openBtn.setAttribute("aria-expanded", "true");
    lock(true);
    window.requestAnimationFrame(() => index.classList.add("is-open"));
    closeBtn.focus();
  };

  openBtn.addEventListener("click", openIndex);
  closeBtn.addEventListener("click", closeIndex);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !index.hidden) closeIndex();
  });

  index.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      const target = document.querySelector(href);
      event.preventDefault();
      closeIndex();
      if (!target) return;
      if (lenis && scrollStarted) lenis.scrollTo(target, { offset: 0, duration: 1.15 });
      else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    });
  });

  document.querySelector(".skip-intro").addEventListener("click", () => {
    if (!intro) return;
    intro.progress(1);
    startScroll();
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    if (index.contains(link)) return;
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      const target = href ? document.querySelector(href) : null;
      if (!target) return;
      event.preventDefault();
      if (lenis && scrollStarted) lenis.scrollTo(target, { offset: 0, duration: 1.1 });
      else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    });
  });

  const form = document.querySelector("#house-list");
  const note = document.querySelector("#form-note");
  const input = document.querySelector("#email");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (!ok) {
      input.setAttribute("aria-invalid", "true");
      note.textContent = "Enter an email address. It stays on this page, and it is not sent anywhere.";
      return;
    }
    input.removeAttribute("aria-invalid");
    input.value = "";
    note.textContent = "Noted. If this house were real, you would hear from us at dusk. Nothing was sent — ÀṢO keeps no list.";
  });

  const clock = document.querySelector("#lagos-time");
  const paintClock = () => {
    if (!clock) return;
    if (capture) {
      clock.textContent = "20:31";
      return;
    }
    clock.textContent = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(new Date());
  };
  paintClock();
  if (!capture) window.setInterval(paintClock, 30000);

  const runway = document.querySelector(".runway-track");
  if (runway) {
    runway.addEventListener(
      "scroll",
      () => {
        const width = runway.clientWidth || 1;
        const panels = runway.children.length;
        const progress = runway.scrollLeft / Math.max(1, runway.scrollWidth - width);
        if (!ScrollTrigger.getById("runway")) updateRunwayCount(progress || 0);
        void panels;
      },
      { passive: true },
    );
  }
}

function setupLenis() {
  if (capture || reduce) return;
  lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    allowNestedScroll: true,
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  lenis.stop();
}

function metrics() {
  const runway = ScrollTrigger.getById("runway");
  const manifesto = ScrollTrigger.getById("manifesto");
  return {
    max: Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
    intro: intro ? intro.duration() : 0,
    runwayStart: runway ? runway.start : sectionTop("#runway"),
    runwayEnd: runway ? runway.end : sectionTop("#runway"),
    manifestoStart: manifesto ? manifesto.start : sectionTop("#manifesto"),
    manifestoEnd: manifesto ? manifesto.end : sectionTop("#manifesto"),
    palette: sectionTop("#palette"),
    collection: sectionTop("#collection"),
    atelier: sectionTop("#atelier"),
    flagship: sectionTop("#flagship"),
    list: sectionTop("#list"),
    essay: sectionTop(".essay"),
  };
}

function renderFrame(videoT, introT, scrollY) {
  if (!intro) return;
  const duration = intro.duration();
  const t = Math.max(0, Math.min(duration, introT));
  intro.time(t);
  const done = t >= duration - 0.02;
  root.classList.toggle("is-intro", !done);
  if (done) {
    window.scrollTo(0, Math.max(0, scrollY));
    ScrollTrigger.update();
  } else {
    window.scrollTo(0, 0);
    ScrollTrigger.update();
  }
  ambient.forEach((tween) => {
    const span = tween.duration();
    const shift = tween.__shift || 0;
    tween.time((((videoT + shift) % span) + span) % span);
  });
  updateProgress();
}

async function boot() {
  mountWax();
  if (document.fonts && document.fonts.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => window.setTimeout(resolve, 2800)),
    ]);
  }
  fitWordmark();
  setupLenis();
  setupAmbient();
  setupIntro();
  setupScroll();
  setupCursor();
  setupChrome();
  ScrollTrigger.refresh();
  updateProgress();

  window.__ASO = {
    ready: false,
    capture,
    metrics,
    renderFrame,
    fitWordmark,
  };

  window.addEventListener("resize", () => {
    fitWordmark();
    ScrollTrigger.refresh();
  });

  gsap.ticker.add(updateProgress);

  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
    window.__ASO.ready = true;
  });
}

boot();
