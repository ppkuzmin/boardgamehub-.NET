document.addEventListener("DOMContentLoaded", async () => {
  // ---------- Mobile (burger) menu ----------
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks  = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  // ---------- AUTH INIT ----------
  let user = null;

  if (typeof fetchMe === "function") {
    try {
      user = await fetchMe(); // 👈 истина от бекенда
    } catch {
      user = null;
    }
  }

  setupAuthNav(user);
  guardTrackerPage(user);

  // ---------- FUNCTIONS ----------

  function setupAuthNav(user) {
    const navLinks = document.querySelector(".nav-links");
    if (!navLinks) return;

    // Tracker link
    const trackerLink = Array.from(navLinks.querySelectorAll("a"))
      .find(a => a.getAttribute("href") === "tracker.html");
    if (trackerLink) {
      trackerLink.parentElement.style.display = user ? "" : "none";
    }

    // Cleanup legacy links
    ["comments.html", "contacts.html"].forEach(href => {
      const a = Array.from(navLinks.querySelectorAll("a"))
        .find(x => x.getAttribute("href") === href);
      if (a) a.parentElement.remove();
    });

    // Existing auth links
    const existingLogin = Array.from(navLinks.querySelectorAll("a"))
      .find(a => a.getAttribute("href") === "login.html");
    const existingRegister = Array.from(navLinks.querySelectorAll("a"))
      .find(a => a.getAttribute("href") === "register.html");
    const existingLogout = navLinks.querySelector("[data-logout]");

    if (!user) {
      // ----- GUEST -----
      if (existingLogout) existingLogout.closest("li")?.remove();

      if (!existingLogin) {
        const li = document.createElement("li");
        li.innerHTML = `<a href="login.html">Login</a>`;
        navLinks.appendChild(li);
      }

      if (!existingRegister) {
        const li = document.createElement("li");
        li.innerHTML = `<a href="register.html">Register</a>`;
        navLinks.appendChild(li);
      }
    } else {
      // ----- LOGGED IN -----
      if (existingLogin) existingLogin.closest("li")?.remove();
      if (existingRegister) existingRegister.closest("li")?.remove();

      if (!existingLogout) {
        const li = document.createElement("li");
        const email = user.email || "user";
        li.innerHTML = `<a href="#" data-logout title="${email}">Logout</a>`;
        navLinks.appendChild(li);

        li.querySelector("[data-logout]").addEventListener("click", async (e) => {
          e.preventDefault();
          if (typeof backendLogout === "function") await backendLogout();
          else if (typeof logoutUser === "function") logoutUser();
          window.location.href = "index.html";
        });
      }
    }
  }

  function guardTrackerPage(user) {
    const isTracker = window.location.pathname.endsWith("tracker.html");
    if (!isTracker) return;

    if (!user) {
      window.location.href = "login.html";
    }
  }
});
