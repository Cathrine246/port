const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("cathrine-theme");
if (savedTheme) root.dataset.theme = savedTheme;
themeToggle.textContent = root.dataset.theme === "dark" ? "☼" : "☾";
themeToggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("cathrine-theme", root.dataset.theme);
  themeToggle.textContent = root.dataset.theme === "dark" ? "☼" : "☾";
});

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("main-nav");
menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const roles = ["AI Engineer", "Software Developer", "Data Analytics Enthusiast"];
let roleIndex = 0;
setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  document.getElementById("role-rotator").textContent = roles[roleIndex];
}, 2600);

document.getElementById("year").textContent = new Date().getFullYear();

// Project category filters and accessible detail dialog.
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const filter = button.dataset.filter;
  projectCards.forEach(card => card.hidden = filter !== "all" && card.dataset.category !== filter);
}));
const dialog = document.getElementById("project-dialog");
document.querySelectorAll(".project-more").forEach(button => button.addEventListener("click", () => {
  document.getElementById("dialog-title").textContent = button.dataset.title;
  document.getElementById("dialog-detail").textContent = button.dataset.detail;
  dialog.showModal();
}));
document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

// Contact form uses mailto:; no form data is sent to or stored by this static site.
document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Portfolio enquiry from " + form.get("name"));
  const body = encodeURIComponent("Name: " + form.get("name") + "\nEmail: " + form.get("email") + "\n\n" + form.get("message"));
  window.location.href = `mailto:cathrinelivi95@gmail.com?subject=${subject}&body=${body}`;
});

// GitHub public profile + latest public repositories.
async function loadGitHub() {
  const message = document.getElementById("github-message");
  try {
    const response = await fetch("https://api.github.com/users/Cathrine246");
    if (!response.ok) throw new Error("GitHub profile could not be loaded.");
    const profile = await response.json();
    document.getElementById("github-repos").textContent = profile.public_repos ?? "—";
    document.getElementById("github-followers").textContent = profile.followers ?? "—";
    document.getElementById("github-following").textContent = profile.following ?? "—";
    const reposResponse = await fetch("https://api.github.com/users/Cathrine246/repos?sort=updated&per_page=4");
    if (!reposResponse.ok) throw new Error("Repository list is temporarily unavailable.");
    const repos = await reposResponse.json();
    const list = document.getElementById("github-repo-list");
    list.innerHTML = "";
    repos.forEach(repo => {
      const item = document.createElement("article");
      item.className = "repo-item";
      const link = document.createElement("a");
      link.href = repo.html_url; link.target = "_blank"; link.rel = "noreferrer";
      link.textContent = repo.name + " ↗";
      const description = document.createElement("p");
      description.textContent = repo.description || (repo.language ? repo.language + " repository" : "Public GitHub repository");
      item.append(link, description); list.append(item);
    });
    message.textContent = "Profile data loaded from the public GitHub API.";
  } catch (error) {
    message.textContent = "Live GitHub data is temporarily unavailable. Visit the profile directly to explore repositories.";
  }
}
loadGitHub();

// Lightweight canvas particle field with perspective depth (no external 3D library).
const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");
let width, height, particles = [];
function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * dpr; canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  particles = Array.from({length: Math.min(75, Math.floor(width / 16))}, () => ({
    x: Math.random() * width, y: Math.random() * height, z: Math.random() * .8 + .2,
    r: Math.random() * 1.5 + .3, drift: (Math.random() - .5) * .22
  }));
}
function drawParticles() {
  ctx.clearRect(0, 0, width, height);
  const light = root.dataset.theme === "light";
  particles.forEach(p => {
    p.y -= p.z * .12; p.x += p.drift;
    if (p.y < -5) { p.y = height + 5; p.x = Math.random() * width; }
    if (p.x < -5 || p.x > width + 5) p.drift *= -1;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.z, 0, Math.PI * 2);
    ctx.fillStyle = light ? `rgba(112,65,180,${.12 + p.z * .2})` : `rgba(190,145,255,${.15 + p.z * .3})`;
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}
resizeCanvas(); window.addEventListener("resize", resizeCanvas); drawParticles();
