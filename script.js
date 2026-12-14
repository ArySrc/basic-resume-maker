// =========================================================
// 1. DEFAULT STATE & NATURAL MINIMAL SAMPLE DATA
// =========================================================
const STORAGE_KEY = "resume-studio-data-v3";

const SECTION_LABELS = {
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  projects: "Projects & Portfolio",
  certifications: "Certifications",
  achievements: "Honors & Awards",
  languages: "Languages",
  interests: "Interests & Activities"
};

function createBlankState() {
  return {
    personal: {
      fullName: "",
      title: "",
      email: "",
      phone: "",
      location: "",
      summary: "",
      link1: "",
      link2: "",
      link3: "",
      link4: "",
      photo: "",
      showPhoto: true,
      showPhone: true,
      showLocation: true,
      showLink1: true,
      showLink2: true,
      showLink3: true,
      showLink4: true
    },
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    achievements: [],
    extra: {
      languages: "",
      interests: ""
    },
    design: {
      template: "modern",
      font: "sans",
      fontSize: "10.5pt",
      margin: "16mm",
      lineHeight: "1.50",
      accent: "#111827",
      sectionOrder: [
        "experience",
        "education",
        "skills",
        "projects",
        "certifications",
        "achievements",
        "languages",
        "interests"
      ],
      visibleSections: {
        experience: true,
        education: true,
        skills: true,
        projects: true,
        certifications: true,
        achievements: true,
        languages: false,
        interests: false
      }
    }
  };
}

const SAMPLE_DATA = {
  personal: {
    fullName: "Christina Sebastian",
    title: "UI UX Designer",
    email: "christina1992@gmail.com",
    phone: "+00 9876543210",
    location: "123 Main Street, Cityville, State 12345 United States",
    summary: "Designs digital interfaces and user experiences that are intuitive, visually appealing, and improve user satisfaction and engagement across web and mobile platforms.",
    link1: "portfolio.com/christina",
    link2: "linkedin.com/in/christina",
    link3: "designsite.com/christina",
    link4: "",
    photo: "sample-avatar.jpg",
    showPhoto: true,
    showPhone: true,
    showLocation: true,
    showLink1: true,
    showLink2: true,
    showLink3: true,
    showLink4: false
  },
  experience: [
    {
      id: "exp-1",
      jobTitle: "UI UX Designer",
      company: "ABC Company Inc.",
      employmentType: "Full-time",
      location: "San Francisco, CA",
      startDate: "Jan 2023",
      endDate: "",
      current: true,
      description: "Designed web and mobile interfaces, established reusable component libraries, and collaborated with developers to deliver clean user experiences."
    },
    {
      id: "exp-2",
      jobTitle: "UI UX Designer",
      company: "XYZ Company Inc.",
      employmentType: "Full-time",
      location: "New York, NY",
      startDate: "Jan 2020",
      endDate: "Dec 2022",
      current: false,
      description: "Created wireframes, prototypes, and user flows for customer-facing web applications."
    }
  ],
  education: [
    {
      id: "edu-1",
      institution: "XYZ University",
      degree: "Bachelor of Design",
      field: "Interaction & Visual Design",
      startYear: "Jan 2017",
      endYear: "Jan 2020",
      grade: "Honors Graduate",
      description: "Studies in user interaction, typography, and visual communication."
    }
  ],
  skills: [
    "Figma",
    "Adobe XD",
    "Sketch",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Adobe Premiere Pro",
    "Adobe After Effects"
  ],
  projects: [
    {
      id: "proj-1",
      name: "Mobile Banking Application",
      context: "Client Project",
      tools: "Figma, Prototyping",
      url: "projectsite.com/mobile-banking",
      description: "Redesigned account overview and money transfer flow for improved usability."
    },
    {
      id: "proj-2",
      name: "Accessible Design System",
      context: "Design Resource",
      tools: "Figma, Design Tokens",
      url: "projectsite.com/design-system",
      description: "Component library and style guide focused on WCAG accessibility standards."
    }
  ],
  certifications: [
    {
      id: "cert-1",
      name: "Professional UX Design Certificate",
      issuer: "Design Institute",
      date: "2022",
      url: "credentials.com/verify-ux"
    }
  ],
  achievements: [
    {
      id: "ach-1",
      title: "Design Excellence Recognition",
      type: "Annual Awards",
      date: "2023",
      description: "Recognized for clarity and simplicity in consumer mobile interface design."
    }
  ],
  extra: {
    languages: "English (Fluent), Spanish (Conversational)",
    interests: "Typography, Architecture, Photography, Hiking"
  },
  design: {
    template: "modern",
    font: "sans",
    fontSize: "10.5pt",
    margin: "16mm",
    lineHeight: "1.50",
    accent: "#111827",
    sectionOrder: [
      "experience",
      "education",
      "skills",
      "projects",
      "certifications",
      "achievements",
      "languages",
      "interests"
    ],
    visibleSections: {
      experience: true,
      education: true,
      skills: true,
      projects: true,
      certifications: true,
      achievements: true,
      languages: false,
      interests: false
    }
  }
};

let state = loadState();

// =========================================================
// 2. HELPERS & STORAGE
// =========================================================
function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeUrl(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return "";
  if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

// Display URL cleanly as website.com/username
function formatUrlLabel(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return "";
  return trimmed
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/$/, "");
}

function mergeWithDefaults(parsed) {
  const base = createBlankState();
  if (!parsed || typeof parsed !== "object") return base;

  return {
    personal: { ...base.personal, ...(parsed.personal || {}) },
    experience: Array.isArray(parsed.experience) ? parsed.experience : [],
    education: Array.isArray(parsed.education) ? parsed.education : [],
    skills: Array.isArray(parsed.skills)
      ? parsed.skills
      : typeof parsed.skills === "object"
      ? Object.values(parsed.skills).flat()
      : [],
    projects: Array.isArray(parsed.projects) ? parsed.projects : [],
    certifications: Array.isArray(parsed.certifications) ? parsed.certifications : [],
    achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
    extra: { ...base.extra, ...(parsed.extra || {}) },
    design: {
      ...base.design,
      ...(parsed.design || {}),
      visibleSections: {
        ...base.design.visibleSections,
        ...((parsed.design && parsed.design.visibleSections) || {})
      }
    }
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createBlankState();
    return mergeWithDefaults(JSON.parse(raw));
  } catch (err) {
    console.warn("Could not load state from localStorage:", err);
    return createBlankState();
  }
}

let saveTimer = null;
function saveState() {
  const statusEl = document.getElementById("save-status");
  const statusText = document.getElementById("save-status-text");
  if (statusEl && statusText) {
    statusEl.classList.add("is-saving");
    statusText.textContent = "Saving...";
  }

  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (statusEl && statusText) {
        statusEl.classList.remove("is-saving");
        statusText.textContent = "All changes saved";
      }
    } catch (err) {
      console.error("Failed to save state to localStorage:", err);
      if (statusEl && statusText) {
        statusEl.classList.remove("is-saving");
        statusText.textContent = "Save failed";
      }
    }
  }, 300);
}

let toastTimeout = null;
function showToast(msg) {
  const statusText = document.getElementById("save-status-text");
  if (!statusText) return;
  statusText.textContent = msg;
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    statusText.textContent = "Saved locally";
  }, 2600);
}

// =========================================================
// 3. ACCORDION & MOBILE VIEW SWITCHER
// =========================================================
function initAccordion() {
  const items = document.querySelectorAll(".acc-item");
  items.forEach((item) => {
    const trigger = item.querySelector(".acc-trigger");
    const body = item.querySelector(".acc-body");
    const indicator = item.querySelector(".acc-indicator");

    if (!trigger || !body) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      if (isOpen) {
        item.classList.remove("is-open");
        body.hidden = true;
        trigger.setAttribute("aria-expanded", "false");
        if (indicator) indicator.textContent = "+";
      } else {
        item.classList.add("is-open");
        body.hidden = false;
        trigger.setAttribute("aria-expanded", "true");
        if (indicator) indicator.textContent = "\u2212";
      }
    });
  });
}

function initMobileNav() {
  const tabEdit = document.getElementById("tab-edit");
  const tabPreview = document.getElementById("tab-preview");
  const layout = document.querySelector(".workspace-layout");

  if (!tabEdit || !tabPreview) return;

  tabEdit.addEventListener("click", () => {
    tabEdit.classList.add("is-active");
    tabEdit.setAttribute("aria-selected", "true");
    tabPreview.classList.remove("is-active");
    tabPreview.setAttribute("aria-selected", "false");
    document.body.classList.remove("is-preview-active");
    if (layout) layout.classList.remove("is-preview-active");
  });

  tabPreview.addEventListener("click", () => {
    tabPreview.classList.add("is-active");
    tabPreview.setAttribute("aria-selected", "true");
    tabEdit.classList.remove("is-active");
    tabEdit.setAttribute("aria-selected", "false");
    document.body.classList.add("is-preview-active");
    if (layout) layout.classList.add("is-preview-active");
    renderResumePreview();
  });
}

function initDropdowns() {
  const trigger = document.getElementById("data-menu-btn");
  const menu = document.getElementById("data-dropdown");

  if (!trigger || !menu) return;

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = menu.hidden;
    menu.hidden = !isHidden;
    trigger.setAttribute("aria-expanded", isHidden ? "true" : "false");
  });

  document.addEventListener("click", (e) => {
    if (!menu.hidden && !menu.contains(e.target) && e.target !== trigger) {
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
    }
  });
}

// =========================================================
// 4. PHOTO UPLOAD & TOGGLE
// =========================================================
function initPhotoUpload() {
  const fileInput = document.getElementById("photo-file-input");
  const removeBtn = document.getElementById("remove-photo-btn");
  const toggleCheckbox = document.getElementById("personal-showPhoto");
  const avatarImg = document.getElementById("avatar-preview-img");
  const avatarPlaceholder = document.getElementById("avatar-placeholder");

  function updateAvatarPreview() {
    const hasPhoto = Boolean(state.personal.photo);
    if (avatarImg && avatarPlaceholder) {
      if (hasPhoto) {
        avatarImg.src = state.personal.photo;
        avatarImg.hidden = false;
        avatarPlaceholder.hidden = true;
      } else {
        avatarImg.src = "";
        avatarImg.hidden = true;
        avatarPlaceholder.hidden = false;
      }
    }
    if (toggleCheckbox) {
      toggleCheckbox.checked = Boolean(state.personal.showPhoto);
    }
  }

  if (fileInput) {
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        alert("Please upload an image file (JPEG, PNG, WEBP, or GIF).");
        return;
      }

      if (file.size > 4 * 1024 * 1024) {
        alert("Image is larger than 4MB. Please choose a smaller photo.");
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        state.personal.photo = event.target.result;
        state.personal.showPhoto = true;
        updateAvatarPreview();
        saveState();
        renderResumePreview();
        showToast("Photo uploaded successfully");
      };
      reader.readAsDataURL(file);
    });
  }

  if (removeBtn) {
    removeBtn.addEventListener("click", () => {
      state.personal.photo = "";
      if (fileInput) fileInput.value = "";
      updateAvatarPreview();
      saveState();
      renderResumePreview();
      showToast("Photo removed");
    });
  }

  if (toggleCheckbox) {
    toggleCheckbox.addEventListener("change", (e) => {
      state.personal.showPhoto = e.target.checked;
      saveState();
      renderResumePreview();
    });
  }

  updateAvatarPreview();
}

// =========================================================
// 5. POPULATE & BIND FORM FIELDS
// =========================================================
function populateFormFromState() {
  // Personal fields
  document.querySelectorAll("[data-personal]").forEach((input) => {
    const key = input.dataset.personal;
    if (key in state.personal) {
      input.value = state.personal[key] || "";
    }
  });

  // Personal toggles
  document.querySelectorAll("[data-personal-toggle]").forEach((input) => {
    const key = input.dataset.personalToggle;
    if (key in state.personal) {
      input.checked = Boolean(state.personal[key]);
    }
  });

  // Extra text fields
  document.querySelectorAll("[data-extra]").forEach((input) => {
    const key = input.dataset.extra;
    if (key in state.extra) {
      input.value = state.extra[key] || "";
    }
  });

  // Extra section toggles
  document.querySelectorAll("[data-section-toggle]").forEach((input) => {
    const key = input.dataset.sectionToggle;
    if (key in state.design.visibleSections) {
      input.checked = Boolean(state.design.visibleSections[key]);
    }
  });

  // Design controls
  const fontSel = document.getElementById("style-font");
  if (fontSel) fontSel.value = state.design.font;

  const sizeSel = document.getElementById("style-fontSize");
  if (sizeSel) sizeSel.value = state.design.fontSize;

  const marginSel = document.getElementById("style-margin");
  if (marginSel) marginSel.value = state.design.margin;

  const lineSel = document.getElementById("style-lineHeight");
  if (lineSel) lineSel.value = state.design.lineHeight;

  const accentInput = document.getElementById("style-accent");
  if (accentInput) accentInput.value = state.design.accent;

  // Swatches
  document.querySelectorAll(".swatch").forEach((btn) => {
    const c = btn.dataset.accent;
    btn.classList.toggle("is-active", c.toLowerCase() === state.design.accent.toLowerCase());
  });

  // Template radios
  document.querySelectorAll(".template-option").forEach((btn) => {
    const isSelected = btn.dataset.template === state.design.template;
    btn.classList.toggle("is-selected", isSelected);
    btn.setAttribute("aria-checked", isSelected ? "true" : "false");
  });

  // Photo preview
  const avatarImg = document.getElementById("avatar-preview-img");
  const avatarPlaceholder = document.getElementById("avatar-placeholder");
  if (avatarImg && avatarPlaceholder) {
    if (state.personal.photo) {
      avatarImg.src = state.personal.photo;
      avatarImg.hidden = false;
      avatarPlaceholder.hidden = true;
    } else {
      avatarImg.src = "";
      avatarImg.hidden = true;
      avatarPlaceholder.hidden = false;
    }
  }

  renderRepeatableLists();
  renderSkillsEditorList();
  renderSectionOrderList();
}

function bindFormEvents() {
  // Personal inputs
  document.querySelectorAll("[data-personal]").forEach((input) => {
    input.addEventListener("input", (e) => {
      const key = e.target.dataset.personal;
      state.personal[key] = e.target.value;
      saveState();
      renderResumePreview();
    });
  });

  // Personal toggles
  document.querySelectorAll("[data-personal-toggle]").forEach((input) => {
    input.addEventListener("change", (e) => {
      const key = e.target.dataset.personalToggle;
      state.personal[key] = e.target.checked;
      saveState();
      renderResumePreview();
    });
  });

  // Extra inputs
  document.querySelectorAll("[data-extra]").forEach((input) => {
    input.addEventListener("input", (e) => {
      const key = e.target.dataset.extra;
      state.extra[key] = e.target.value;
      saveState();
      renderResumePreview();
    });
  });

  // Extra section toggles
  document.querySelectorAll("[data-section-toggle]").forEach((input) => {
    input.addEventListener("change", (e) => {
      const key = e.target.dataset.sectionToggle;
      state.design.visibleSections[key] = e.target.checked;
      saveState();
      renderResumePreview();
    });
  });

  // Template picker
  document.querySelectorAll(".template-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.design.template = btn.dataset.template;
      document.querySelectorAll(".template-option").forEach((b) => {
        const sel = b === btn;
        b.classList.toggle("is-selected", sel);
        b.setAttribute("aria-checked", sel ? "true" : "false");
      });
      saveState();
      renderResumePreview();
      showToast(`Switched to ${btn.querySelector("strong").textContent} template`);
    });
  });

  // Design inputs
  const fontSel = document.getElementById("style-font");
  if (fontSel) {
    fontSel.addEventListener("change", (e) => {
      state.design.font = e.target.value;
      saveState();
      renderResumePreview();
    });
  }

  const sizeSel = document.getElementById("style-fontSize");
  if (sizeSel) {
    sizeSel.addEventListener("change", (e) => {
      state.design.fontSize = e.target.value;
      saveState();
      renderResumePreview();
    });
  }

  const marginSel = document.getElementById("style-margin");
  if (marginSel) {
    marginSel.addEventListener("change", (e) => {
      state.design.margin = e.target.value;
      saveState();
      renderResumePreview();
    });
  }

  const lineSel = document.getElementById("style-lineHeight");
  if (lineSel) {
    lineSel.addEventListener("change", (e) => {
      state.design.lineHeight = e.target.value;
      saveState();
      renderResumePreview();
    });
  }

  const accentInput = document.getElementById("style-accent");
  if (accentInput) {
    accentInput.addEventListener("input", (e) => {
      state.design.accent = e.target.value;
      document.querySelectorAll(".swatch").forEach((b) => b.classList.remove("is-active"));
      saveState();
      renderResumePreview();
    });
  }

  // Swatches
  document.querySelectorAll(".swatch").forEach((btn) => {
    btn.addEventListener("click", () => {
      const c = btn.dataset.accent;
      state.design.accent = c;
      if (accentInput) accentInput.value = c;
      document.querySelectorAll(".swatch").forEach((b) => b.classList.toggle("is-active", b === btn));
      saveState();
      renderResumePreview();
    });
  });

  // Add Item buttons
  document.querySelectorAll("[data-add-item]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.addItem;
      addItem(type);
    });
  });
}

// =========================================================
// 6. REPEATABLE ITEMS
// =========================================================
function addItem(type) {
  if (type === "experience") {
    state.experience.push({
      id: uid("exp"),
      jobTitle: "",
      company: "",
      employmentType: "Full-time",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: ""
    });
  } else if (type === "education") {
    state.education.push({
      id: uid("edu"),
      institution: "",
      degree: "",
      field: "",
      startYear: "",
      endYear: "",
      grade: "",
      description: ""
    });
  } else if (type === "projects") {
    state.projects.push({
      id: uid("proj"),
      name: "",
      context: "",
      tools: "",
      url: "",
      description: ""
    });
  } else if (type === "certifications") {
    state.certifications.push({
      id: uid("cert"),
      name: "",
      issuer: "",
      date: "",
      url: ""
    });
  } else if (type === "achievements") {
    state.achievements.push({
      id: uid("ach"),
      title: "",
      type: "Award",
      date: "",
      description: ""
    });
  }
  renderRepeatableLists();
  saveState();
  renderResumePreview();
}

function deleteItem(type, id) {
  state[type] = state[type].filter((item) => item.id !== id);
  renderRepeatableLists();
  saveState();
  renderResumePreview();
}

function renderRepeatableLists() {
  renderExperienceList();
  renderEducationList();
  renderProjectsList();
  renderCertificationsList();
  renderAchievementsList();
}

function renderExperienceList() {
  const container = document.getElementById("experience-list");
  if (!container) return;
  container.innerHTML = "";

  state.experience.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "repeatable-card";
    card.innerHTML = `
      <div class="repeatable-card-head">
        <span>#${index + 1} ${escapeHtml(item.jobTitle || "Experience")}</span>
        <button type="button" class="btn-card-del" data-del="experience" data-id="${item.id}">Delete</button>
      </div>
      <div class="form-grid-2">
        <div class="field">
          <label>Job title</label>
          <input type="text" data-field="jobTitle" value="${escapeHtml(item.jobTitle)}" placeholder="e.g. UI UX Designer">
        </div>
        <div class="field">
          <label>Company name</label>
          <input type="text" data-field="company" value="${escapeHtml(item.company)}" placeholder="e.g. ABC Company Inc.">
        </div>
      </div>
      <div class="form-grid-2">
        <div class="field">
          <label>Location (optional)</label>
          <input type="text" data-field="location" value="${escapeHtml(item.location)}" placeholder="e.g. San Francisco, CA">
        </div>
        <div class="field">
          <div class="label-row">
            <label>Dates</label>
            <label class="toggle-inline">
              <input type="checkbox" data-field="current" ${item.current ? "checked" : ""}>
              <span>Present</span>
            </label>
          </div>
          <div class="form-grid-2">
            <input type="text" data-field="startDate" value="${escapeHtml(item.startDate)}" placeholder="e.g. Jan 2023">
            <input type="text" data-field="endDate" value="${escapeHtml(item.endDate)}" placeholder="e.g. Dec 2024" ${item.current ? "disabled" : ""}>
          </div>
        </div>
      </div>
      <div class="field">
        <label>Description (optional)</label>
        <textarea rows="2" data-field="description" placeholder="Brief note on your role, responsibilities, or impact...">${escapeHtml(item.description)}</textarea>
      </div>
    `;

    bindCardInputs(card, "experience", item.id);
    container.appendChild(card);
  });
}

function renderEducationList() {
  const container = document.getElementById("education-list");
  if (!container) return;
  container.innerHTML = "";

  state.education.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "repeatable-card";
    card.innerHTML = `
      <div class="repeatable-card-head">
        <span>#${index + 1} ${escapeHtml(item.degree || "Education")}</span>
        <button type="button" class="btn-card-del" data-del="education" data-id="${item.id}">Delete</button>
      </div>
      <div class="form-grid-2">
        <div class="field">
          <label>Degree / Qualification</label>
          <input type="text" data-field="degree" value="${escapeHtml(item.degree)}" placeholder="e.g. Bachelor of Design">
        </div>
        <div class="field">
          <label>Institution / University</label>
          <input type="text" data-field="institution" value="${escapeHtml(item.institution)}" placeholder="e.g. XYZ University">
        </div>
      </div>
      <div class="form-grid-2">
        <div class="field">
          <label>Field of study</label>
          <input type="text" data-field="field" value="${escapeHtml(item.field)}" placeholder="e.g. Visual Design">
        </div>
        <div class="field">
          <label>Duration / Years</label>
          <div class="form-grid-2">
            <input type="text" data-field="startYear" value="${escapeHtml(item.startYear)}" placeholder="e.g. Jan 2017">
            <input type="text" data-field="endYear" value="${escapeHtml(item.endYear)}" placeholder="e.g. Jan 2020">
          </div>
        </div>
      </div>
      <div class="field">
        <label>Honors / Notes (optional)</label>
        <input type="text" data-field="grade" value="${escapeHtml(item.grade)}" placeholder="e.g. Honors Graduate">
      </div>
    `;

    bindCardInputs(card, "education", item.id);
    container.appendChild(card);
  });
}

function renderProjectsList() {
  const container = document.getElementById("projects-list");
  if (!container) return;
  container.innerHTML = "";

  state.projects.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "repeatable-card";
    card.innerHTML = `
      <div class="repeatable-card-head">
        <span>#${index + 1} ${escapeHtml(item.name || "Project")}</span>
        <button type="button" class="btn-card-del" data-del="projects" data-id="${item.id}">Delete</button>
      </div>
      <div class="form-grid-2">
        <div class="field">
          <label>Project name</label>
          <input type="text" data-field="name" value="${escapeHtml(item.name)}" placeholder="e.g. Mobile Banking App">
        </div>
        <div class="field">
          <label>Context / Client</label>
          <input type="text" data-field="context" value="${escapeHtml(item.context)}" placeholder="e.g. Client Project">
        </div>
      </div>
      <div class="form-grid-2">
        <div class="field">
          <label>Tools / Focus</label>
          <input type="text" data-field="tools" value="${escapeHtml(item.tools)}" placeholder="e.g. Figma, Prototyping">
        </div>
        <div class="field">
          <label>Project URL (website.com/project)</label>
          <input type="text" data-field="url" value="${escapeHtml(item.url)}" placeholder="e.g. projectsite.com/app">
        </div>
      </div>
      <div class="field">
        <label>Brief description</label>
        <textarea rows="2" data-field="description" placeholder="Short description of what you designed or built...">${escapeHtml(item.description)}</textarea>
      </div>
    `;

    bindCardInputs(card, "projects", item.id);
    container.appendChild(card);
  });
}

function renderCertificationsList() {
  const container = document.getElementById("certifications-list");
  if (!container) return;
  container.innerHTML = "";

  state.certifications.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "repeatable-card";
    card.innerHTML = `
      <div class="repeatable-card-head">
        <span>#${index + 1} ${escapeHtml(item.name || "Certification")}</span>
        <button type="button" class="btn-card-del" data-del="certifications" data-id="${item.id}">Delete</button>
      </div>
      <div class="form-grid-2">
        <div class="field">
          <label>Certification name</label>
          <input type="text" data-field="name" value="${escapeHtml(item.name)}" placeholder="e.g. UX Certificate">
        </div>
        <div class="field">
          <label>Issuing organization</label>
          <input type="text" data-field="issuer" value="${escapeHtml(item.issuer)}" placeholder="e.g. Design Institute">
        </div>
      </div>
      <div class="form-grid-2">
        <div class="field">
          <label>Date</label>
          <input type="text" data-field="date" value="${escapeHtml(item.date)}" placeholder="e.g. 2023">
        </div>
        <div class="field">
          <label>Credential URL</label>
          <input type="text" data-field="url" value="${escapeHtml(item.url)}" placeholder="e.g. credential.com/verify">
        </div>
      </div>
    `;

    bindCardInputs(card, "certifications", item.id);
    container.appendChild(card);
  });
}

function renderAchievementsList() {
  const container = document.getElementById("achievements-list");
  if (!container) return;
  container.innerHTML = "";

  state.achievements.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "repeatable-card";
    card.innerHTML = `
      <div class="repeatable-card-head">
        <span>#${index + 1} ${escapeHtml(item.title || "Honor")}</span>
        <button type="button" class="btn-card-del" data-del="achievements" data-id="${item.id}">Delete</button>
      </div>
      <div class="form-grid-2">
        <div class="field">
          <label>Honor / Award title</label>
          <input type="text" data-field="title" value="${escapeHtml(item.title)}" placeholder="e.g. Design Recognition">
        </div>
        <div class="field">
          <label>Year / Organization</label>
          <input type="text" data-field="date" value="${escapeHtml(item.date)}" placeholder="e.g. 2023">
        </div>
      </div>
      <div class="field">
        <label>Short note (optional)</label>
        <textarea rows="2" data-field="description" placeholder="Brief detail about the recognition...">${escapeHtml(item.description)}</textarea>
      </div>
    `;

    bindCardInputs(card, "achievements", item.id);
    container.appendChild(card);
  });
}

function bindCardInputs(card, type, id) {
  const target = state[type].find((x) => x.id === id);
  if (!target) return;

  const delBtn = card.querySelector(`[data-del="${type}"]`);
  if (delBtn) {
    delBtn.addEventListener("click", () => deleteItem(type, id));
  }

  card.querySelectorAll("[data-field]").forEach((input) => {
    const field = input.dataset.field;
    if (input.type === "checkbox") {
      input.addEventListener("change", (e) => {
        target[field] = e.target.checked;
        if (field === "current") {
          const endInput = card.querySelector('[data-field="endDate"]');
          if (endInput) endInput.disabled = e.target.checked;
        }
        saveState();
        renderResumePreview();
      });
    } else {
      input.addEventListener("input", (e) => {
        target[field] = e.target.value;
        saveState();
        renderResumePreview();
      });
    }
  });
}

// =========================================================
// 7. SKILLS EDITOR
// =========================================================
function initSkillsEditor() {
  const addBtn = document.getElementById("add-skill-btn");
  const nameInput = document.getElementById("skill-name-input");

  function submitSkill() {
    if (!nameInput) return;
    const name = nameInput.value.trim();
    if (!name) return;

    if (!Array.isArray(state.skills)) {
      state.skills = [];
    }

    if (!state.skills.includes(name)) {
      state.skills.push(name);
      nameInput.value = "";
      renderSkillsEditorList();
      saveState();
      renderResumePreview();
    } else {
      nameInput.value = "";
    }
  }

  if (addBtn && nameInput) {
    addBtn.addEventListener("click", submitSkill);
    nameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submitSkill();
      }
    });
  }

  // Quick chips
  document.querySelectorAll("[data-quick-skill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const skill = btn.dataset.quickSkill;
      if (!Array.isArray(state.skills)) {
        state.skills = [];
      }
      if (!state.skills.includes(skill)) {
        state.skills.push(skill);
        renderSkillsEditorList();
        saveState();
        renderResumePreview();
        showToast(`Added ${skill}`);
      }
    });
  });
}

function renderSkillsEditorList() {
  const container = document.getElementById("skills-editor-list");
  if (!container) return;
  container.innerHTML = "";

  const list = Array.isArray(state.skills) ? state.skills : [];
  list.forEach((skill) => {
    const tag = document.createElement("span");
    tag.className = "skill-tag";
    tag.innerHTML = `
      <span>${escapeHtml(skill)}</span>
      <button type="button" class="skill-tag-del" data-del-skill="${escapeHtml(skill)}" aria-label="Remove ${escapeHtml(skill)}">&times;</button>
    `;
    tag.querySelector(".skill-tag-del").addEventListener("click", () => {
      state.skills = state.skills.filter((s) => s !== skill);
      renderSkillsEditorList();
      saveState();
      renderResumePreview();
    });
    container.appendChild(tag);
  });
}

// =========================================================
// 8. SECTION ORDERING
// =========================================================
function renderSectionOrderList() {
  const container = document.getElementById("section-order-list");
  if (!container) return;
  container.innerHTML = "";

  state.design.sectionOrder.forEach((key, idx) => {
    const li = document.createElement("li");
    li.className = "section-order-item";
    li.innerHTML = `
      <span>${escapeHtml(SECTION_LABELS[key] || key)}</span>
      <div class="order-btns">
        <button type="button" data-order-up="${key}" aria-label="Move up" ${idx === 0 ? "disabled" : ""}>&uarr;</button>
        <button type="button" data-order-down="${key}" aria-label="Move down" ${idx === state.design.sectionOrder.length - 1 ? "disabled" : ""}>&darr;</button>
      </div>
    `;

    const upBtn = li.querySelector(`[data-order-up="${key}"]`);
    const downBtn = li.querySelector(`[data-order-down="${key}"]`);

    if (upBtn) {
      upBtn.addEventListener("click", () => {
        if (idx > 0) {
          const arr = state.design.sectionOrder;
          const temp = arr[idx - 1];
          arr[idx - 1] = arr[idx];
          arr[idx] = temp;
          renderSectionOrderList();
          saveState();
          renderResumePreview();
        }
      });
    }

    if (downBtn) {
      downBtn.addEventListener("click", () => {
        if (idx < state.design.sectionOrder.length - 1) {
          const arr = state.design.sectionOrder;
          const temp = arr[idx + 1];
          arr[idx + 1] = arr[idx];
          arr[idx] = temp;
          renderSectionOrderList();
          saveState();
          renderResumePreview();
        }
      });
    }

    container.appendChild(li);
  });
}

// =========================================================
// 9. LIVE A4 PREVIEW RENDERING & PAGINATION
// =========================================================
function getFontCss(fontKey) {
  if (fontKey === "serif") {
    return 'Georgia, "Times New Roman", Times, serif';
  }
  if (fontKey === "neutral") {
    return '"Helvetica Neue", Helvetica, Arial, sans-serif';
  }
  return '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif';
}

function applyResumeCssVars(targetEl) {
  targetEl.style.setProperty("--resume-font", getFontCss(state.design.font));
  targetEl.style.setProperty("--resume-font-size", state.design.fontSize);
  targetEl.style.setProperty("--resume-margin", state.design.margin);
  targetEl.style.setProperty("--resume-line-height", state.design.lineHeight);
  targetEl.style.setProperty("--resume-accent", state.design.accent);
}

function buildHeaderBlock() {
  const p = state.personal;
  const tpl = state.design.template;

  // Build Links List (website.com/username)
  const linkPills = [];
  ["link1", "link2", "link3", "link4"].forEach((k, idx) => {
    const showKey = `showLink${idx + 1}`;
    if (p[showKey] && p[k] && p[k].trim()) {
      const url = safeUrl(p[k]);
      const label = formatUrlLabel(p[k]);
      linkPills.push({ url, label });
    }
  });

  // Build Contact Items
  const contactItems = [];
  if (p.email.trim()) {
    contactItems.push({ label: "Email", text: p.email, href: `mailto:${p.email}` });
  }
  if (p.showPhone && p.phone.trim()) {
    contactItems.push({ label: "Phone", text: p.phone, href: `tel:${p.phone}` });
  }
  if (p.showLocation && p.location.trim()) {
    contactItems.push({ label: "Address", text: p.location });
  }

  const hasName = Boolean(p.fullName.trim());
  const hasTitle = Boolean(p.title.trim());
  const hasSummary = Boolean(p.summary.trim());
  const hasPhoto = Boolean(p.showPhoto && p.photo);

  if (!hasName && !hasTitle && !hasSummary && !contactItems.length && !linkPills.length && !hasPhoto) {
    return null;
  }

  const header = document.createElement("header");

  // TEMPLATE 1: MODERN (AGENCY MINIMAL, EXACT MATCH TO REFERENCE SCREENSHOT)
  if (tpl === "modern") {
    header.className = "resume-modern-header";
    header.innerHTML = `
      ${
        linkPills.length
          ? `
        <div class="modern-links-bar">
          ${linkPills
            .map(
              (l) => `
            <a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="modern-link-pill">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              <span>${escapeHtml(l.label)}</span>
            </a>
          `
            )
            .join("")}
        </div>
      `
          : ""
      }

      ${
        contactItems.length
          ? `
        <div class="modern-contact-grid">
          ${contactItems
            .map(
              (c) => `
            <div class="modern-contact-item">
              <strong>${escapeHtml(c.label)}:</strong>
              ${
                c.href
                  ? `<a href="${escapeHtml(safeUrl(c.href))}">${escapeHtml(c.text)}</a>`
                  : `<span>${escapeHtml(c.text)}</span>`
              }
            </div>
          `
            )
            .join("")}
        </div>
      `
          : ""
      }

      <div class="modern-profile-block">
        ${
          hasPhoto
            ? `
          <div class="modern-avatar-wrap">
            <img src="${escapeHtml(p.photo)}" alt="${escapeHtml(p.fullName)}" class="modern-avatar-img">
          </div>
        `
            : ""
        }
        <div class="modern-profile-info">
          ${hasName ? `<h1 class="modern-name">${escapeHtml(p.fullName)}</h1>` : ""}
          ${hasTitle ? `<div class="modern-title">${escapeHtml(p.title)}</div>` : ""}
          ${hasSummary ? `<p class="modern-summary">${escapeHtml(p.summary)}</p>` : ""}
        </div>
      </div>
    `;
    return header;
  }

  // TEMPLATE 2: CLASSIC (EXECUTIVE)
  if (tpl === "classic") {
    header.className = "resume-classic-header";
    header.innerHTML = `
      <div class="classic-header-grid">
        ${
          hasPhoto
            ? `
          <div class="classic-avatar-wrap">
            <img src="${escapeHtml(p.photo)}" alt="${escapeHtml(p.fullName)}" class="classic-avatar-img">
          </div>
        `
            : ""
        }
        <div class="classic-header-info">
          ${hasName ? `<h1 class="classic-name">${escapeHtml(p.fullName)}</h1>` : ""}
          ${hasTitle ? `<div class="classic-title">${escapeHtml(p.title)}</div>` : ""}
          ${
            contactItems.length || linkPills.length
              ? `
            <div class="classic-contact">
              ${contactItems
                .map((c) => (c.href ? `<a href="${escapeHtml(safeUrl(c.href))}">${escapeHtml(c.text)}</a>` : `<span>${escapeHtml(c.text)}</span>`))
                .concat(linkPills.map((l) => `<a href="${escapeHtml(safeUrl(l.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`))
                .join('<span aria-hidden="true"> · </span>')}
            </div>
          `
              : ""
          }
        </div>
      </div>
      ${hasSummary ? `<p class="classic-summary">${escapeHtml(p.summary)}</p>` : ""}
    `;
    return header;
  }

  // TEMPLATE 3: MINIMAL (ATS)
  header.className = "resume-minimal-header";
  header.innerHTML = `
    ${hasName ? `<h1 class="minimal-name">${escapeHtml(p.fullName)}</h1>` : ""}
    ${hasTitle ? `<div class="minimal-title">${escapeHtml(p.title)}</div>` : ""}
    ${
      contactItems.length || linkPills.length
        ? `
      <div class="minimal-contact">
        ${contactItems
          .map((c) => (c.href ? `<a href="${escapeHtml(safeUrl(c.href))}">${escapeHtml(c.text)}</a>` : `<span>${escapeHtml(c.text)}</span>`))
          .concat(linkPills.map((l) => `<a href="${escapeHtml(safeUrl(l.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`))
          .join('<span aria-hidden="true"> | </span>')}
      </div>
    `
        : ""
    }
    ${hasSummary ? `<p class="minimal-summary">${escapeHtml(p.summary)}</p>` : ""}
  `;
  return header;
}

function buildSectionBlocks(sectionKey) {
  if (!state.design.visibleSections[sectionKey]) return [];

  const blocks = [];
  const tpl = state.design.template;

  const makeHeading = (text) => {
    const h = document.createElement("h2");
    h.className = "resume-section-title";
    h.textContent = text;
    return h;
  };

  // EXPERIENCE
  if (sectionKey === "experience") {
    const valid = state.experience.filter((e) => e.jobTitle.trim() || e.company.trim() || e.description.trim());
    if (!valid.length) return [];
    blocks.push({ type: "heading", node: makeHeading("Experience") });

    valid.forEach((item) => {
      const dateText = [item.startDate.trim(), item.current ? "Present" : item.endDate.trim()].filter(Boolean).join(" to ");
      const subParts = [item.company, item.location].map((s) => s.trim()).filter(Boolean);

      const el = document.createElement("div");
      el.className = "resume-entry";
      el.innerHTML = `
        <div class="resume-entry-head">
          <span class="resume-entry-title">${escapeHtml(item.jobTitle || item.company)}</span>
          ${dateText ? (tpl === "modern" ? `<span class="date-pill">${escapeHtml(dateText)}</span>` : `<span class="resume-entry-date">${escapeHtml(dateText)}</span>`) : ""}
        </div>
        ${subParts.length ? `<div class="resume-entry-sub">${escapeHtml(subParts.join(" · "))}</div>` : ""}
        ${item.description.trim() ? `<p class="resume-entry-desc">${escapeHtml(item.description)}</p>` : ""}
      `;
      blocks.push({ type: "entry", node: el });
    });
    return blocks;
  }

  // EDUCATION
  if (sectionKey === "education") {
    const valid = state.education.filter((e) => e.institution.trim() || e.degree.trim() || e.field.trim());
    if (!valid.length) return [];
    blocks.push({ type: "heading", node: makeHeading("Education") });

    valid.forEach((item) => {
      const dateText = [item.startYear.trim(), item.endYear.trim()].filter(Boolean).join(" to ");
      const degreeLine = [item.degree, item.field].map((s) => s.trim()).filter(Boolean).join(" · ");

      const el = document.createElement("div");
      el.className = "resume-entry";
      el.innerHTML = `
        <div class="resume-entry-head">
          <span class="resume-entry-title">${escapeHtml(degreeLine || item.institution)}</span>
          ${dateText ? (tpl === "modern" ? `<span class="date-pill">${escapeHtml(dateText)}</span>` : `<span class="resume-entry-date">${escapeHtml(dateText)}</span>`) : ""}
        </div>
        <div class="resume-entry-sub">
          ${escapeHtml(item.institution)}
          ${item.grade.trim() ? ` · ${escapeHtml(item.grade)}` : ""}
        </div>
        ${item.description && item.description.trim() ? `<p class="resume-entry-desc">${escapeHtml(item.description)}</p>` : ""}
      `;
      blocks.push({ type: "entry", node: el });
    });
    return blocks;
  }

  // SKILLS (Compact Pills)
  if (sectionKey === "skills") {
    const skillsList = Array.isArray(state.skills) ? state.skills.filter((s) => String(s).trim()) : [];
    if (!skillsList.length) return [];

    blocks.push({ type: "heading", node: makeHeading("Skills") });
    const el = document.createElement("div");
    el.className = "resume-entry";

    if (tpl === "modern") {
      el.innerHTML = `
        <div class="modern-skill-chips">
          ${skillsList.map((s) => `<span class="modern-skill-chip">${escapeHtml(s)}</span>`).join("")}
        </div>
      `;
    } else if (tpl === "classic") {
      el.innerHTML = `
        <div class="classic-skill-chips">
          ${skillsList.map((s) => `<span class="classic-skill-chip">${escapeHtml(s)}</span>`).join("")}
        </div>
      `;
    } else {
      el.innerHTML = `
        <div class="minimal-skill-chips">
          ${skillsList.map((s) => `<span class="minimal-skill-chip">${escapeHtml(s)}</span>`).join("")}
        </div>
      `;
    }

    blocks.push({ type: "entry", node: el });
    return blocks;
  }

  // PROJECTS & PORTFOLIO
  if (sectionKey === "projects") {
    const valid = state.projects.filter((p) => p.name.trim() || p.description.trim());
    if (!valid.length) return [];
    blocks.push({ type: "heading", node: makeHeading("Projects & Portfolio") });

    valid.forEach((item) => {
      const meta = [item.context, item.tools].map((s) => s.trim()).filter(Boolean).join(" · ");
      const urlLabel = item.url.trim() ? formatUrlLabel(item.url) : "";
      const el = document.createElement("div");
      el.className = "resume-entry";
      el.innerHTML = `
        <div class="resume-entry-head">
          <span class="resume-entry-title">${escapeHtml(item.name)}</span>
          ${urlLabel ? `<a href="${escapeHtml(safeUrl(item.url))}" target="_blank" rel="noopener noreferrer" class="resume-entry-date">${escapeHtml(urlLabel)}</a>` : ""}
        </div>
        ${meta ? `<div class="resume-entry-sub">${escapeHtml(meta)}</div>` : ""}
        ${item.description.trim() ? `<p class="resume-entry-desc">${escapeHtml(item.description)}</p>` : ""}
      `;
      blocks.push({ type: "entry", node: el });
    });
    return blocks;
  }

  // CERTIFICATIONS
  if (sectionKey === "certifications") {
    const valid = state.certifications.filter((c) => c.name.trim() || c.issuer.trim());
    if (!valid.length) return [];
    blocks.push({ type: "heading", node: makeHeading("Certifications") });

    valid.forEach((item) => {
      const urlLabel = item.url.trim() ? formatUrlLabel(item.url) : "";
      const el = document.createElement("div");
      el.className = "resume-entry";
      el.innerHTML = `
        <div class="resume-entry-head">
          <span class="resume-entry-title">${escapeHtml(item.name)}</span>
          ${item.date.trim() ? `<span class="resume-entry-date">${escapeHtml(item.date)}</span>` : ""}
        </div>
        <div class="resume-entry-sub">
          ${escapeHtml(item.issuer)}
          ${urlLabel ? ` · <a href="${escapeHtml(safeUrl(item.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(urlLabel)}</a>` : ""}
        </div>
      `;
      blocks.push({ type: "entry", node: el });
    });
    return blocks;
  }

  // ACHIEVEMENTS
  if (sectionKey === "achievements") {
    const valid = state.achievements.filter((a) => a.title.trim() || a.description.trim());
    if (!valid.length) return [];
    blocks.push({ type: "heading", node: makeHeading("Honors & Awards") });

    valid.forEach((item) => {
      const meta = [item.type, item.date].map((s) => s.trim()).filter(Boolean).join(" · ");
      const el = document.createElement("div");
      el.className = "resume-entry";
      el.innerHTML = `
        <div class="resume-entry-head">
          <span class="resume-entry-title">${escapeHtml(item.title)}</span>
          ${meta ? `<span class="resume-entry-date">${escapeHtml(meta)}</span>` : ""}
        </div>
        ${item.description.trim() ? `<p class="resume-entry-desc">${escapeHtml(item.description)}</p>` : ""}
      `;
      blocks.push({ type: "entry", node: el });
    });
    return blocks;
  }

  // EXTRA BLOCKS (Languages, Interests)
  const extraVal = (state.extra[sectionKey] || "").trim();
  if (!extraVal) return [];
  blocks.push({ type: "heading", node: makeHeading(SECTION_LABELS[sectionKey] || sectionKey) });
  const el = document.createElement("div");
  el.className = "resume-entry";
  el.innerHTML = `<p class="resume-entry-desc">${escapeHtml(extraVal)}</p>`;
  blocks.push({ type: "entry", node: el });
  return blocks;
}

let totalPagesCount = 1;
let currentViewingPage = 1;

function renderResumePreview() {
  const stage = document.getElementById("preview-stage");
  const sandbox = document.getElementById("measure-sandbox");
  const pageIndicator = document.getElementById("pagination-indicator");
  const prevBtn = document.getElementById("page-prev-btn");
  const nextBtn = document.getElementById("page-next-btn");

  if (!stage || !sandbox) return;

  const tplClass = `tpl-${state.design.template}`;
  const headerNode = buildHeaderBlock();
  const orderedBlocks = [];

  state.design.sectionOrder.forEach((key) => {
    orderedBlocks.push(...buildSectionBlocks(key));
  });

  // Empty state
  if (!headerNode && orderedBlocks.length === 0) {
    const emptyPage = document.createElement("article");
    emptyPage.className = `a4-page ${tplClass}`;
    applyResumeCssVars(emptyPage);
    emptyPage.innerHTML = `
      <div class="resume-empty-state">
        <h3 style="font-size:1.0625rem; font-weight:700; color:#111827; margin-bottom:0.4rem;">Live A4 Preview</h3>
        <p style="font-size:0.875rem; color:#6b7280; line-height:1.5;">Type your information on the left, or select <strong>Data &rarr; Load Sample</strong> to view an example layout.</p>
      </div>
    `;
    stage.innerHTML = "";
    stage.appendChild(emptyPage);
    if (pageIndicator) pageIndicator.textContent = "1 / 1";
    if (prevBtn) prevBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = true;
    totalPagesCount = 1;
    return;
  }

  // A4 Pagination measurement
  sandbox.className = `measure-sandbox a4-page ${tplClass}`;
  applyResumeCssVars(sandbox);
  sandbox.style.height = "297mm";
  const pageBoxHeight = sandbox.clientHeight;
  const computed = getComputedStyle(sandbox);
  const maxContentHeight =
    pageBoxHeight - parseFloat(computed.paddingTop) - parseFloat(computed.paddingBottom) - 10;
  sandbox.style.height = "auto";
  sandbox.innerHTML = "";

  const pages = [];
  let currentPage = document.createElement("article");
  currentPage.className = `a4-page ${tplClass}`;
  applyResumeCssVars(currentPage);

  let currentHeight = 0;

  function measureNode(node, isSectionHeading) {
    const clone = node.cloneNode(true);
    if (isSectionHeading) clone.style.marginTop = "11pt";
    sandbox.appendChild(clone);
    const style = getComputedStyle(clone);
    const h = clone.offsetHeight + parseFloat(style.marginTop) + parseFloat(style.marginBottom);
    sandbox.removeChild(clone);
    return h;
  }

  if (headerNode) {
    const h = measureNode(headerNode, false);
    currentPage.appendChild(headerNode);
    currentHeight += h;
  }

  for (let i = 0; i < orderedBlocks.length; i++) {
    const block = orderedBlocks[i];
    if (block.type === "heading") {
      block.node.style.marginTop = currentPage.children.length === 0 ? "0" : "11pt";
    }

    const blockHeight = measureNode(block.node, false);

    // Prevent orphaned heading
    if (block.type === "heading" && i + 1 < orderedBlocks.length && orderedBlocks[i + 1].type === "entry") {
      const nextEntryHeight = measureNode(orderedBlocks[i + 1].node, false);
      if (currentHeight + blockHeight + nextEntryHeight > maxContentHeight && currentPage.children.length > 0) {
        pages.push(currentPage);
        currentPage = document.createElement("article");
        currentPage.className = `a4-page ${tplClass}`;
        applyResumeCssVars(currentPage);
        currentHeight = 0;
        block.node.style.marginTop = "0";
      }
    } else if (currentHeight + blockHeight > maxContentHeight && currentPage.children.length > 0) {
      pages.push(currentPage);
      currentPage = document.createElement("article");
      currentPage.className = `a4-page ${tplClass}`;
      applyResumeCssVars(currentPage);
      currentHeight = 0;
      if (block.type === "heading") block.node.style.marginTop = "0";
    }

    currentPage.appendChild(block.node);
    currentHeight += blockHeight;
  }

  if (currentPage.children.length > 0) {
    pages.push(currentPage);
  }

  totalPagesCount = pages.length;

  // Add page numbers
  pages.forEach((page, idx) => {
    const tag = document.createElement("div");
    tag.className = "page-number-tag";
    tag.textContent = `Page ${idx + 1} of ${pages.length}`;
    page.appendChild(tag);
  });

  // Render to stage
  stage.innerHTML = "";
  pages.forEach((p, idx) => {
    p.id = `a4-page-${idx + 1}`;
    stage.appendChild(p);
  });

  updatePaginationControls();
}

function updatePaginationControls() {
  const pageIndicator = document.getElementById("pagination-indicator");
  const prevBtn = document.getElementById("page-prev-btn");
  const nextBtn = document.getElementById("page-next-btn");

  if (currentViewingPage > totalPagesCount) currentViewingPage = totalPagesCount;
  if (currentViewingPage < 1) currentViewingPage = 1;

  if (pageIndicator) {
    pageIndicator.textContent = `${currentViewingPage} / ${totalPagesCount}`;
  }

  if (prevBtn) prevBtn.disabled = currentViewingPage <= 1;
  if (nextBtn) nextBtn.disabled = currentViewingPage >= totalPagesCount;
}

function initPaginationButtons() {
  const prevBtn = document.getElementById("page-prev-btn");
  const nextBtn = document.getElementById("page-next-btn");

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (currentViewingPage > 1) {
        currentViewingPage--;
        scrollToPage(currentViewingPage);
        updatePaginationControls();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (currentViewingPage < totalPagesCount) {
        currentViewingPage++;
        scrollToPage(currentViewingPage);
        updatePaginationControls();
      }
    });
  }
}

function scrollToPage(pageNum) {
  const target = document.getElementById(`a4-page-${pageNum}`);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// =========================================================
// 10. PDF DOWNLOAD, CLEAR, EXPORT, IMPORT
// =========================================================
function initActions() {
  // Download PDF
  const downloadBtn = document.getElementById("download-pdf-btn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      window.print();
    });
  }

  const mobileDownloadBtn = document.getElementById("mobile-download-btn");
  if (mobileDownloadBtn) {
    mobileDownloadBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // Load Sample Data
  const handleLoadSample = () => {
    openConfirmDialog("Load sample resume?", "This will populate the editor with an organized, minimal sample layout.", () => {
      state = JSON.parse(JSON.stringify(SAMPLE_DATA));
      populateFormFromState();
      saveState();
      renderResumePreview();
      showToast("Sample data loaded");
    });
  };

  const sampleBtn = document.getElementById("load-sample-btn");
  if (sampleBtn) sampleBtn.addEventListener("click", handleLoadSample);

  const menuSampleBtn = document.getElementById("menu-load-sample-btn");
  if (menuSampleBtn) menuSampleBtn.addEventListener("click", handleLoadSample);

  // Clear Resume
  const clearBtn = document.getElementById("clear-resume-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      openConfirmDialog("Clear all information?", "This will reset your resume to a blank clean state.", () => {
        state = createBlankState();
        populateFormFromState();
        saveState();
        renderResumePreview();
        showToast("Resume cleared");
      });
    });
  }

  // Export JSON
  const exportBtn = document.getElementById("export-json-btn");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const dataStr = JSON.stringify(state, null, 2);
      const blob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const cleanName = (state.personal.fullName || "resume").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      a.download = `${cleanName}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("Resume JSON exported");
    });
  }

  // Import JSON
  const importInput = document.getElementById("import-json-input");
  if (importInput) {
    importInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          state = mergeWithDefaults(parsed);
          populateFormFromState();
          saveState();
          renderResumePreview();
          showToast("Resume JSON imported");
        } catch (err) {
          alert("Invalid JSON file format.");
        }
      };
      reader.readAsText(file);
      importInput.value = "";
    });
  }
}

// Confirmation Dialog Helper
function openConfirmDialog(title, message, onOk) {
  const dialog = document.getElementById("confirm-dialog");
  const titleEl = document.getElementById("confirm-title");
  const msgEl = document.getElementById("confirm-message");
  const okBtn = document.getElementById("confirm-ok");
  const cancelBtn = document.getElementById("confirm-cancel");

  if (!dialog) {
    if (confirm(`${title}\n\n${message}`)) onOk();
    return;
  }

  titleEl.textContent = title;
  msgEl.textContent = message;

  function cleanup() {
    okBtn.removeEventListener("click", handleOk);
    cancelBtn.removeEventListener("click", handleCancel);
  }

  function handleOk() {
    cleanup();
    dialog.close();
    onOk();
  }

  function handleCancel() {
    cleanup();
    dialog.close();
  }

  okBtn.addEventListener("click", handleOk);
  cancelBtn.addEventListener("click", handleCancel);

  dialog.showModal();
}

// =========================================================
// 11. INITIALIZATION
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  initAccordion();
  initMobileNav();
  initDropdowns();
  initPhotoUpload();
  initSkillsEditor();
  initPaginationButtons();
  initActions();

  populateFormFromState();
  bindFormEvents();
  renderResumePreview();
});
