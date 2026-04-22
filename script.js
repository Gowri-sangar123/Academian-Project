/**
 * Academian Landing Page - JavaScript
 * Handles interactivity, mobile menu, and smooth scrolling
 */

// ============================================
// 1. MOBILE MENU FUNCTIONALITY
// ============================================

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
const mobileLinks = document.querySelectorAll(".mobile-menu a");

/**
 * Toggle mobile menu on hamburger click
 */
function toggleMobileMenu() {
  menuToggle.classList.toggle("active");
  mobileNav.classList.toggle("active");
}

/**
 * Close mobile menu when a link is clicked
 */
function closeMobileMenu() {
  menuToggle.classList.remove("active");
  mobileNav.classList.remove("active");
}

// Event listeners for mobile menu
menuToggle.addEventListener("click", toggleMobileMenu);

mobileLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".header")) {
    closeMobileMenu();
  }
});

// ============================================
// 2. SMOOTH SCROLLING
// ============================================

/**
 * Smooth scroll to anchor links
 */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    // Skip if it's just "#"
    if (href === "#") return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();

      const headerHeight = document.querySelector(".header").offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ============================================
// 3. DYNAMIC YEAR IN FOOTER
// ============================================

document.getElementById("year").textContent = new Date().getFullYear();

// ============================================
// 4. INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

/**
 * Animate elements when they come into view
 */
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in-up");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe feature cards and sections
document.querySelectorAll(".feature-card, .section-content").forEach((el) => {
  observer.observe(el);
});

// ============================================
// 5. BUTTON CLICK HANDLERS
// ============================================

/**
 * Handle button clicks with feedback
 */
const buttons = document.querySelectorAll(".btn");

buttons.forEach((button) => {
  button.addEventListener("click", function (e) {
    // Add ripple effect
    const ripple = document.createElement("span");
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    ripple.classList.add("ripple");

    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});

// ============================================
// 6. SCROLL HEADER SHADOW
// ============================================

/**
 * Add shadow to header on scroll
 */
const header = document.querySelector(".header");
let lastScrollY = 0;

window.addEventListener(
  "scroll",
  () => {
    const scrollY = window.scrollY;

    if (scrollY > 10) {
      header.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)";
    } else {
      header.style.boxShadow = "0 1px 2px rgba(0, 0, 0, 0.05)";
    }

    lastScrollY = scrollY;
  },
  { passive: true },
);

// ============================================
// 7. KEYBOARD ACCESSIBILITY
// ============================================

/**
 * Close mobile menu on Escape key
 */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeMobileMenu();
  }
});

// ============================================
// 8. PERFORMANCE OPTIMIZATION
// ============================================

/**
 * Lazy load images if supported
 */
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
        }
        imageObserver.unobserve(img);
      }
    });
  });

  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img);
  });
}

// ============================================
// 9. FORM VALIDATION (if needed)
// ============================================

/**
 * Validate email format
 */
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// ============================================
// 10. UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function for performance
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function for performance
 */
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// ============================================
// 11. INITIALIZATION
// ============================================

/**
 * Initialize all scripts when DOM is ready
 */
document.addEventListener("DOMContentLoaded", () => {
  console.log("Academian Landing Page Loaded");

  // Add any initialization code here
});

// ============================================
// 12. EXPORT FUNCTIONS (if using modules)
// ============================================

// Uncomment if using ES6 modules
// export { toggleMobileMenu, closeMobileMenu, validateEmail, debounce, throttle };
