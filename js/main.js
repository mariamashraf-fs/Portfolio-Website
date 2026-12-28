// Navbar

var allSections = document.querySelectorAll("section");
var allLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", function () {
  scrollSpy();
});

scrollSpy();

function scrollSpy() {
  var targetSection;

  for (var i = 0; i < allSections.length; i++) {
    if (window.scrollY >= allSections[i].offsetTop) {
      targetSection = allSections[i].getAttribute("id");
    }
  }

  for (var j = 0; j < allLinks.length; j++) {
    if (allLinks[j].getAttribute("href") === `#${targetSection}`) {
      allLinks[j].classList.add("active");
    } else {
      allLinks[j].classList.remove("active");
    }
  }
}

// Dark and light mode

if (localStorage.getItem("mode")) {
  if (localStorage.getItem("mode") == "dark") {
    document.querySelector("html").classList.add("dark");
  } else {
    document.querySelector("html").classList.remove("dark");
  }
} else {
  localStorage.setItem("mode", "dark");
}

var themeBtn = document.getElementById("theme-toggle-button");

themeBtn.addEventListener("click", function () {
  document.querySelector("html").classList.toggle("dark");

  if (localStorage.getItem("mode") == "dark") {
    localStorage.setItem("mode", "light");
  } else {
    localStorage.setItem("mode", "dark");
  }
});

// Navbar menu Toggle

var mobileMenuBtn = document.getElementById("mobile-menu-btn");
var navLinks = document.querySelector(".nav-links");

mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// portfolio Section

var AllFilterBtns = document.querySelectorAll("#portfolio-filters button");
var filterTimeouts = [];

for (let i = 0; i < AllFilterBtns.length; i++) {
  AllFilterBtns[i].addEventListener("click", function () {
    var portfolioCards = document.querySelectorAll(".portfolio-item");
    var categ = AllFilterBtns[i].getAttribute("data-filter");

    for (let t = 0; t < filterTimeouts.length; t++) {
      clearTimeout(filterTimeouts[t]);
    }
    filterTimeouts = [];

    for (let j = 0; j < AllFilterBtns.length; j++) {
      AllFilterBtns[j].classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
      );
      AllFilterBtns[j].setAttribute("aria-pressed", "false");
    }

    AllFilterBtns[i].classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
    );
    AllFilterBtns[i].setAttribute("aria-pressed", "true");

    for (let k = 0; k < portfolioCards.length; k++) {
      portfolioCards[k].style.transition = "all 0.3s ease";
      portfolioCards[k].style.opacity = "0";
      portfolioCards[k].style.transform = "scale(.8)";

      let hideTimeout = setTimeout(function () {
        if (
          portfolioCards[k].getAttribute("data-category") == categ ||
          categ == "all"
        ) {
          portfolioCards[k].style.display = "block";

          let showTimeout = setTimeout(function () {
            portfolioCards[k].style.transition = "all 0.3s ease";
            portfolioCards[k].style.opacity = "1";
            portfolioCards[k].style.transform = "scale(1)";
          }, 50);
          filterTimeouts.push(showTimeout);
        } else {
          portfolioCards[k].style.display = "none";
        }
      }, 300);

      filterTimeouts.push(hideTimeout);
    }
  });
}

// Testimonials section

// carasoull

var index = 0;

var allIndicatorBtns = document.querySelectorAll(".carousel-indicator");

for (let i = 0; i < allIndicatorBtns.length; i++) {
  allIndicatorBtns[i].classList.remove("bg-accent");

  allIndicatorBtns[i].classList.add("dark:bg-slate-600");
}

document
  .getElementById("next-testimonial")
  .addEventListener("click", function () {
    index++;
    if (index == 4) {
      index = 0;
    }
    update();
  });

document
  .getElementById("prev-testimonial")
  .addEventListener("click", function () {
    index--;
    if (index < 0) {
      index = 3;
    }
    update();
  });

for (let i = 0; i < allIndicatorBtns.length; i++) {
  allIndicatorBtns[i].addEventListener("click", function () {
    index = i;

    update();
  });
}

function update() {
  var cardWidth = document.querySelector(".testimonial-card").offsetWidth;
  document.getElementById("testimonials-carousel").style.transform =
    `translateX(${cardWidth * index}px)`;

  for (let i = 0; i < allIndicatorBtns.length; i++) {
    allIndicatorBtns[i].classList.remove("bg-accent", "active", "scale-125");
    allIndicatorBtns[i].classList.add("bg-slate-400", "dark:bg-slate-600");
  }
  allIndicatorBtns[index].classList.add("bg-accent", "active", "scale-125");
  allIndicatorBtns[index].classList.remove("bg-slate-400", "dark:bg-slate-600");
}

window.addEventListener("resize", update);

update();

// Scroll to Top Button

var topButton = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {
  showToTopIcon();
});

function showToTopIcon() {
  if (window.scrollY >= 300) {
    topButton.classList.remove("invisible");
  } else {
    topButton.classList.add("invisible");
  }
}

topButton.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Setting Toggle Button

document
  .getElementById("settings-toggle")
  .addEventListener("click", function () {
    document
      .getElementById("settings-sidebar")
      .classList.toggle("translate-x-full");
    document.getElementById("settings-toggle").classList.toggle("show");
  });

document
  .getElementById("close-settings")
  .addEventListener("click", function () {
    document
      .getElementById("settings-sidebar")
      .classList.add("translate-x-full");
    document.getElementById("settings-toggle").classList.remove("show");
  });

var allFontsBtns = document.querySelectorAll(".myFonts button");

if (localStorage.getItem("font")) {
  var localFont = localStorage.getItem("font");

  document.body.classList.remove("font-cairo");
  document.body.classList.remove("font-tajawal");
  document.body.classList.remove("font-alexandria");
  for (let i = 0; i < allFontsBtns.length; i++) {
    if (allFontsBtns[i].getAttribute("data-font") == localFont) {
      allFontsBtns[i].classList.add("active");
    } else {
      allFontsBtns[i].classList.remove("active");
    }

    if ("alexandria" == localFont) {
      document.body.classList.add("font-alexandria");
    } else if ("tajawal" == localFont) {
      document.body.classList.add("font-tajawal");
    } else if ("cairo" == localFont) {
      document.body.classList.add("font-cairo");
    }
  }
}

for (let i = 0; i < allFontsBtns.length; i++) {
  allFontsBtns[i].addEventListener("click", function () {
    for (let j = 0; j < allFontsBtns.length; j++) {
      allFontsBtns[j].classList.remove("active");
    }
    allFontsBtns[i].classList.add("active");

    localStorage.setItem("font", allFontsBtns[i].getAttribute("data-font"));

    document.body.classList.remove("font-cairo");
    document.body.classList.remove("font-tajawal");
    document.body.classList.remove("font-alexandria");

    if (allFontsBtns[i].getAttribute("data-font") == "alexandria") {
      document.body.classList.add("font-alexandria");
    } else if (allFontsBtns[i].getAttribute("data-font") == "tajawal") {
      document.body.classList.add("font-tajawal");
    } else if (allFontsBtns[i].getAttribute("data-font") == "cairo") {
      document.body.classList.add("font-cairo");
    }
  });
}

// theme color changing

var allThemeBtns = document.querySelectorAll("#theme-colors-grid .themeBtn");

if (localStorage.getItem("theme")) {
  var localTheme = localStorage.getItem("theme");

  for (let i = 0; i < allThemeBtns.length; i++) {
    if (allThemeBtns[i].getAttribute("title") == localTheme) {
      allThemeBtns[i].classList.add(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "dark:ring-offset-slate-900",
      );
    } else {
      allThemeBtns[i].classList.remove("ring-2");
      allThemeBtns[i].classList.remove("ring-primary");
      allThemeBtns[i].classList.remove("ring-offset-2");
      allThemeBtns[i].classList.remove("ring-offset-white");
      allThemeBtns[i].classList.remove("dark:ring-offset-slate-900");
    }

    if (localTheme == "Pink Orange") {
      document.documentElement.style.setProperty("--color-primary", "#ec4899");
      document.documentElement.style.setProperty(
        "--color-secondary",
        "#f97316",
      );
      document.documentElement.style.setProperty("--color-accent", "#fb923c");
    } else if (localTheme == "Purple Blue") {
      document.documentElement.style.setProperty("--color-primary", "#6366f1");
      document.documentElement.style.setProperty(
        "--color-secondary",
        "#8b5cf6",
      );
      document.documentElement.style.setProperty("--color-accent", "#a855f7");
    } else if (localTheme == "Green Emerald") {
      document.documentElement.style.setProperty("--color-primary", "#10b981");
      document.documentElement.style.setProperty(
        "--color-secondary",
        "#059669",
      );
      document.documentElement.style.setProperty("--color-accent", "#34d399");
    } else if (localTheme == "Blue Cyan") {
      document.documentElement.style.setProperty("--color-primary", "#3b82f6");
      document.documentElement.style.setProperty(
        "--color-secondary",
        "#06b6d4",
      );
      document.documentElement.style.setProperty("--color-accent", "#22d3ee");
    } else if (localTheme == "Red Rose") {
      document.documentElement.style.setProperty("--color-primary", "#ef4444");
      document.documentElement.style.setProperty(
        "--color-secondary",
        "#f43f5e",
      );
      document.documentElement.style.setProperty("--color-accent", "#fb7185");
    } else if (localTheme == "Amber Orange") {
      document.documentElement.style.setProperty("--color-primary", "#f59e0b");
      document.documentElement.style.setProperty(
        "--color-secondary",
        "#ea580c",
      );
      document.documentElement.style.setProperty("--color-accent", "#fbbf24");
    }
  }
}

for (let i = 0; i < allThemeBtns.length; i++) {
  allThemeBtns[i].addEventListener("click", function () {
    for (let j = 0; j < allThemeBtns.length; j++) {
      allThemeBtns[j].classList.remove("ring-2");
      allThemeBtns[j].classList.remove("ring-primary");
      allThemeBtns[j].classList.remove("ring-offset-2");
      allThemeBtns[j].classList.remove("ring-offset-white");
      allThemeBtns[j].classList.remove("dark:ring-offset-slate-900");
    }
    allThemeBtns[i].classList.add(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "dark:ring-offset-slate-900",
    );

    localStorage.setItem("theme", allThemeBtns[i].getAttribute("title"));

    if (allThemeBtns[i].getAttribute("title") == "Pink Orange") {
      document.documentElement.style.setProperty("--color-primary", "#ec4899");
      document.documentElement.style.setProperty(
        "--color-secondary",
        "#f97316",
      );
      document.documentElement.style.setProperty("--color-accent", "#fb923c");
    } else if (allThemeBtns[i].getAttribute("title") == "Purple Blue") {
      document.documentElement.style.setProperty("--color-primary", "#6366f1");
      document.documentElement.style.setProperty(
        "--color-secondary",
        "#8b5cf6",
      );
      document.documentElement.style.setProperty("--color-accent", "#a855f7");
    } else if (allThemeBtns[i].getAttribute("title") == "Green Emerald") {
      document.documentElement.style.setProperty("--color-primary", "#10b981");
      document.documentElement.style.setProperty(
        "--color-secondary",
        "#059669",
      );
      document.documentElement.style.setProperty("--color-accent", "#34d399");
    } else if (allThemeBtns[i].getAttribute("title") == "Blue Cyan") {
      document.documentElement.style.setProperty("--color-primary", "#3b82f6");
      document.documentElement.style.setProperty(
        "--color-secondary",
        "#06b6d4",
      );
      document.documentElement.style.setProperty("--color-accent", "#22d3ee");
    } else if (allThemeBtns[i].getAttribute("title") == "Red Rose") {
      document.documentElement.style.setProperty("--color-primary", "#ef4444");
      document.documentElement.style.setProperty(
        "--color-secondary",
        "#f43f5e",
      );
      document.documentElement.style.setProperty("--color-accent", "#fb7185");
    } else if (allThemeBtns[i].getAttribute("title") == "Amber Orange") {
      document.documentElement.style.setProperty("--color-primary", "#f59e0b");
      document.documentElement.style.setProperty(
        "--color-secondary",
        "#ea580c",
      );
      document.documentElement.style.setProperty("--color-accent", "#fbbf24");
    }
  });
}
// Reset Settings

var resetSettingsBtn = document.getElementById("reset-settings");

if (resetSettingsBtn) {
  resetSettingsBtn.addEventListener("click", function () {
    localStorage.setItem("font", "tajawal");
    document.body.classList.remove("font-cairo", "font-alexandria");
    document.body.classList.add("font-tajawal");

    for (let i = 0; i < allFontsBtns.length; i++) {
      if (allFontsBtns[i].getAttribute("data-font") == "tajawal") {
        allFontsBtns[i].classList.add("active");
        allFontsBtns[i].setAttribute("aria-checked", "true");
      } else {
        allFontsBtns[i].classList.remove("active");
        allFontsBtns[i].setAttribute("aria-checked", "false");
      }
    }

    localStorage.setItem("theme", "Purple Blue");
    document.documentElement.style.setProperty("--color-primary", "#6366f1");
    document.documentElement.style.setProperty("--color-secondary", "#8b5cf6");
    document.documentElement.style.setProperty("--color-accent", "#a855f7");

    for (let i = 0; i < allThemeBtns.length; i++) {
      if (allThemeBtns[i].getAttribute("title") == "Purple Blue") {
        allThemeBtns[i].classList.add(
          "ring-2",
          "ring-primary",
          "ring-offset-2",
          "dark:ring-offset-slate-900",
        );
      } else {
        allThemeBtns[i].classList.remove(
          "ring-2",
          "ring-primary",
          "ring-offset-2",
          "ring-offset-white",
          "dark:ring-offset-slate-900",
        );
      }
    }

    document
      .getElementById("settings-sidebar")
      .classList.add("translate-x-full");
    document.getElementById("settings-toggle").classList.remove("show");
  });
}

// Custom Select Dropdowns

var customSelectWrappers = document.querySelectorAll(".custom-select-wrapper");

for (let i = 0; i < customSelectWrappers.length; i++) {
  let wrapper = customSelectWrappers[i];
  let selectBtn = wrapper.querySelector(".custom-select");
  let optionsList = wrapper.querySelector(".custom-options");
  let selectedText = wrapper.querySelector(".selected-text");
  let icon = wrapper.querySelector("i");
  let options = wrapper.querySelectorAll(".custom-option");

  selectBtn.addEventListener("click", function (e) {
    e.stopPropagation();

    for (let j = 0; j < customSelectWrappers.length; j++) {
      if (customSelectWrappers[j] !== wrapper) {
        customSelectWrappers[j]
          .querySelector(".custom-options")
          .classList.add("hidden");
        customSelectWrappers[j]
          .querySelector(".custom-select")
          .setAttribute("aria-expanded", "false");
        customSelectWrappers[j]
          .querySelector(".custom-select i")
          .classList.remove("rotate-180");
      }
    }

    var isHidden = optionsList.classList.toggle("hidden");
    selectBtn.setAttribute("aria-expanded", isHidden ? "false" : "true");
    icon.classList.toggle("rotate-180");
  });

  for (let k = 0; k < options.length; k++) {
    options[k].addEventListener("click", function () {
      selectedText.textContent = options[k].getAttribute("data-value");
      selectedText.classList.remove("text-slate-500", "dark:text-slate-400");
      selectedText.classList.add("text-slate-800", "dark:text-white");
      optionsList.classList.add("hidden");
      selectBtn.setAttribute("aria-expanded", "false");
      icon.classList.remove("rotate-180");
    });
  }
}

document.addEventListener("click", function () {
  for (let i = 0; i < customSelectWrappers.length; i++) {
    customSelectWrappers[i]
      .querySelector(".custom-options")
      .classList.add("hidden");
    customSelectWrappers[i]
      .querySelector(".custom-select")
      .setAttribute("aria-expanded", "false");
    customSelectWrappers[i]
      .querySelector(".custom-select i")
      .classList.remove("rotate-180");
  }
});

// Contact Form

var contactForm = document.querySelector("#contact form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    contactForm.reset();

    var selectedTexts = contactForm.querySelectorAll(".selected-text");
    if (selectedTexts[0]) {
      selectedTexts[0].textContent = "اختر نوع المشروع";
      selectedTexts[0].classList.remove("text-slate-800", "dark:text-white");
      selectedTexts[0].classList.add("text-slate-500", "dark:text-slate-400");
    }
    if (selectedTexts[1]) {
      selectedTexts[1].textContent = "اختر الميزانية";
      selectedTexts[1].classList.remove("text-slate-800", "dark:text-white");
      selectedTexts[1].classList.add("text-slate-500", "dark:text-slate-400");
    }

    var modal = document.createElement("div");
    modal.style.cssText =
      "position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(2,6,23,0.75);backdrop-filter:blur(6px);padding:1rem;";

    modal.innerHTML =
      '<div style="background:#1e293b;border:1px solid #334155;border-radius:1rem;padding:2rem;max-width:24rem;width:100%;text-align:center;box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);">' +
      '<div style="width:4rem;height:4rem;background:#10b981;border-radius:9999px;display:flex;align-items:center;justify-content:center;margin:0 auto 1.25rem;">' +
      '<i class="fa-solid fa-check" style="color:#ffffff;font-size:1.875rem;"></i>' +
      "</div>" +
      '<h3 style="color:#ffffff;font-size:1.25rem;font-weight:700;margin-bottom:0.5rem;">تم إرسال رسالتك بنجاح!</h3>' +
      '<p style="color:#94a3b8;font-size:0.875rem;margin-bottom:1.5rem;">شكراً لتواصلك. سأرد عليك في أقرب وقت ممكن.</p>' +
      '<button type="button" class="close-success-modal" style="background:linear-gradient(to right,var(--color-primary,#6366f1),var(--color-secondary,#8b5cf6));color:#ffffff;font-weight:600;padding:0.625rem 2rem;border-radius:0.75rem;border:none;cursor:pointer;">حسناً</button>' +
      "</div>";

    document.body.appendChild(modal);

    modal
      .querySelector(".close-success-modal")
      .addEventListener("click", function () {
        modal.remove();
      });

    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        modal.remove();
      }
    });
  });
}