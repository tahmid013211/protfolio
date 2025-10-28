
/* ---------- Scroll progress ---------- */
const progress = document.createElement("div");
progress.id = "progress";
document.body.appendChild(progress);
window.addEventListener("scroll", () => {
  const scrolled = (scrollY) / (document.body.scrollHeight - innerHeight) * 100;
  progress.style.width = scrolled + "%";
});

/* ---------- Section fade‑in ---------- */
const faders = document.querySelectorAll(".animate-fade");
const fadeObs = new IntersectionObserver((entries, obs) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.style.opacity = 1;
    e.target.style.transform = "translateY(0)";
    obs.unobserve(e.target);
  });
}, { threshold: .2 });
faders.forEach(f => fadeObs.observe(f));

/* ---------- Skills bar fill ---------- */
const bars = document.querySelectorAll(".bar");
const barObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.level + "%";
      barObs.unobserve(e.target);
    }
  });
}, { threshold: .4 });
bars.forEach(b => barObs.observe(b));

/* ---------- Parallax tilt on profile ---------- */
const profImg = document.querySelector(".profile-image img");
document.addEventListener("mousemove", e => {
  const x = (innerWidth / 2 - e.pageX) / 80;
  const y = (innerHeight / 2 - e.pageY) / 80;
  profImg.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

/* ---------- Theme toggle with memory ---------- */
const toggle = document.getElementById("theme-toggle");
if (localStorage.getItem("theme") === "light") document.body.classList.add("light");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
});

/* ---------- Typewriter tagline ---------- */
const taglineText = "IT Guy • Modern Tech Enthusiast • Code Creator";
let ci = 0;
(function type() {
  if (ci < taglineText.length) {
    document.getElementById("tagline").textContent += taglineText.charAt(ci);
    ci++; setTimeout(type, 90);
  }
})();

/* ---------- Project modal ---------- */
const modal = document.getElementById("modal");
const mTitle = document.getElementById("modal-title");
const mImg = document.getElementById("modal-img");
const mDesc = document.getElementById("modal-desc");
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    mTitle.textContent = card.dataset.title;
    mDesc.textContent = card.dataset.desc;
    mImg.src = card.dataset.img;
    modal.style.display = "flex";
  });
});
document.querySelector(".close").addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", e => { if (e.target === modal) modal.style.display = "none"; });

/* ---------- Back‑to‑top ---------- */
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  scrollY > 400 ? toTop.classList.add("show") : toTop.classList.remove("show");
});
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Custom glowing cursor ---------- */
const cursor = document.createElement("div");
cursor.classList.add("cursor-glow");
document.body.appendChild(cursor);
let tx = innerWidth / 2, ty = innerHeight / 2, cx = tx, cy = ty;
document.addEventListener("mousemove", e => { tx = e.pageX; ty = e.pageY; });
(function animateCursor() {
  cx += (tx - cx) * 0.15; cy += (ty - cy) * 0.15;
  cursor.style.left = cx + "px";
  cursor.style.top = cy + "px";
  requestAnimationFrame(animateCursor);
})();
document.querySelectorAll("a,button,.project-card,.service-card").forEach(el => {
  el.addEventListener("mouseenter", () => cursor.classList.add("cursor-hover"));
  el.addEventListener("mouseleave", () => cursor.classList.remove("cursor-hover"));
});

/* ---------- 2‑D Animated Glow Background ---------- */
const bgCanvas = document.getElementById("particles");
const bgCtx = bgCanvas.getContext("2d");
function resizeBG() {
  bgCanvas.width = innerWidth;
  bgCanvas.height = innerHeight;
}
resizeBG();
window.addEventListener("resize", resizeBG);

const bgDots = [];
const bgCount = 70;
for (let i = 0; i < bgCount; i++) {
  bgDots.push({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 0.4,
    dy: (Math.random() - 0.5) * 0.4,
    a: Math.random() * Math.PI * 2
  });
}
function animateBG() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
  bgCtx.fillStyle = "rgba(0,255,224,0.05)";
  bgCtx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);
  bgDots.forEach(d => {
    d.x += d.dx; d.y += d.dy;
    if (d.x < 0 || d.x > bgCanvas.width) d.dx *= -1;
    if (d.y < 0 || d.y > bgCanvas.height) d.dy *= -1;
    d.a += 0.02;
    const pulse = (Math.sin(d.a) + 1) / 2;
    const g = bgCtx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r + 4);
    g.addColorStop(0, "rgba(0,255,224,0.8)");
    g.addColorStop(1, "transparent");
    bgCtx.beginPath();
    bgCtx.arc(d.x, d.y, d.r + pulse, 0, Math.PI * 2);
    bgCtx.fillStyle = g;
    bgCtx.fill();
  });
  requestAnimationFrame(animateBG);
}
animateBG();

/* ---------- Three.js Scene ---------- */
const canvas3D = document.getElementById("hero3D");
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 1000);
camera.position.z = 13;
const renderer = new THREE.WebGLRenderer({ canvas: canvas3D, alpha: true, antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(devicePixelRatio);

/* Torus */
const torusGeom = new THREE.TorusGeometry(5, 1.5, 16, 100);
const torusMat = new THREE.MeshStandardMaterial({
  color: 0x00ffe0,
  emissive: 0x00ffe0,
  emissiveIntensity: 0.4,
  metalness: 0.5,
  roughness: 0.2
});
const torus = new THREE.Mesh(torusGeom, torusMat);
scene.add(torus);

/* Lights */
const l1 = new THREE.PointLight(0x00ffe0, 1); l1.position.set(6, 5, 8);
const l2 = new THREE.PointLight(0xffffff, 0.3); l2.position.set(-8, -5, -5);
scene.add(l1, l2);

/* Particle field inside scene */
const particleCount = 350;
const pGeo = new THREE.BufferGeometry();
const pos = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount * 3; i++) pos[i] = (Math.random() - 0.5) * 300;
pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
const pMat = new THREE.PointsMaterial({
  color: 0x00ffe0,
  size: 1.5,
  transparent: true,
  opacity: 0.6,
  blending: THREE.AdditiveBlending
});
const pMesh = new THREE.Points(pGeo, pMat);
scene.add(pMesh);

/* Animation loop */
function animate3D() {
  requestAnimationFrame(animate3D);
  torus.rotation.x += 0.004;
  torus.rotation.y += 0.006;
  pMesh.rotation.y += 0.0008;
  pMesh.rotation.x -= 0.0003;
  renderer.render(scene, camera);
}
animate3D();
addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

/* Scroll depth effect */
gsap.registerPlugin(ScrollTrigger);
gsap.to(camera.position, {
  z: 18,
  scrollTrigger: { trigger: "#about", start: "top bottom", end: "bottom top", scrub: true }
});