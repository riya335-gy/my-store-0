
(function () {
  "use strict";

  const HISTORY_KEY = "google-browser-history";
  const THEME_KEY = "google-browser-theme";
  const MAX_HISTORY = 12;

  const root = document.documentElement;
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  const historyList = document.getElementById("historyList");
  const emptyHistory = document.getElementById("emptyHistory");
  const clearHistory = document.getElementById("clearHistory");
  const themeBtn = document.getElementById("themeBtn");

  function notify(message) {
    if (
      typeof Webdroid !== "undefined" &&
      typeof Webdroid.toast === "function"
    ) {
      Webdroid.toast(message);
    }
  }

  function openExternal(url) {
    try {
      const parsed = new URL(url);

      if (parsed.protocol !== "https:") {
        notify("Only secure HTTPS links are allowed.");
        return;
      }

      if (
        typeof Webdroid !== "undefined" &&
        typeof Webdroid.openUrl === "function"
      ) {
        Webdroid.openUrl(parsed.href);
      } else {
        notify("External browser is unavailable.");
      }
    } catch (error) {
      notify("Unable to open this link.");
    }
  }

  function readHistory() {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);
      const data = saved ? JSON.parse(saved) : [];

      if (!Array.isArray(data)) return [];

      return data
        .filter(item =>
          typeof item === "string" &&
          item.length > 0 &&
          item.length <= 300
        )
        .slice(0, MAX_HISTORY);
    } catch (error) {
      return [];
    }
  }

  function saveHistory(history) {
    try {
      localStorage.setItem(
        HISTORY_KEY,
        JSON.stringify(history.slice(0, MAX_HISTORY))
      );
    } catch (error) {
      notify("Could not save search history.");
    }
  }

  function addHistory(query) {
    const history = readHistory().filter(
      item => item.toLowerCase() !== query.toLowerCase()
    );

    history.unshift(query);
    saveHistory(history);
    renderHistory();
  }

  function searchGoogle(query) {
    const cleanQuery = String(query).trim();

    if (!cleanQuery || cleanQuery.length > 300) {
      notify("Enter a valid search.");
      return;
    }

    if (/[\u0000-\u001F\u007F]/.test(cleanQuery)) {
      notify("Invalid search text.");
      return;
    }

    addHistory(cleanQuery);

    const url =
      "https://www.google.com/search?q=" +
      encodeURIComponent(cleanQuery);

    openExternal(url);
  }

  function renderHistory() {
    const history = readHistory();

    historyList.replaceChildren();
    emptyHistory.hidden = history.length > 0;

    history.forEach((query, index) => {
      const item = document.createElement("div");
      item.className = "history-item";

      const icon = document.createElement("span");
      icon.textContent = "◷";
      icon.setAttribute("aria-hidden", "true");

      const searchButton = document.createElement("button");
      searchButton.className = "history-search";
      searchButton.type = "button";
      searchButton.textContent = query;

      searchButton.addEventListener("click", function () {
        searchInput.value = query;
        searchGoogle(query);
      });

      const deleteButton = document.createElement("button");
      deleteButton.className = "history-delete";
      deleteButton.type = "button";
      deleteButton.textContent = "×";
      deleteButton.setAttribute("aria-label", "Delete search");

      deleteButton.addEventListener("click", function () {
        const updated = readHistory();
        updated.splice(index, 1);
        saveHistory(updated);
        renderHistory();
      });

      item.append(icon, searchButton, deleteButton);
      historyList.appendChild(item);
    });
  }

  function setTheme(theme, save) {
    if (theme === "dark" || theme === "light") {
      root.dataset.theme = theme;
    } else {
      root.removeAttribute("data-theme");
    }

    if (save) {
      try {
        if (theme === "system") {
          localStorage.removeItem(THEME_KEY);
        } else {
          localStorage.setItem(THEME_KEY, theme);
        }
      } catch (error) {
        notify("Could not save theme preference.");
      }
    }

    themeBtn.textContent =
      theme === "light" ? "☀" :
      theme === "dark" ? "☾" : "◐";

    themeBtn.setAttribute(
      "aria-label",
      "Current theme: " + theme
    );
  }

  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    searchGoogle(searchInput.value);
  });

  document.querySelectorAll(".shortcut").forEach(button => {
    button.addEventListener("click", function () {
      const url = button.dataset.url;
      openExternal(url);
    });
  });

  clearHistory.addEventListener("click", function () {
    try {
      localStorage.removeItem(HISTORY_KEY);
      renderHistory();
      notify("Search history cleared.");
    } catch (error) {
      notify("Could not clear history.");
    }
  });

  themeBtn.addEventListener("click", function () {
    const current = root.dataset.theme || "system";

    const next =
      current === "system" ? "light" :
      current === "light" ? "dark" : "system";

    setTheme(next, true);
    notify("Theme: " + next);
  });

  let savedTheme = "system";

  try {
    const storedTheme = localStorage.getItem(THEME_KEY);

    if (
      storedTheme === "dark" ||
      storedTheme === "light"
    ) {
      savedTheme = storedTheme;
    }
  } catch (error) {
    savedTheme = "system";
  }

  setTheme(savedTheme, false);
  renderHistory();
})();
