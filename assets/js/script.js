tailwind.config = {
        theme: {
          extend: {
            fontFamily: {
              display: [
                "Inter",
                "ui-sans-serif",
                "system-ui",
                "-apple-system",
                "Segoe UI",
                "Roboto",
                "Helvetica Neue",
                "Arial",
                "Noto Sans",
                "sans-serif",
              ],
            },
          },
        },
      };

document.getElementById("menuBtn")?.addEventListener("click", () => {
        document.getElementById("mobileMenu")?.classList.toggle("hidden");
      });

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

// Ripple effect handler
  document.addEventListener('click', function (e) {
    const el = e.target.closest('.ripple');
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const circle = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    circle.style.width = circle.style.height = size + 'px';
    circle.className = 'ripple-effect';
    circle.style.left = (e.clientX - rect.left - size/2) + 'px';
    circle.style.top = (e.clientY - rect.top - size/2) + 'px';
    el.appendChild(circle);
    setTimeout(() => circle.remove(), 700);
  });
  // Simple parallax: move background slower than scroll
  const parallax = document.querySelector('.parallax-bg');
  window.addEventListener('scroll', () => {
    if (!parallax) return;
    const offset = window.pageYOffset;
    parallax.style.transform = 'translateY(' + (offset * 0.2) + 'px)';
  });