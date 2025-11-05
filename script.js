

function locomotive() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
  });
  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    },
    pinType: document.querySelector("#main").style.transform ? "transform" : "fixed",
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.refresh();
}
locomotive();

// ==== Canvas Setup (unchanged) ====
const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", function () {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  render();
});

function files(index) {
  return `./male${String(index + 1).padStart(4, "0")}.png`;
}

const frameCount = 300;
const images = [];
const imageSeq = { frame: 1 };

for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.src = files(i);
  images.push(img);
}

gsap.to(imageSeq, {
  frame: frameCount - 1,
  snap: "frame",
  ease: "none",
  scrollTrigger: {
    scrub: 0.15,
    trigger: "#page>canvas",
    start: "top top",
    end: "600% top",
    scroller: "#main",
  },
  onUpdate: render,
});
images[1].onload = render;

function render() { scaleImage(images[imageSeq.frame], context); }

function scaleImage(img, ctx) {
  var canvas = ctx.canvas;
  var hRatio = canvas.width / img.width;
  var vRatio = canvas.height / img.height;
  var ratio = Math.max(hRatio, vRatio);
  var centerShift_x = (canvas.width - img.width * ratio) / 2;
  var centerShift_y = (canvas.height - img.height * ratio) / 2;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, img.width, img.height,
    centerShift_x, centerShift_y,
    img.width * ratio, img.height * ratio);
}

ScrollTrigger.create({
  trigger: "#page>canvas",
  pin: true,
  scroller: "#main",
  start: "top top",
  end: "600% top",
});

// ==== Enhancements ====
const elements = [
  "#page .c1", "#page .s1",
  "#page1 #right-text", "#page1 #left-text",
  "#page2 #text1", "#page2 #text2",
  "#page3 #text3"
];
elements.forEach((el) => {
  gsap.to(el, {
    scrollTrigger: {
      trigger: el,
      scroller: "#main",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    opacity: 1,
    y: 0,
    duration: 1.4,
    ease: "power3.out"
  });
});

// Glowing nav text pulse
gsap.to("#nav h3", {
  textShadow: "0 0 30px #00eaff, 0 0 60px #ff00ff",
  repeat: -1,
  yoyo: true,
  duration: 2.5,
  ease: "sine.inOut"
});

// Button hover pulse
gsap.to("#nav button", {
  boxShadow: "0 0 20px #00eaff",
  repeat: -1,
  yoyo: true,
  duration: 1.8,
  ease: "sine.inOut"
});

// Hover slowdown on marquee text
const loop = document.querySelector("#loop h1");
loop.parentElement.addEventListener("mouseenter", () => {
  loop.style.animationDuration = "35s";
});
loop.parentElement.addEventListener("mouseleave", () => {
  loop.style.animationDuration = "18s";
});
//end page
gsap.to("#endpage .end-content", {
  scrollTrigger: {
    trigger: "#endpage",
    scroller: "#main",
    start: "top 85%",
    toggleActions: "play none none reverse",
  },
  opacity: 1,
  y: 0,
  duration: 1.8,
  ease: "power3.out"
});

gsap.to("#endpage .designer", {
  scrollTrigger: {
    trigger: "#endpage",
    scroller: "#main",
    start: "top 70%",
    toggleActions: "play none none reverse",
  },
  opacity: 1,
  y: 0,
  duration: 2,
  delay: 0.4,
  ease: "power3.out"
});
