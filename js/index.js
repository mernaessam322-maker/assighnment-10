/* ============================================================
   Personal Portfolio - JavaScript
   ============================================================ */



// عناصر الـ Navbar
var navLinks = document.querySelectorAll(".nav-links a");
var sections = document.querySelectorAll("section[id]");

// عنصر زرار الثيم
var themeToggleBtn = document.getElementById("theme-toggle-button");

// عناصر الـ Portfolio
var filterBtns = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

// عناصر الـ Carousel
var carousel = document.getElementById("testimonials-carousel");
var prevBtn = document.getElementById("prev-testimonial");
var nextBtn = document.getElementById("next-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");
var cards = document.querySelectorAll(".testimonial-card");

// عناصر الـ Settings Sidebar
var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");
var resetSettings = document.getElementById("reset-settings");
var fontOptions = document.querySelectorAll(".font-option");
var colorsGrid = document.getElementById("theme-colors-grid");

// عنصر زرار الرجوع لأعلى الصفحة
var scrollToTopBtn = document.getElementById("scroll-to-top");

// عنصر الـ html عشان نضيف عليه class dark
var htmlEl = document.documentElement;

// عنصر الـ body عشان نغير الخط عليه
var bodyEl = document.body;


/* ============================================================
   التاسك الاول: Active Navbar Link on Scroll
================ */

function updateActiveLink() {
   var scrollPosition = window.scrollY + window.innerHeight / 3;

   // بنلف على كل section في الصفحة
   for (var i = 0; i < sections.length; i++) {
      var section = sections[i];
      var sectionTop = section.offsetTop;
      var sectionHeight = section.offsetHeight;
      var sectionId = section.getAttribute("id");

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {

         for (var j = 0; j < navLinks.length; j++) {
            navLinks[j].classList.remove("active");
         }

         var activeLink = document.querySelector('.nav-links a[href="#' + sectionId + '"]');
         if (activeLink) {
            activeLink.classList.add("active");
         }
      }
   }
}

window.addEventListener("scroll", updateActiveLink);

updateActiveLink();


/* ============================================================
   التاسك التاني: Dark / Light Theme Toggle
   ============================================================ */

//get on storage

var savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
   htmlEl.classList.remove("dark");
} else {
   htmlEl.classList.add("dark");
}

function toggleTheme() {
   if (htmlEl.classList.contains("dark")) {
      htmlEl.classList.remove("dark");
      localStorage.setItem("theme", "light");
   } else {
      htmlEl.classList.add("dark");
      localStorage.setItem("theme", "dark");
   }
}

themeToggleBtn.addEventListener("click", toggleTheme);


/* ============================================================
   التاسك التالت: Portfolio Tabs & Filters
   ============================================================ */

function filterPortfolio(filter) {
  
   for (var i = 0; i < portfolioItems.length; i++) {
      var item = portfolioItems[i];
      var category = item.getAttribute("data-category");

      if (filter === "all" || category === filter) {
         // appear card
         item.style.display = "block";
         item.style.opacity = "1";
         item.style.transform = "scale(1)";
      } else {
         // hide card
         item.style.display = "none";
      }
   }
}

function handleFilterClick() {
   var filter = this.getAttribute("data-filter");
//remove style from all bts

   for (var i = 0; i < filterBtns.length; i++) {
      filterBtns[i].classList.remove("bg-linear-to-r", "from-primary", "to-secondary", "text-white");
      filterBtns[i].classList.add("bg-white", "dark:bg-slate-800", "text-slate-600", "border", "border-slate-300");
      filterBtns[i].setAttribute("aria-pressed", "false");
   }

   //add active style on the active btn

   this.classList.add("bg-linear-to-r", "from-primary", "to-secondary", "text-white");
   this.classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600", "border", "border-slate-300");
   this.setAttribute("aria-pressed", "true");

   filterPortfolio(filter);
}

for (var i = 0; i < filterBtns.length; i++) {
   filterBtns[i].addEventListener("click", handleFilterClick);
}


/* ============================================================
   التاسك الرابع: Testimonials Carousel

   ============================================================ */

var currentIndex = 0;

function getCardsPerView() {
   if (window.innerWidth >= 1024) return 3;
   if (window.innerWidth >= 640) return 2;
   return 1;
}

function moveCarousel(index) {
   var cardsPerView = getCardsPerView();
   var totalCards = cards.length;
   var maxIndex = totalCards - cardsPerView;

   if (index < 0) index = maxIndex;
   if (index > maxIndex) index = 0;

   currentIndex = index;

   var cardWidth = cards[0].offsetWidth;

   var translateX = index * cardWidth;
   carousel.style.transform = "translateX(" + translateX + "px)";

   for (var i = 0; i < indicators.length; i++) {
      if (i === currentIndex) {
         indicators[i].classList.add("bg-accent", "scale-125");
         indicators[i].classList.remove("bg-slate-400");
      } else {
         indicators[i].classList.remove("bg-accent", "scale-125");
         indicators[i].classList.add("bg-slate-400");
      }
   }
}

function getMaxIndex() {
   return cards.length - getCardsPerView();
}

if (nextBtn) {
   nextBtn.addEventListener("click", function () {
      moveCarousel(currentIndex + 1 > getMaxIndex() ? 0 : currentIndex + 1);
   });
}

if (prevBtn) {
   prevBtn.addEventListener("click", function () {
      moveCarousel(currentIndex - 1 < 0 ? getMaxIndex() : currentIndex - 1);
   });
}

for (var k = 0; k < indicators.length; k++) {
   (function(idx) {
      indicators[idx].addEventListener("click", function () {
         moveCarousel(Math.min(idx, getMaxIndex()));
      });
   })(k);
}

var autoPlay = setInterval(function () {
   moveCarousel(currentIndex + 1 > getMaxIndex() ? 0 : currentIndex + 1);
}, 4000);

if (carousel) {
   carousel.addEventListener("mouseenter", function () { clearInterval(autoPlay); });
   carousel.addEventListener("mouseleave", function () {
      autoPlay = setInterval(function () {
         moveCarousel(currentIndex + 1 > getMaxIndex() ? 0 : currentIndex + 1);
      }, 4000);
   });
}

if (carousel && cards.length > 0) {
   moveCarousel(0);
}


/* ============================================================
   التاسك الخامس: Settings Sidebar

   ============================================================ */

var themeColors = [
   { name: "بنفسجي",  primary: "#6366f1", secondary: "#8b5cf6", accent: "#a78bfa" },
   { name: "أزرق",    primary: "#3b82f6", secondary: "#06b6d4", accent: "#0ea5e9" },
   { name: "أخضر",    primary: "#10b981", secondary: "#34d399", accent: "#6ee7b7" },
   { name: "وردي",    primary: "#ec4899", secondary: "#f43f5e", accent: "#fb7185" },
   { name: "برتقالي", primary: "#f97316", secondary: "#f59e0b", accent: "#fbbf24" },
   { name: "أحمر",    primary: "#ef4444", secondary: "#dc2626", accent: "#f87171" },
   { name: "سماوي",   primary: "#06b6d4", secondary: "#0891b2", accent: "#22d3ee" },
   { name: "نيلي",    primary: "#4f46e5", secondary: "#6366f1", accent: "#818cf8" },
];

//open side bar
function openSidebar() {
   settingsSidebar.classList.remove("translate-x-full");
   settingsSidebar.setAttribute("aria-hidden", "false");
   settingsToggle.setAttribute("aria-expanded", "true");
}

// close sidebar
function closeSidebar() {
   settingsSidebar.classList.add("translate-x-full");
   settingsSidebar.setAttribute("aria-hidden", "true");
   settingsToggle.setAttribute("aria-expanded", "false");
}

if (settingsToggle) {
   settingsToggle.addEventListener("click", function () {
      var isOpen = !settingsSidebar.classList.contains("translate-x-full");
      if (isOpen) {
         closeSidebar();
      } else {
         openSidebar();
      }
   });
}

if (closeSettings) {
   closeSettings.addEventListener("click", closeSidebar);
}

document.addEventListener("click", function (e) {
   var isOpen = !settingsSidebar.classList.contains("translate-x-full");
   if (isOpen && !settingsSidebar.contains(e.target) && !settingsToggle.contains(e.target)) {
      closeSidebar();
   }
});

// تطبيق لون الثيم
function applyThemeColor(color) {
   htmlEl.style.setProperty("--color-primary", color.primary);
   htmlEl.style.setProperty("--color-secondary", color.secondary);
   htmlEl.style.setProperty("--color-accent", color.accent);
}

// بناء الوان الثيم في الـ sidebar
if (colorsGrid) {
   for (var c = 0; c < themeColors.length; c++) {
      (function (color, index) {
         var btn = document.createElement("button");
         btn.type = "button";
         btn.className = "color-option w-12 h-12 rounded-xl border-2 border-transparent hover:scale-110 transition-all duration-200 shadow-md";
         btn.style.backgroundColor = color.primary;
         btn.title = color.name;

         btn.addEventListener("click", function () {
            applyThemeColor(color);
            var colorBtns = document.querySelectorAll(".color-option");
            for (var x = 0; x < colorBtns.length; x++) {
               colorBtns[x].classList.remove("border-white", "scale-110");
            }
            btn.classList.add("border-white", "scale-110");
            localStorage.setItem("themeColorIndex", index);
         });

         colorsGrid.appendChild(btn);
      })(themeColors[c], c);
   }
}


function applyFont(fontName) {
   bodyEl.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
   bodyEl.classList.add("font-" + fontName);

   for (var f = 0; f < fontOptions.length; f++) {
      if (fontOptions[f].getAttribute("data-font") === fontName) {
         fontOptions[f].classList.add("border-primary", "bg-primary/5");
         fontOptions[f].setAttribute("aria-checked", "true");
      } else {
         fontOptions[f].classList.remove("border-primary", "bg-primary/5");
         fontOptions[f].setAttribute("aria-checked", "false");
      }
   }

   localStorage.setItem("selectedFont", fontName);
}

for (var f = 0; f < fontOptions.length; f++) {
   fontOptions[f].addEventListener("click", function () {
      applyFont(this.getAttribute("data-font"));
   });
}

if (resetSettings) {
   resetSettings.addEventListener("click", function () {
      applyFont("tajawal");
      applyThemeColor(themeColors[0]);
      var colorBtns = document.querySelectorAll(".color-option");
      for (var x = 0; x < colorBtns.length; x++) {
         colorBtns[x].classList.remove("border-white", "scale-110");
      }
      localStorage.removeItem("selectedFont");
      localStorage.removeItem("themeColorIndex");
   });
}

//get from storage
var savedFont = localStorage.getItem("selectedFont");
if (savedFont) applyFont(savedFont);

var savedColorIndex = localStorage.getItem("themeColorIndex");
if (savedColorIndex !== null) {
   applyThemeColor(themeColors[parseInt(savedColorIndex)]);
}


/* ============================================================
   التاسك السادس: Scroll to Top Button
    ============================================================ */

function handleScroll() {
   if (window.scrollY > 300) {
      // show btn
      scrollToTopBtn.classList.remove("opacity-0", "invisible");
      scrollToTopBtn.classList.add("opacity-100", "visible");
   } else {
      // hide btn
      scrollToTopBtn.classList.add("opacity-0", "invisible");
      scrollToTopBtn.classList.remove("opacity-100", "visible");
   }
}

if (scrollToTopBtn) {

   window.addEventListener("scroll", handleScroll);

   // when clicked go back to top
   scrollToTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
   });
}
