// ==UserScript==
// @name        Welcome to the Archive - An AO3 Theme (overhauled)
// @namespace   Violentmonkey Scripts
// @match       https://archiveofourown.org/*
// @grant       none
// @version     2.7
// @author      Vi
// @description A flat, elegant theme for Archive of our Own. Green. Overhauled version.
// @icon        https://i.pinimg.com/1200x/b5/a2/29/b5a2296b7bf79b0913732a8b3489ebdd.jpg
// ==/UserScript==

(function () {
  // Load saved configuration or default
  var savedTheme = localStorage.getItem("wtta_theme") || "Auto";
  var savedFontSize = localStorage.getItem("wtta_fontsize") || "120";

  // System preference check
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var useDarkMode = savedTheme === "Dark" || (savedTheme === "Auto" && prefersDark);

  // Theme variable configurations
  var accentColor = "#73bf87";
  var offWhite = "#e9f0ea";
  var offWhiteFocus = "#434a44";
  var textColor = "#1e211f";
  var textColorFocus = "#f5faf6";
  var backgroundColor = "#ffffff";

  if (useDarkMode) {
    accentColor = "#367753";
    offWhite = "#1e2c23";
    offWhiteFocus = "#3b5745";
    textColor = "#dddad6";
    textColorFocus = "#d6eada";
    backgroundColor = "#191a1a";
  }

  function injectFont(url) {
    const link = document.createElement("link");
    link.href = url;
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }

  injectFont("https://fonts.googleapis.com/css2?family=Fleur+De+Leah&display=swap");
  injectFont("https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap");

  function addCSS(css) {
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
  }

  // 1. Core Stylesheet Injection
  addCSS(`
    body, html {
      background-color: ${backgroundColor} !important;
      font-family: "Outfit", sans-serif !important;
      color: ${textColor} !important;
    }
    p, blockquote, .userstuff {
      color: ${textColor} !important;
      font-size: ${savedFontSize}% !important;
    }
    h1, h2, h3, h4, h5, h6, .heading { font-family: "Outfit", sans-serif !important; color: ${textColor} !important; }

    a, a:link, a:visited { color: ${accentColor} !important; text-decoration: none; }
    a:hover, a:focus { color: ${textColorFocus} !important; }
    .wrapper { box-shadow: none !important; background: transparent !important; }

    #header, .primary, #header .actions a {
      background: ${accentColor} !important;
      box-shadow: none !important;
      border: none !important;
    }

    header h1 a span {
      font-family: 'Fleur De Leah', cursive !important;
      font-size: 180% !important;
      padding: 1rem;
      color: ${backgroundColor} !important;
    }
    header h1 { padding-top: 1rem !important; }
    .logo, header h1 a sup { display: none !important; }

    /* Top-level header links (visible on the green bar) */
    #header .primary .menu .dropdown-toggle,
    #header .primary .menu > li > a,
    #header #greeting .dropdown-toggle,
    #header #greeting > li > a,
    #header .menu .dropdown-toggle:link,
    #header .menu > li > a:link {
      color: ${textColorFocus} !important;
      background: transparent !important;
    }

    /* Dropdown container styling */
    #header .menu, #header .dropdown-menu, .dropdown-menu, #header .menu .dropdown-menu {
      background: ${offWhite} !important;
      border: 1px solid ${accentColor} !important;
    }

    /* Ensure links INSIDE dropdowns use readable text color */
    #header .dropdown-menu a,
    #header .menu .dropdown-menu a,
    #header .menu .dropdown-menu a:link,
    #header .menu .dropdown-menu a:visited,
    .dropdown-menu li a,
    #header .menu li ul a {
      color: ${textColor} !important;
      background: transparent !important;
    }

    /* Hover state for sub-menu items */
    #header .menu a:hover,
    #header .dropdown-menu a:hover,
    .dropdown-menu li a:hover,
    #header .menu li ul a:hover {
      background: ${offWhiteFocus} !important;
      color: ${textColorFocus} !important;
    }

    /* Force header search wrapper div to be completely transparent */
    #header .search,
    #header li.search,
    #header #search,
    #search,
    #search form,
    #search fieldset {
      background: transparent !important;
      background-color: transparent !important;
      border: none !important;
      box-shadow: none !important;
    }

    #search .button, #search a, #header .search input[type="submit"] {
      color: ${textColorFocus} !important;
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
    }

    /* Buttons & Navigation Base State */
    input.button, input[type="submit"], button, a.button, .action a, .actions a, .navigation a, .pagination a, .current, span.disabled {
      background: ${offWhite} !important;
      border: 1px solid ${offWhite} !important;
      color: ${accentColor} !important;
      font-family: "Outfit", sans-serif !important;
      border-radius: 4px !important;
      box-shadow: none !important;
      transition: background 0.15s ease, color 0.15s ease !important;
    }

    input.button:hover, input[type="submit"]:hover, button:hover, a.button:hover,
    .action a:hover, .actions a:hover, .navigation a:hover, .pagination a:hover,
    input.button:focus, input[type="submit"]:focus, button:focus, a.button:focus,
    .action a:focus, .actions a:focus, .navigation a:focus, .pagination a:focus,
    input.button:active, input[type="submit"]:active, button:active, a.button:active {
      background: ${offWhiteFocus} !important;
      color: ${textColorFocus} !important;
      border: 1px solid transparent !important;
      box-shadow: none !important;
      outline: none !important;
    }

    input.text, input[type="text"], textarea, select {
      background: ${backgroundColor} !important;
      border: 1px solid ${accentColor} !important;
      color: ${textColor} !important;
    }

    #dashboard, .dashboard, #dashboard.own { border: none !important; background: transparent !important; }
    #dashboard a, .dashboard a { color: ${textColor} !important; }
    #dashboard .current, .dashboard .current { background: ${accentColor} !important; color: ${textColorFocus} !important; }

    .filters, .filters fieldset, fieldset, .filters .group { background-color: ${offWhite} !important; border: none !important; }
    .filters legend, .filters h4, .filters .expander { color: ${accentColor} !important; }

    li.relationships a, a.tag { background-color: ${offWhite} !important; color: ${textColor} !important; }
    a.tag:hover, li.relationships a:hover { background: ${offWhiteFocus} !important; color: ${textColorFocus} !important; }

    .blurb, li.blurb, .comment, li.comment {
      background: ${backgroundColor} !important;
      border: 1px solid ${offWhite} !important;
    }

    .viewed, h4.viewed, .history, .blurb h4.history, [class*="history"] {
      background: ${offWhite} !important;
      background-color: ${offWhite} !important;
      color: ${textColor} !important;
      border: none !important;
      box-shadow: none !important;
    }

    #footer { background: ${offWhiteFocus} !important; color: ${textColorFocus} !important; }
    #footer a { color: ${textColorFocus} !important; }

    /* Modern Redesigned Settings Container Stylesheet overrides */
    .wtta-settings-menu {
      display: none !important;
      flex-direction: column !important;
      padding: 16px !important;
      min-width: 220px !important;
      border-radius: 4px !important;
      gap: 14px !important;
      box-shadow: 0 6px 16px rgba(0,0,0,0.2) !important;
      position: absolute !important;
      z-index: 1000 !important;
    }

    .wtta-settings-menu.wtta-open {
      display: flex !important;
    }

    #header .wtta-settings-menu li,
    .wtta-settings-menu li {
      display: block !important;
      background: transparent !important;
      border: none !important;
      padding: 0 !important;
      margin: 0 !important;
      float: none !important;
    }

    .wtta-setting-block {
      display: flex !important;
      flex-direction: column !important;
      width: 100% !important;
    }

    .wtta-setting-block .wtta-label-text {
      font-family: "Outfit", sans-serif !important;
      font-size: 0.8rem !important;
      font-weight: 700 !important;
      letter-spacing: 0.05em !important;
      text-transform: uppercase !important;
      margin-bottom: 6px !important;
      color: ${textColor} !important;
      background: transparent !important;
      border: none !important;
      padding: 0 !important;
      display: inline-block !important;
    }

    .wtta-setting-block select,
    .wtta-setting-block input[type="number"] {
      font-family: "Outfit", sans-serif !important;
      background: ${backgroundColor} !important;
      border: 1px solid ${accentColor} !important;
      color: ${textColor} !important;
      padding: 6px 10px !important;
      border-radius: 4px !important;
      font-size: 0.95rem !important;
      width: 100% !important;
      box-sizing: border-box !important;
      outline: none !important;
      -webkit-appearance: none !important;
      appearance: none !important;
    }

    .wtta-setting-block select {
      background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='10' fill='%2373bf87'><polygon points='0,2 10,2 5,8'/></svg>") !important;
      background-repeat: no-repeat !important;
      background-position: right 12px center !important;
      padding-right: 32px !important;
    }
  `);

  // 2. Dynamic Settings Menu Generation
  function injectSettingsMenu() {
    const primaryNavMenu = document.querySelector("#header ul.primary.navigation");
    if (!primaryNavMenu || document.getElementById("wtta-settings-item")) return;

    const settingsLi = document.createElement("li");
    settingsLi.id = "wtta-settings-item";
    settingsLi.className = "dropdown";

    const toggleLink = document.createElement("a");
    toggleLink.className = "dropdown-toggle";
    toggleLink.href = "#";
    toggleLink.innerHTML = "WttA settings";

    const dropdownUl = document.createElement("ul");
    dropdownUl.className = "dropdown-menu wtta-settings-menu";

    const themeRow = document.createElement("li");
    themeRow.className = "wtta-setting-block";
    themeRow.innerHTML = `
      <span class="wtta-label-text">Theme</span>
      <select id="wtta-theme-select">
        <option value="Auto" ${savedTheme === "Auto" ? "selected" : ""}>Auto</option>
        <option value="Light" ${savedTheme === "Light" ? "selected" : ""}>Light</option>
        <option value="Dark" ${savedTheme === "Dark" ? "selected" : ""}>Dark</option>
      </select>
    `;

    const fontRow = document.createElement("li");
    fontRow.className = "wtta-setting-block";
    fontRow.innerHTML = `
      <span class="wtta-label-text">Font Size (%)</span>
      <input type="number" id="wtta-font-input" min="80" max="200" step="5" value="${savedFontSize}">
    `;

    dropdownUl.appendChild(themeRow);
    dropdownUl.appendChild(fontRow);
    settingsLi.appendChild(toggleLink);
    settingsLi.appendChild(dropdownUl);
    primaryNavMenu.appendChild(settingsLi);

    toggleLink.addEventListener("click", (e) => {
      e.preventDefault();
      dropdownUl.classList.toggle("wtta-open");
    });

    document.addEventListener("click", (e) => {
      if (!settingsLi.contains(e.target)) {
        dropdownUl.classList.remove("wtta-open");
      }
    });

    document.getElementById("wtta-theme-select").addEventListener("change", (e) => {
      localStorage.setItem("wtta_theme", e.target.value);
      window.location.reload();
    });

    document.getElementById("wtta-font-input").addEventListener("change", (e) => {
      localStorage.setItem("wtta_fontsize", e.target.value);
      window.location.reload();
    });
  }

  // 3. Continuous Element Enforcement Loop
  function enforceThemeElements() {
    injectSettingsMenu();

    // Dynamically look up username and ensure "Saved for Later" is injected into the profile dropdown
    const userLinkElement = document.querySelector("#greeting .user .dropdown > a");
    if (userLinkElement && !document.getElementById("wtta-saved-for-later")) {
      const hrefParts = userLinkElement.href.split("/");
      const userName = hrefParts[4];

      if (userName) {
        const greetingMenu = document.querySelector("#greeting .user .dropdown ul");
        if (greetingMenu) {
          const savedForLaterLink = `https://archiveofourown.org/users/${userName}/readings?show=to-read`;
          const savedForLaterLinkElement = document.createElement("a");
          savedForLaterLinkElement.href = savedForLaterLink;
          savedForLaterLinkElement.innerHTML = "Saved for Later";

          const savedForLaterElement = document.createElement("li");
          savedForLaterElement.id = "wtta-saved-for-later";
          savedForLaterElement.appendChild(savedForLaterLinkElement);

          // Insert right under "My History" (position index 5)
          greetingMenu.insertBefore(savedForLaterElement, greetingMenu.children[5]);
        }
      }
    }

    // Check if link is inside a nested list structure typical of submenus/dropdowns
    const headerLinks = document.querySelectorAll('#header .primary .menu a, #header #greeting a, .dropdown-toggle');
    headerLinks.forEach(link => {
      if (!link.closest('.dropdown-menu') && !link.closest('ul ul')) {
        link.style.setProperty('color', textColorFocus, 'important');
        link.style.setProperty('background', 'transparent', 'important');
      } else {
        // Enforce the dropdown sub-menu contrast layout rule
        link.style.setProperty('color', textColor, 'important');
      }
    });

    const searchContainers = document.querySelectorAll('#header .search, #header li.search, #search, #search form, #search fieldset');
    searchContainers.forEach(container => {
      container.style.setProperty('background', 'transparent', 'important');
      container.style.setProperty('background-color', 'transparent', 'important');
      container.style.setProperty('border', 'none', 'important');
      container.style.setProperty('box-shadow', 'none', 'important');
    });

    const potentialHistoryElements = document.querySelectorAll('.blurb *, .viewed, [class*="history"], [class*="own"]');
    potentialHistoryElements.forEach(elem => {
      if (elem.textContent && elem.textContent.includes("Last visited")) {
        elem.style.setProperty('background', offWhite, 'important');
        elem.style.setProperty('background-color', offWhite, 'important');
        elem.style.setProperty('color', textColor, 'important');
        elem.style.setProperty('border', 'none', 'important');
        elem.style.setProperty('box-shadow', 'none', 'important');
      }
    });
  }

  // Run immediately
  enforceThemeElements();

  // Run continuously to intercept rendering updates
  const observer = new MutationObserver(() => {
    enforceThemeElements();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  const logoTextCheck = document.querySelector("header > h1 > a > span");
  if (logoTextCheck) {
    logoTextCheck.innerHTML = "Welcome to the Archive~";
  }
})();
