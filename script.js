/* ================= LOADER ================= */
window.addEventListener("load", function () {
    const loader = document.getElementById("loader");
    if (loader) {
        // FIX: Added fade-out animation before hiding
        loader.style.opacity = "0";
        loader.style.transition = "opacity 0.4s ease";
        setTimeout(() => { loader.style.display = "none"; }, 400);
    }
});


/* ================= HAMBURGER MENU (Mobile) ================= */
// FIX: Added hamburger toggle logic that was missing from original
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

if (hamburger && navMenu) {
    hamburger.addEventListener("click", function () {
        navMenu.classList.toggle("open");
        hamburger.classList.toggle("active");
    });

    // Close nav when a link is clicked (mobile UX fix)
    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            hamburger.classList.remove("active");
        });
    });
}


/* ================= SCROLL ANIMATION ================= */
const sections = document.querySelectorAll(".section");

function revealSections() {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (sectionTop < windowHeight - 100) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealSections);
revealSections(); // Run once on load


/* ================= COUNTER ANIMATION ================= */
// FIX: Counter now uses IntersectionObserver so it only triggers when visible
const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
            entry.target.dataset.counted = "true"; // prevent re-triggering
            animateCounter(entry.target);
        }
    });
}, { threshold: 0.5 });

function animateCounter(counter) {
    const target = +counter.getAttribute("data-target");
    const duration = 2000; // ms
    const stepTime = 16;   // ~60fps
    const steps = duration / stepTime;
    const increment = target / steps;
    let count = 0;

    const updateCount = () => {
        count += increment;
        if (count < target) {
            counter.innerText = Math.ceil(count).toLocaleString();
            requestAnimationFrame(updateCount); // FIX: Use rAF instead of setTimeout for smooth animation
        } else {
            counter.innerText = target.toLocaleString(); // FIX: Added toLocaleString for 10,000 formatting
        }
    };

    requestAnimationFrame(updateCount);
}

counters.forEach(counter => counterObserver.observe(counter));


/* ================= TESTIMONIAL SLIDER ================= */
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let currentSlide = 0;
let sliderTimer = null;

function goToSlide(index) {
    // Remove active from all
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    // Set the current
    currentSlide = index;
    if (slides[currentSlide]) slides[currentSlide].classList.add("active");
    if (dots[currentSlide]) dots[currentSlide].classList.add("active");
}

function autoSlide() {
    const nextIndex = (currentSlide + 1) % slides.length;
    goToSlide(nextIndex);
}

// FIX: Made goToSlide global so onclick in HTML works
window.goToSlide = goToSlide;

if (slides.length > 0) {
    goToSlide(0);
    sliderTimer = setInterval(autoSlide, 3500);
}


/* ================= POPUP FUNCTIONS ================= */
function openPopup() {
    const popup = document.getElementById("popupForm");
    if (popup) {
        popup.style.display = "flex";
        document.body.style.overflow = "hidden"; // FIX: Prevent background scroll
    }
}

function closePopup() {
    const popup = document.getElementById("popupForm");
    if (popup) {
        popup.style.display = "none";
        document.body.style.overflow = ""; // FIX: Restore scroll
    }
}

// FIX: Made popup functions global
window.openPopup = openPopup;
window.closePopup = closePopup;

// FIX: Close popup when clicking the dark overlay background
const popupEl = document.getElementById("popupForm");
if (popupEl) {
    popupEl.addEventListener("click", function (e) {
        if (e.target === popupEl) closePopup();
    });
}


/* ================= MAIN CONTACT FORM (EmailJS) ================= */
// FIX: Added null check before attaching listener to prevent JS crash if element missing
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const btn = contactForm.querySelector("button[type='submit']");
        btn.innerText = "Sending...";
        btn.disabled = true;

        emailjs.send("service_7bovf2u", "template_fuq1gxk", {
            name: this.name.value,
            email: this.email.value,
            phone: this.phone.value,
            message: this.message.value
        })
        .then(function () {
            alert("✅ Enquiry sent successfully! We will contact you shortly.");
            contactForm.reset();
            btn.innerText = "Submit Enquiry";
            btn.disabled = false;
        }, function (error) {
            alert("❌ Failed to send enquiry. Please try WhatsApp or call us directly.");
            console.error("EmailJS error:", error);
            btn.innerText = "Submit Enquiry";
            btn.disabled = false;
        });
    });
}


/* ================= POPUP CONTACT FORM ================= */
// FIX: Added handler for popup form (was completely missing in original)
const popupContactForm = document.getElementById("popupContactForm");

if (popupContactForm) {
    popupContactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        emailjs.send("service_7bovf2u", "template_fuq1gxk", {
            name: this.name.value,
            email: this.email.value,
            phone: this.phone.value,
            message: "Quick enquiry via popup"
        })
        .then(function () {
            alert("✅ Enquiry sent successfully!");
            popupContactForm.reset();
            closePopup();
        }, function (error) {
            alert("❌ Failed to send. Please try again.");
            console.error("EmailJS popup error:", error);
        });
    });
}


/* ================= ACTIVE NAV HIGHLIGHT ON SCROLL ================= */
// FIX: Added scroll-based active nav link highlight (was completely missing)
const navLinks = document.querySelectorAll(".nav-menu a[href^='#']");

function highlightNav() {
    let scrollPos = window.scrollY + 80;

    navLinks.forEach(link => {
        const targetId = link.getAttribute("href").substring(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
            if (
                targetEl.offsetTop <= scrollPos &&
                targetEl.offsetTop + targetEl.offsetHeight > scrollPos
            ) {
                navLinks.forEach(l => l.classList.remove("nav-active"));
                link.classList.add("nav-active");
            }
        }
    });
}

window.addEventListener("scroll", highlightNav);
highlightNav();
