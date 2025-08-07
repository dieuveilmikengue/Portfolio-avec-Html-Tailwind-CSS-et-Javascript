tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        montserrat: ["Montserrat", "sans-serif"],
      },
      colors: {
        "neon-yellow": "#FFD700",
        "neon-light": "#FFEE32",
        "gray-850": "#1f2937",
        "gray-950": "#0f172a",
      },
      boxShadow: {
        glow: "0 0 20px rgba(255, 215, 0, 0.5)",
        "glow-lg": "0 0 40px rgba(255, 215, 0, 0.4)",
      },
      dropShadow: {
        glow: "0 0 8px rgba(255, 215, 0, 0.8)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite alternate",
        typewriter: "typewriter 4s steps(40) 1s 1 normal both",
      },
    },
  },
};

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    // Close mobile menu if open
    mobileMenu.classList.add("hidden");
  });
});

// Intersection Observer for Fade In Animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll(".fade-in").forEach((el) => {
  observer.observe(el);
});

// Particles Animation
function createParticles() {
  const container = document.getElementById("particles-container");
  const particles = container.querySelectorAll(".particle");

  particles.forEach((particle, index) => {
    // Random initial position
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    // Style each particle
    particle.style.position = "absolute";
    particle.style.width = "2px";
    particle.style.height = "2px";
    particle.style.backgroundColor = "#FFD700";
    particle.style.borderRadius = "50%";
    particle.style.boxShadow = "0 0 6px #FFD700";
    particle.style.left = x + "px";
    particle.style.top = y + "px";
    particle.style.opacity = Math.random() * 0.8 + 0.2;

    // Animate particle
    gsap.to(particle, {
      x: Math.random() * 200 - 100,
      y: Math.random() * 200 - 100,
      duration: Math.random() * 20 + 10,
      repeat: -1,
      yoyo: true,
      ease: "none",
    });

    // Pulsing effect
    gsap.to(particle, {
      opacity: Math.random() * 0.5 + 0.3,
      duration: Math.random() * 3 + 2,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
      delay: Math.random() * 2,
    });
  });
}

// GSAP Animations
gsap.registerPlugin();

// Hero section animations
gsap
  .timeline()
  .from(".typewriter", {
    duration: 0.5,
    opacity: 0,
    y: 50,
    delay: 2,
  })
  .from("section#accueil p", {
    duration: 0.8,
    opacity: 0,
    y: 30,
    delay: 0.3,
  })
  .from("section#accueil a", {
    duration: 0.6,
    opacity: 0,
    y: 20,
    stagger: 0.2,
    delay: 0.2,
  });

// Service cards hover animations
document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    gsap.to(card, {
      duration: 0.3,
      scale: 1.02,
      y: -5,
      ease: "power2.out",
    });
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, {
      duration: 0.3,
      scale: 1,
      y: 0,
      ease: "power2.out",
    });
  });
});

// Project cards hover animations
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    gsap.to(card, {
      duration: 0.3,
      scale: 1.03,
      y: -8,
      ease: "power2.out",
    });
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, {
      duration: 0.3,
      scale: 1,
      y: 0,
      ease: "power2.out",
    });
  });
});

// Scroll-triggered animations
gsap.utils.toArray("section").forEach((section) => {
  gsap.fromTo(
    section.querySelectorAll(".fade-in"),
    {
      opacity: 0,
      y: 50,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    }
  );
});

// Form animations
const formInputs = document.querySelectorAll("input, textarea");
formInputs.forEach((input) => {
  input.addEventListener("focus", () => {
    gsap.to(input, {
      duration: 0.3,
      scale: 1.02,
      boxShadow: "0 0 20px rgba(255, 215, 0, 0.3)",
      ease: "power2.out",
    });
  });

  input.addEventListener("blur", () => {
    gsap.to(input, {
      duration: 0.3,
      scale: 1,
      boxShadow: "none",
      ease: "power2.out",
    });
  });
});

// Navigation background on scroll
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (window.scrollY > 50) {
    nav.classList.add("bg-gray-900/95");
    nav.classList.remove("bg-gray-900/90");
  } else {
    nav.classList.add("bg-gray-900/90");
    nav.classList.remove("bg-gray-900/95");
  }
});

// Active navigation highlighting
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll('nav a[href^="#"]');

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("text-neon-yellow");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("text-neon-yellow");
    }
  });
});

// Form submission (demo)
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();

  // Button animation
  const button = e.target.querySelector('button[type="submit"]');
  const originalText = button.textContent;

  button.textContent = "Envoi en cours...";
  button.disabled = true;

  // Simulate API call
  setTimeout(() => {
    button.textContent = "Message envoyé !";
    button.classList.add("bg-green-500");
    button.classList.remove("bg-neon-yellow");

    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
      button.classList.add("bg-neon-yellow");
      button.classList.remove("bg-green-500");
      e.target.reset();
    }, 2000);
  }, 1500);
});

// Typewriter effect enhancement
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = "";

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

// Enhanced scroll indicator
const scrollIndicator =
  document.querySelector(".fa-chevron-down").parentElement;
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    scrollIndicator.style.opacity = "0";
  } else {
    scrollIndicator.style.opacity = "1";
  }
});

// Initialize particles and animations when page loads
window.addEventListener("load", () => {
  createParticles();

  // Add some additional dynamic effects
  gsap.to(".geometric-bg", {
    backgroundPosition: "100% 100%",
    duration: 20,
    ease: "none",
    repeat: -1,
    yoyo: true,
  });
});

// Resize handler for particles
window.addEventListener("resize", () => {
  // Re-initialize particles on resize
  setTimeout(createParticles, 100);
});

// Performance optimization: Reduce animations on mobile
if (window.innerWidth < 768) {
  // Disable some heavy animations on mobile
  document.querySelectorAll(".particle").forEach((particle) => {
    particle.style.display = "none";
  });
}

// Loading screen (optional enhancement)
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// Custom cursor effect (desktop only)
if (window.innerWidth > 1024) {
  document.addEventListener("mousemove", (e) => {
    const cursor = document.createElement("div");
    cursor.className = "cursor-trail";
    cursor.style.cssText = `
                    position: fixed;
                    width: 4px;
                    height: 4px;
                    background: #FFD700;
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9999;
                    left: ${e.clientX}px;
                    top: ${e.clientY}px;
                    opacity: 0.6;
                `;

    document.body.appendChild(cursor);

    setTimeout(() => {
      cursor.remove();
    }, 1000);

    gsap.to(cursor, {
      duration: 1,
      scale: 0,
      opacity: 0,
      ease: "power2.out",
    });
  });
}
