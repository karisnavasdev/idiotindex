const CA = "idiotpump";

const copyBtn = document.getElementById("copy-ca");
const toast = document.getElementById("toast");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

copyBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CA);
    showToast("CA copied!");
  } catch {
    const input = document.createElement("textarea");
    input.value = CA;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    document.body.removeChild(input);
    showToast("CA copied!");
  }
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

navToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const id = anchor.getAttribute("href");
    if (id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
