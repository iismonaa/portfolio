document.addEventListener("DOMContentLoaded", () => {
  // ================= 1. ADMIN REJIMI (FAQAT TAHRIRLASH UCHUN LOGIN/PAROL) =================
  const DEFAULT_ADMIN_USER = "iismonaa";
  const DEFAULT_ADMIN_PASS = "muzawim";

  let storedAdminPass = localStorage.getItem("muzayyana_admin_pass") || DEFAULT_ADMIN_PASS;
  let isAdminMode = sessionStorage.getItem("muzayyana_is_admin") === "true";

  const adminAuthBtn = document.getElementById("admin-auth-btn");
  const adminBtnLabel = document.getElementById("admin-btn-label");
  const adminLockIcon = document.getElementById("admin-lock-icon");
  const adminToolbar = document.getElementById("admin-toolbar");
  const adminLoginModal = document.getElementById("admin-login-modal");
  const adminLoginForm = document.getElementById("admin-login-form");
  const adminLoginError = document.getElementById("admin-login-error");
  const adminPassInput = document.getElementById("admin-password");
  const togglePassVis = document.getElementById("toggle-pass-vis");

  function applyAdminVisibility() {
    const adminElements = document.querySelectorAll(".admin-only");
    if (isAdminMode) {
      adminToolbar.classList.remove("hidden");
      adminAuthBtn.classList.add("active-admin");
      adminBtnLabel.textContent = "Admin";
      adminLockIcon.className = "ri-shield-check-fill";
      adminElements.forEach((el) => el.classList.remove("hidden"));
    } else {
      adminToolbar.classList.add("hidden");
      adminAuthBtn.classList.remove("active-admin");
      adminBtnLabel.textContent = "Tahrirlash";
      adminLockIcon.className = "ri-lock-2-line";
      adminElements.forEach((el) => el.classList.add("hidden"));
      document.getElementById("add-project-panel").classList.add("hidden");
    }
    renderProjectsAndCarousel();
  }

  // Yuqoridagi "Tahrirlash" tugmasi bosilganda
  adminAuthBtn.addEventListener("click", () => {
    if (isAdminMode) {
      openSettingsModal();
    } else {
      adminLoginError.textContent = "";
      adminLoginForm.reset();
      adminLoginModal.classList.remove("hidden");
    }
  });

  document.getElementById("close-admin-login").addEventListener("click", () => {
    adminLoginModal.classList.add("hidden");
  });

  togglePassVis.addEventListener("click", () => {
    const isPass = adminPassInput.type === "password";
    adminPassInput.type = isPass ? "text" : "password";
    togglePassVis.innerHTML = isPass
      ? '<i class="ri-eye-off-line"></i>'
      : '<i class="ri-eye-line"></i>';
  });

  adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = document.getElementById("admin-username").value.trim();
    const p = adminPassInput.value;

    if (u === DEFAULT_ADMIN_USER && p === storedAdminPass) {
      isAdminMode = true;
      sessionStorage.setItem("muzayyana_is_admin", "true");
      adminLoginModal.classList.add("hidden");
      applyAdminVisibility();
    } else {
      adminLoginError.textContent = "❌ Login yoki parol noto'g'ri!";
    }
  });

  document.getElementById("admin-logout-btn").addEventListener("click", () => {
    isAdminMode = false;
    sessionStorage.removeItem("muzayyana_is_admin");
    applyAdminVisibility();
  });

  // ================= 2. PAROLNI YANGILASH (ESKI PAROL BILAN) =================
  const changePasswordForm = document.getElementById("change-password-form");
  const passChangeMsg = document.getElementById("pass-change-msg");

  changePasswordForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const oldP = document.getElementById("old-password").value;
    const newP = document.getElementById("new-password").value;
    const confP = document.getElementById("confirm-password").value;

    if (oldP !== storedAdminPass) {
      passChangeMsg.style.color = "#f43f5e";
      passChangeMsg.textContent = "❌ Eski parol noto'g'ri!";
      return;
    }
    if (newP.length < 4) {
      passChangeMsg.style.color = "#f43f5e";
      passChangeMsg.textContent = "❌ Yangi parol kamida 4 ta belgidan iborat bo'lsin.";
      return;
    }
    if (newP !== confP) {
      passChangeMsg.style.color = "#f43f5e";
      passChangeMsg.textContent = "❌ Yangi parollar mos kelmadi!";
      return;
    }

    storedAdminPass = newP;
    localStorage.setItem("muzayyana_admin_pass", newP);
    passChangeMsg.style.color = "#10b981";
    passChangeMsg.textContent = "✅ Parol muvaffaqiyatli o'zgartirildi!";
    changePasswordForm.reset();
  });

  // ================= 3. TUN / KUN REJIMI =================
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const htmlEl = document.documentElement;

  const savedTheme = localStorage.getItem("portfolio_theme") || "dark";
  htmlEl.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener("click", () => {
    const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio_theme", nextTheme);
    updateThemeIcon(nextTheme);
  });

  function updateThemeIcon(theme) {
    themeIcon.className = theme === "dark" ? "ri-sun-line" : "ri-moon-clear-line";
  }

  // ================= 4. TIL TANLASH (UZ / EN / RU) =================
  const translations = {
    uz: {
      nav_home: "Asosiy",
      nav_about: "Men haqimda",
      nav_services: "Yo'nalishlar",
      nav_projects: "Loyihalar",
      nav_contact: "Aloqa",
      hero_badge: "Frontend Dasturchi & UI/UX Ixlosmandi",
      hero_title_1: "Foydalanuvchilar",
      hero_title_2: "Sevadigan Zamonaviy",
      hero_title_3: "Veb Tajribalar Yarataman.",
      btn_hire: "Bog'lanish",
      btn_work: "Loyihalarim",
      stat_projects: "Loyiha",
      stat_age: "Yosh",
      stat_passion: "Ishtiyoq",
      about_tag: "SHAXSIY MA'LUMOTLAR",
      about_title: "Mening Ta'lim va IT Yo'lim",
      about_who: "Men kimman?",
      srv_tag: "NIMA QILA OLAMAN",
      srv_title: "Raqamli G'oyalarni Jonli Saytlarga Aylantiraman",
      srv_desc: "Yorqin ranglar, silliq animatsiyalar va barcha ekranlarga moslashuvchan dizayn orqali foydalanuvchilarga qulay veb-saytlar yarataman.",
      proj_tag: "PORTFOLIO",
      proj_title: "Mening Loyihalarim",
      btn_add_proj: "Netlify Loyiha Qo'shish",
      cnt_tag: "BOG'LANISH",
      cnt_title: "Keling, Birgalikda Ajoyib Loyiha Yaratamiz!",
      cnt_desc: "Ro'yxatdan o'ting yoki xabar qoldiring — ma'lumotlaringiz to'g'ridan-to'g'ri mening Telegram botimga yuboriladi!"
    },
    en: {
      nav_home: "Home",
      nav_about: "About Me",
      nav_services: "Services",
      nav_projects: "Projects",
      nav_contact: "Contact",
      hero_badge: "Frontend Developer & UI/UX Enthusiast",
      hero_title_1: "Designing Digital",
      hero_title_2: "Experiences That",
      hero_title_3: "Users Truly Love.",
      btn_hire: "Hire Me",
      btn_work: "Latest Work",
      stat_projects: "Projects",
      stat_age: "Years Old",
      stat_passion: "Passion",
      about_tag: "PERSONAL INFO",
      about_title: "My Education & IT Journey",
      about_who: "Who am I?",
      srv_tag: "WHAT I DO",
      srv_title: "Turning Digital Ideas Into Live Websites",
      srv_desc: "Crafting bright, responsive, and modern web interfaces that look great on every screen.",
      proj_tag: "PORTFOLIO",
      proj_title: "My Featured Projects",
      btn_add_proj: "Add Netlify Project",
      cnt_tag: "CONNECT",
      cnt_title: "Let's Build Something Amazing Together!",
      cnt_desc: "Register or leave a message — your details will be sent directly to my Telegram bot!"
    },
    ru: {
      nav_home: "Главная",
      nav_about: "Обо мне",
      nav_services: "Направления",
      nav_projects: "Проекты",
      nav_contact: "Контакты",
      hero_badge: "Frontend Разработчик & UI/UX Энтузиаст",
      hero_title_1: "Создаю Современные",
      hero_title_2: "Веб-Интерфейсы,",
      hero_title_3: "Которые Любят Пользователи.",
      btn_hire: "Связаться",
      btn_work: "Мои проекты",
      stat_projects: "Проекта",
      stat_age: "Лет",
      stat_passion: "Энтузиазм",
      about_tag: "ЛИЧНЫЕ ДАННЫЕ",
      about_title: "Моё Образование и Путь в IT",
      about_who: "Кто я?",
      srv_tag: "ЧТО Я ДЕЛАЮ",
      srv_title: "Превращаю Идеи в Живые Веб-Сайты",
      srv_desc: "Создаю яркие, адаптивные и современные веб-сайты для любых устройств.",
      proj_tag: "ПОРТФОЛИО",
      proj_title: "Мои Проекты",
      btn_add_proj: "Добавить проект Netlify",
      cnt_tag: "СВЯЗЬ",
      cnt_title: "Давайте Создадим Крутой Проект Вместе!",
      cnt_desc: "Зарегистрируйтесь или оставьте сообщение — данные придут в мой Telegram бот!"
    }
  };

  document.getElementById("lang-select").addEventListener("change", (e) => {
    const lang = e.target.value;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });
  });

  // ================= 5. INSTAGRAM PROFIL RASMI VA BIO SOZLASH =================
  const profileAvatar = document.getElementById("profile-avatar");
  const avatarInput = document.getElementById("avatar-input");
  const triggerAvatarUpload = document.getElementById("trigger-avatar-upload");
  const displayFullname = document.getElementById("display-fullname");
  const displayBio = document.getElementById("display-bio");
  const instaCardBio = document.getElementById("insta-card-bio");

  if (localStorage.getItem("muzayyana_avatar")) {
    profileAvatar.src = localStorage.getItem("muzayyana_avatar");
  }
  if (localStorage.getItem("muzayyana_name")) {
    displayFullname.textContent = localStorage.getItem("muzayyana_name");
  }
  if (localStorage.getItem("muzayyana_bio")) {
    displayBio.textContent = localStorage.getItem("muzayyana_bio");
  }
  if (localStorage.getItem("muzayyana_insta_bio")) {
    instaCardBio.innerHTML = localStorage.getItem("muzayyana_insta_bio").replace(/\n/g, "<br>");
  }

  triggerAvatarUpload.addEventListener("click", () => {
    if (!isAdminMode) return;
    avatarInput.click();
  });

  avatarInput.addEventListener("change", (e) => {
    if (!isAdminMode) return;
    handleImageUpload(e.target.files[0]);
  });

  function handleImageUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      profileAvatar.src = reader.result;
      localStorage.setItem("muzayyana_avatar", reader.result);
    };
    reader.readAsDataURL(file);
  }

  const settingsModal = document.getElementById("settings-modal");
  document.getElementById("open-settings-btn").addEventListener("click", openSettingsModal);
  document.getElementById("quick-edit-profile").addEventListener("click", openSettingsModal);
  document.getElementById("close-settings-btn").addEventListener("click", () => {
    settingsModal.classList.add("hidden");
  });

  function openSettingsModal() {
    if (!isAdminMode) return;
    document.getElementById("edit-fullname").value = displayFullname.textContent;
    document.getElementById("edit-main-bio").value = displayBio.textContent.trim();
    document.getElementById("edit-insta-bio").value = instaCardBio.innerText.trim();
    document.getElementById("profile-save-msg").textContent = "";
    settingsModal.classList.remove("hidden");
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  document.getElementById("profile-edit-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdminMode) return;

    const newName = document.getElementById("edit-fullname").value.trim();
    const newMainBio = document.getElementById("edit-main-bio").value.trim();
    const newInstaBio = document.getElementById("edit-insta-bio").value.trim();
    const modalFile = document.getElementById("modal-avatar-file").files[0];

    if (newName) {
      displayFullname.textContent = newName;
      localStorage.setItem("muzayyana_name", newName);
    }
    if (newMainBio) {
      displayBio.textContent = newMainBio;
      localStorage.setItem("muzayyana_bio", newMainBio);
    }
    if (newInstaBio) {
      instaCardBio.innerHTML = newInstaBio.replace(/\n/g, "<br>");
      localStorage.setItem("muzayyana_insta_bio", newInstaBio);
    }
    if (modalFile) {
      handleImageUpload(modalFile);
    }

    const msg = document.getElementById("profile-save-msg");
    msg.style.color = "#10b981";
    msg.textContent = "✅ Profil ma'lumotlari saqlandi!";
  });

  // ================= 6. LOYIHALAR KARUSELI VA NETLIFY QO'SHISH =================
  const defaultProjects = [
    {
      id: 1,
      title: "Neon Creative Agency UI",
      desc: "Zamonaviy raqamli agentlik uchun yorqin va animatsiyali veb-sahifa.",
      link: "https://netlify.com",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      tags: ["HTML5", "CSS3", "JavaScript"]
    },
    {
      id: 2,
      title: "EduPlatform — Meta IT Dashboard",
      desc: "Talabalar uchun qulay interfeys va dars jadvali veb-ilovasi.",
      link: "https://netlify.com",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      tags: ["Frontend", "Responsive", "UI/UX"]
    },
    {
      id: 3,
      title: "Muzayyana Store E-Commerce",
      desc: "Savat va filtrlash funksiyalariga ega interaktiv onlayn do'kon.",
      link: "https://netlify.com",
      img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=80",
      tags: ["JavaScript", "CSS Grid", "Netlify"]
    },
    {
      id: 4,
      title: "Beauty & Fashion Lookbook",
      desc: "Instagram uslubidagi galereya va zamonaviy tipografiyaga ega sayt.",
      link: "https://netlify.com",
      img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
      tags: ["HTML", "Modern CSS", "Animations"]
    }
  ];

  let projects = JSON.parse(localStorage.getItem("muzayyana_projects")) || defaultProjects;

  const projectsGrid = document.getElementById("projects-grid");
  const carouselTrack = document.getElementById("hero-carousel-track");
  const projectCountStat = document.getElementById("project-count-stat");

  function renderProjectsAndCarousel() {
    projectsGrid.innerHTML = "";
    carouselTrack.innerHTML = "";
    projectCountStat.textContent = projects.length;

    projects.forEach((proj) => {
      const card = document.createElement("div");
      card.className = "project-card";
      card.innerHTML = `
        <div class="project-img-wrap">
          <img src="${proj.img}" alt="${proj.title}" />
          ${
            isAdminMode
              ? `<button class="delete-proj-btn" data-id="${proj.id}" title="O'chirish"><i class="ri-delete-bin-line"></i></button>`
              : ""
          }
        </div>
        <div class="project-body">
          <h3>${proj.title}</h3>
          <p>${proj.desc}</p>
          <div class="proj-tags">
            ${proj.tags.map((t) => `<span class="proj-tag">${t}</span>`).join("")}
          </div>
          <a href="${proj.link}" target="_blank" class="btn-outline full-width">
            <span>Netlify'da Ko'rish</span>
            <i class="ri-external-link-line"></i>
          </a>
        </div>
      `;
      projectsGrid.appendChild(card);
    });

    const loopItems = [...projects, ...projects];
    loopItems.forEach((proj) => {
      const slide = document.createElement("div");
      slide.className = "carousel-slide";
      slide.innerHTML = `
        <img src="${proj.img}" alt="${proj.title}" />
        <div class="carousel-slide-info">
          <h4>${proj.title}</h4>
          <span>${proj.tags.join(" • ")}</span>
        </div>
      `;
      carouselTrack.appendChild(slide);
    });

    document.querySelectorAll(".delete-proj-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!isAdminMode) return;
        const id = Number(btn.dataset.id);
        projects = projects.filter((p) => p.id !== id);
        localStorage.setItem("muzayyana_projects", JSON.stringify(projects));
        renderProjectsAndCarousel();
      });
    });
  }

  const addProjectPanel = document.getElementById("add-project-panel");
  document.getElementById("toggle-add-project").addEventListener("click", () => {
    if (!isAdminMode) return;
    addProjectPanel.classList.toggle("hidden");
  });
  document.getElementById("cancel-add-project").addEventListener("click", () => {
    addProjectPanel.classList.add("hidden");
  });

  document.getElementById("new-project-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdminMode) return;

    const title = document.getElementById("proj-title").value.trim();
    const link = document.getElementById("proj-link").value.trim();
    const imgInput = document.getElementById("proj-img").value.trim();
    const tagsInput = document.getElementById("proj-tags").value.trim();
    const desc = document.getElementById("proj-desc").value.trim();

    projects.unshift({
      id: Date.now(),
      title,
      link,
      img: imgInput || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      tags: tagsInput ? tagsInput.split(",").map((t) => t.trim()) : ["Netlify", "Web"],
      desc
    });

    localStorage.setItem("muzayyana_projects", JSON.stringify(projects));
    renderProjectsAndCarousel();
    e.target.reset();
    addProjectPanel.classList.add("hidden");
  });

  // ================= 7. TELEGRAM BOT INTEGRATSIYASI =================
  let tgBotToken = localStorage.getItem("muzayyana_tg_token") || "";
  let tgChatId = localStorage.getItem("muzayyana_tg_chat_id") || "";

  const tgStatusText = document.getElementById("tg-status-text");
  const cfgBotTokenInput = document.getElementById("cfg-bot-token");
  const cfgChatIdInput = document.getElementById("cfg-chat-id");

  function updateTgStatus() {
    if (tgBotToken && tgChatId) {
      tgStatusText.textContent = "✅ Bot ulangan";
      tgStatusText.style.color = "#10b981";
    } else {
      tgStatusText.textContent = "Token va Chat ID ulash";
    }
    cfgBotTokenInput.value = tgBotToken;
    cfgChatIdInput.value = tgChatId;
  }
  updateTgStatus();

  document.getElementById("open-tg-config-btn").addEventListener("click", () => {
    if (!isAdminMode) return;
    openSettingsModal();
    document.querySelector('[data-tab="tab-telegram"]').click();
  });

  document.getElementById("telegram-config-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdminMode) return;
    tgBotToken = cfgBotTokenInput.value.trim();
    tgChatId = cfgChatIdInput.value.trim();
    localStorage.setItem("muzayyana_tg_token", tgBotToken);
    localStorage.setItem("muzayyana_tg_chat_id", tgChatId);
    updateTgStatus();

    const cfgMsg = document.getElementById("tg-cfg-msg");
    cfgMsg.style.color = "#10b981";
    cfgMsg.textContent = "✅ Telegram Bot sozlamalari saqlandi!";
  });

  const tgContactForm = document.getElementById("telegram-contact-form");
  const tgFeedback = document.getElementById("tg-feedback");

  tgContactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!tgBotToken || !tgChatId) {
      tgFeedback.style.color = "#f59e0b";
      tgFeedback.textContent = "⚠️ Telegram bot hali ulanmagan. Admin rejimida Token va Chat ID kiriting.";
      return;
    }

    const name = document.getElementById("tg-user-name").value.trim();
    const contact = document.getElementById("tg-user-contact").value.trim();
    const topic = document.getElementById("tg-user-topic").value;
    const message = document.getElementById("tg-user-message").value.trim();

    const text = `🌟 <b>Yangi ro'yxatdan o'tish / xabar (Muzayyana Portfolio)</b>\n\n👤 <b>Ism:</b> ${name}\n📞 <b>Aloqa:</b> ${contact}\n📌 <b>Mavzu:</b> ${topic}\n💬 <b>Xabar:</b> ${message}`;

    const submitBtn = document.getElementById("tg-submit-btn");
    submitBtn.disabled = true;

    try {
      const res = await fetch(`https://api.telegram.org/bot${tgBotToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: tgChatId,
          text,
          parse_mode: "HTML"
        })
      });

      if (res.ok) {
        tgFeedback.style.color = "#10b981";
        tgFeedback.textContent = "✅ Ma'lumotlaringiz Telegram botga yuborildi!";
        tgContactForm.reset();
      } else {
        throw new Error("Telegram API error");
      }
    } catch (err) {
      tgFeedback.style.color = "#f43f5e";
      tgFeedback.textContent = "❌ Xatolik! Bot Token yoki Chat ID ni tekshiring.";
    } finally {
      submitBtn.disabled = false;
    }
  });

  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    document.getElementById("nav-links").classList.toggle("open");
  });

  // Boshlang'ich ko'rinishni qo'llash (hamma uchun ochiq sayt)
  applyAdminVisibility();
});