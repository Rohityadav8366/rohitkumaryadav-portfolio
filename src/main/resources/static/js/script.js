document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#nav");
  menu?.addEventListener("click", () => nav.classList.toggle("open"));
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

  const roles = [
    "Java Backend Developer",
    "Spring Boot Developer",
    "Microservices Engineer",
    "Backend Systems Builder"
  ];
  const typing = document.querySelector("#typing");
  let role = 0, index = 0, deleting = false;

  function type() {
    if (!typing) return;
    const word = roles[role];
    typing.textContent = deleting ? word.substring(0, index--) : word.substring(0, index++);
    let delay = deleting ? 45 : 85;
    if (!deleting && index > word.length) { deleting = true; delay = 1300; }
    if (deleting && index < 0) { deleting = false; role = (role + 1) % roles.length; index = 0; delay = 350; }
    setTimeout(type, delay);
  }
  type();

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
  }, {threshold: .12});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) { e.preventDefault(); target.scrollIntoView({behavior:"smooth"}); }
    });
  });
});
