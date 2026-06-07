// Theme Toggle (Dark / Light Mode)
const themeBtn = document.querySelector(".theme-btn");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    
    // Bonus: Theme ကို Icon ပြောင်းပေးဖို့ (Moon ကနေ Sun)
    const icon = themeBtn.querySelector("i");
    if (document.body.classList.contains("dark-mode")) {
        icon.className = "fa-solid fa-sun";
    } else {
        icon.className = "fa-solid fa-moon";
    }
});

// Preloader Execution
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (loader) {
        loader.style.opacity = "0";
        setTimeout(() => {
            loader.style.display = "none";
        }, 800);
    }
});

// Typing Animation Effect
const text = "Welcome To NTTC Department";
const typingText = document.getElementById("typing-text");
let index = 0;

function typeWriter() {
    if (typingText && index < text.length) {
        typingText.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 80);
    }
}
typeWriter();

// Scroll Animation - Reveal Elements on Scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.1 }); // Section ရဲ့ ၁၀ ရာခိုင်နှုန်း မြင်ရတာနဲ့ ပေါ်စေရန်

const hiddenElements = document.querySelectorAll(".hidden");
hiddenElements.forEach((el) => observer.observe(el));

// Animated Statistics Counter
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
    const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText.replace("+", ""); // Safe replace

        const increment = Math.ceil(target / 50); // Speed ကို ညှိထားပါတယ်

        if (count < target) {
            counter.innerText = count + increment;
            setTimeout(updateCounter, 30);
        } else {
            counter.innerText = target + "+"; // ပြည့်သွားရင် အပေါင်းလက္ခဏာပြရန်
        }
    };
    updateCounter();
});

// Back To Top Button Control
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Mobile Responsive Navigation Menu
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

menuBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // Menu ခလုတ်နှိပ်ရင် အလုပ်ရှုပ်မှုမဖြစ်စေရန်
    navLinks.classList.toggle("active");
});

// Fix: Mobile မှာ Link တစ်ခုခုနှိပ်ရင် Menu ပြန်ပိတ်ပေးရန်
navItems.forEach(item => {
    item.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Active Link Highlight on Scroll
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    let current = "";
    const scrollPosition = window.scrollY; // pageYOffset အစား scrollY သို့ ပြောင်းလဲထားသည်

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150; // Offset အကွာအဝေးကို ညှိထားသည်
        const sectionHeight = section.clientHeight;

        if (scrollPosition >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});