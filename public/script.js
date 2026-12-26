// Mobile menu
const menu = document.getElementById("nav-menu");
const menuBtn = document.getElementById("hamburger");
const setMenu = (open) => {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
};
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
});

// Theme: follows the device until the visitor picks one, then remembers the choice
const root = document.documentElement;
const themeBtn = document.getElementById("theme");
const setTheme = (t) => {
  root.dataset.theme = t;
  themeBtn.setAttribute("aria-label", `Switch to ${t === "dark" ? "light" : "dark"} mode`);
};
const savedTheme = () => { try { return localStorage.getItem("theme"); } catch { return null; } };
setTheme(root.dataset.theme || "light");
themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch { /* Private browsing: applies to this visit only. */ }
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  if (!savedTheme()) setTheme(e.matches ? "dark" : "light");
});

// Mark the section being read
const links = new Map([...menu.querySelectorAll('a[href^="#"]')].map((a) => [a.hash.slice(1), a]));
const spy = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    links.forEach((a) => a.removeAttribute("aria-current"));
    links.get(e.target.id)?.setAttribute("aria-current", "true");
  }
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));

// The hero starts as a still image. Larger screens that allow motion get the live 3D version.
const scene = document.getElementById("scene");
const pause = document.getElementById("pause");
const wantsLive = matchMedia("(min-width: 961px) and (prefers-reduced-motion: no-preference)").matches && !navigator.connection?.saveData;
if (wantsLive) {
  addEventListener("load", async () => {
    try {
      const { mount } = await import("./hero3d.js?v=2");
      const live = mount(scene);
      let paused = false;
      scene.closest("figure").classList.add("has-live");
      pause.addEventListener("click", () => {
        paused = !paused;
        live.pause(paused);
        pause.textContent = paused ? "Play animation" : "Pause animation";
      });
    } catch { /* No WebGL: the still image stays. */ }
  });
}

// The site has no mail server, so the form hands the message to the visitor's own email app.
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get("message")}\n\n${f.get("name")}`;
  location.href = `mailto:muhwezim78@gmail.com?subject=${encodeURIComponent(f.get("subject"))}&body=${encodeURIComponent(body)}`;
  document.getElementById("form-note").textContent =
    "Your email app should now be open with the message ready to send. If nothing opened, write to muhwezim78@gmail.com.";
});
