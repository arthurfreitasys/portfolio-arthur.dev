(() => {
  const root = document.documentElement;
  const header = document.querySelector(".site-header");
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = document.getElementById("copy-email-label");
  const apiTabs = document.querySelectorAll(".api-tab");
  const apiOutput = document.getElementById("api-code-output");
  const navLinks = document.querySelectorAll(".nav-link");

  // 1. Theme toggle (Light default, respects saved preference)
  const THEME_KEY = "arthur-dev-theme";
  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", isDark ? "dark" : "light");
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Ativar modo claro" : "Ativar modo escuro"
      );
    }
  };

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  } else {
    applyTheme("light");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  // 2. Sticky header scroll state
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 3. Mobile menu drawer
  const setMenuOpen = (open) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Fechar menu de navegação" : "Abrir menu de navegação"
    );
    mobileDrawer.hidden = !open;
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  // 4. Interactive LutaCerta API preview tabs (baseado no repositorio LutaCerta)
  const ENDPOINT_SAMPLES = {
    "post-lutadores": `<span class="code-status">HTTP/1.1 201 Created</span> · <span class="code-muted">PostgreSQL (Supabase)</span>
{
  "nome": "Carlos Prates",
  "apelido": "The Nightmare",
  "categoriaPeso": "MEIO_MEDIO",
  "vitorias": 22, "derrotas": 6, "empates": 0,
  "paisOrigem": "Brasil"
}`,
    "get-lutadores": `<span class="code-status">HTTP/1.1 200 OK</span> · <span class="code-muted">?page=0&amp;size=10&amp;sort=nome,asc</span>
{
  "content": [
    { "nome": "Carlos Prates", "categoria": "MEIO_MEDIO" }
  ],
  "mapper": "MapStruct (RequestDTO / ResponseDTO)",
  "errors": "@RestControllerAdvice (400 / 404 / 500)"
}`,
    mockito: `<span class="code-status">PASSED</span> · <span class="code-muted">./mvnw test (Mockito)</span>
✓ LutaServiceTest     — regra de lutadores iguais
✓ LutadorServiceTest  — remocao com historico
✓ EventoServiceTest   — criacao, busca e atualizacao`
  };

  apiTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-endpoint");
      if (!key || !ENDPOINT_SAMPLES[key] || !apiOutput) return;

      apiTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      apiOutput.innerHTML = `<code>${ENDPOINT_SAMPLES[key]}</code>`;
    });
  });

  // 5. Copy email to clipboard
  if (copyBtn && copyLabel) {
    let resetTimer = null;
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "arthur.freitasys@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.classList.add("is-copied");
        copyLabel.textContent = "Copiado!";
      } catch {
        window.location.href = `mailto:${email}`;
        return;
      }

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBtn.classList.remove("is-copied");
        copyLabel.textContent = "Copiar e-mail";
      }, 2200);
    });
  }

  // 6. Active navigation highlight on scroll & click (including bottom Contato section)
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", Boolean(id) && link.getAttribute("href") === `#${id}`);
    });
  };

  if (sections.length && navLinks.length) {
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const href = link.getAttribute("href") || "";
        if (href.startsWith("#")) setActiveNav(href.slice(1));
      });
    });

    const updateActiveOnScroll = () => {
      const scrollPos = window.scrollY;
      const nearBottom =
        window.innerHeight + scrollPos >= document.documentElement.scrollHeight - 24;

      if (nearBottom) {
        setActiveNav("contato");
        return;
      }

      if (scrollPos < 140) {
        setActiveNav("");
        return;
      }

      let currentId = "";
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 160) {
          currentId = section.getAttribute("id") || "";
        }
      }
      setActiveNav(currentId === "inicio" ? "" : currentId);
    };

    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    updateActiveOnScroll();
  }
})();
