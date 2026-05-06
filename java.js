// Hamburger Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

// Close menu when link is clicked
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

// Active nav link highlighting
document.addEventListener("scroll", () => {
  let current = "";
  const sections = document.querySelectorAll("section");

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });
});

// Play button animation
const playButtons = document.querySelectorAll(".play-btn");
playButtons.forEach((button) => {
  button.addEventListener("click", function (e) {
    e.stopPropagation();
    const trackCard = this.closest(".track-card");
    const trackName = trackCard.querySelector(".track-info h3").textContent;
    const artist = trackCard.querySelector(".artist").textContent;

    // Animation
    this.style.transform = "scale(0.8)";
    setTimeout(() => {
      this.style.transform = "scale(1)";
    }, 100);

    // Show notification with track info
    showNotification(`Endi ijro etilmoqda: ${trackName} - ${artist} 🎵`);
  });
});

// Like button functionality
const likeButtons = document.querySelectorAll(".likes");
likeButtons.forEach((button) => {
  let isLiked = false;
  button.style.cursor = "pointer";
  button.style.transition = "all 0.3s ease";

  button.addEventListener("click", function (e) {
    e.stopPropagation();
    isLiked = !isLiked;

    if (isLiked) {
      this.style.color = "#ff006e";
      this.style.transform = "scale(1.2)";
      showNotification("Sevimlilaringizga qo'shildi ❤️");
    } else {
      this.style.color = "#b0b0b0";
      this.style.transform = "scale(1)";
      showNotification("Sevimlilaringizdan o'chirildi");
    }

    setTimeout(() => {
      this.style.transform = "scale(1)";
    }, 200);
  });
});

// Contact Form Submission
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector("textarea").value;

    if (name && email && message) {
      console.log("Form submitted:", { name, email, message });
      showNotification("Xabaringiz yuborildi! Tez orada javob beraman 📧");
      this.reset();
    }
  });
}

// Notification function
function showNotification(message) {
  const notification = document.createElement("div");
  notification.textContent = message;
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #ff006e, #00f5ff);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideIn 0.3s ease, slideOut 0.3s ease 3.7s;
        font-weight: 600;
    `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 4000);
}

// Add animation styles
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .nav-link.active {
        color: #00f5ff;
        border-bottom: 2px solid #00f5ff;
        padding-bottom: 5px;
    }
`;
document.head.appendChild(style);

// Smooth scroll for buttons
const ctaButtons = document.querySelectorAll(".cta .btn-primary");
ctaButtons.forEach((button) => {
  button.addEventListener("click", function () {
    document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
  });
});

// Track card interaction
const trackCards = document.querySelectorAll(".track-card");
trackCards.forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.animation = "pulse 0.5s ease";
  });
});

// Add pulse animation
const pulseStyle = document.createElement("style");
pulseStyle.textContent = `
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.8; }
    }
`;
document.head.appendChild(pulseStyle);

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all feature cards, track cards, and artist cards
const elementsToObserve = document.querySelectorAll(
  ".feature-card, .track-card, .artist-card",
);
elementsToObserve.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  observer.observe(el);
});

// Counter animation for statistics
function animateCounters() {
  const stats = document.querySelectorAll(".stat h3");

  stats.forEach((stat) => {
    const target = parseInt(stat.textContent);
    const increment = target / 100;
    let current = 0;

    const updateCount = () => {
      if (current < target) {
        current += increment;
        stat.textContent = Math.ceil(current).toLocaleString();
        requestAnimationFrame(updateCount);
      } else {
        stat.textContent = stat.textContent;
      }
    };

    // Trigger animation when in view
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        updateCount();
        observer.unobserve(stat);
      }
    });

    observer.observe(stat);
  });
}

animateCounters();

// Get Started button functionality
const getStartedBtn = document.querySelector(
  ".cta-btn, .hero-buttons .btn-primary",
);
if (getStartedBtn) {
  getStartedBtn.addEventListener("click", function () {
    showNotification("Premium eshitishni boshlang! 🎧");
    document.querySelector(".cta").scrollIntoView({ behavior: "smooth" });
  });
}
