// Apply the saved theme, falling back to light, before the page is painted.
    try {
      const savedTheme = localStorage.getItem("keerthi-theme");
      document.documentElement.dataset.theme = savedTheme === "dark" ? "dark" : "light";
    } catch (error) {
      document.documentElement.dataset.theme = "light";
    }
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.content = document.documentElement.dataset.theme === "light" ? "#F8FAFD" : "#0B1724";
    }
