const careers = [
  {
    title: "Registered Nurse",
    category: "Nursing",
    description: "Provide hands-on care and coordinate treatment with the care team.",
    details: "Registered nurses assess health, deliver care, document progress, and support patients and families in hospitals, clinics, schools, and community settings.",
    education: "2–4 years",
    salary: "$70k–$110k",
    salaryFloor: 70000,
    years: 2,
    iconColor: "icon-peach",
    keywords: "people patient bedside care hospital compassion"
  },
  {
    title: "Physician Assistant",
    category: "Clinical care",
    description: "Examine patients, diagnose conditions, and plan treatment with physicians.",
    details: "Physician assistants take medical histories, perform exams, order or interpret tests, and help manage treatment. Their scope of practice varies by state.",
    education: "6–7 years",
    salary: "$110k–$160k",
    salaryFloor: 110000,
    years: 6,
    iconColor: "icon-mint",
    keywords: "diagnosis teamwork medicine patients"
  },
  {
    title: "Nurse Practitioner",
    category: "Nursing",
    description: "Provide advanced care, assess health concerns, and manage treatment.",
    details: "Nurse practitioners are registered nurses with graduate-level clinical training. Their responsibilities and prescribing authority vary by state and specialty.",
    education: "6–8 years",
    salary: "$100k–$160k",
    salaryFloor: 100000,
    years: 6,
    iconColor: "icon-lavender",
    keywords: "primary care nursing diagnosis prescribe"
  },
  {
    title: "Physician",
    category: "Medicine",
    description: "Diagnose and treat illness, with the option to pursue a specialty.",
    details: "Physicians examine patients, make diagnoses, and guide treatment. Most complete medical school and residency; specialty training can add several years.",
    education: "11–15 years",
    salary: "$180k–$350k+",
    salaryFloor: 180000,
    years: 11,
    iconColor: "icon-yellow",
    keywords: "doctor specialist surgery research diagnosis"
  },
  {
    title: "Physical Therapist",
    category: "Rehabilitation",
    description: "Help people improve movement, manage pain, and recover strength.",
    details: "Physical therapists evaluate mobility and create exercise or treatment plans for people recovering from injury, surgery, illness, or other movement challenges.",
    education: "7 years",
    salary: "$75k–$120k",
    salaryFloor: 75000,
    years: 7,
    iconColor: "icon-peach",
    keywords: "movement exercise sports recovery mobility"
  },
  {
    title: "Pharmacist",
    category: "Pharmacy",
    description: "Help patients and care teams use medication safely.",
    details: "Pharmacists review prescriptions, explain medication use, check for interactions, and may provide vaccinations or other services depending on their role and location.",
    education: "6–8 years",
    salary: "$110k–$160k",
    salaryFloor: 110000,
    years: 6,
    iconColor: "icon-mint",
    keywords: "medicine chemistry prescriptions medication"
  },
  {
    title: "Dentist",
    category: "Dental care",
    description: "Protect oral health with preventive care, diagnosis, and treatment.",
    details: "Dentists examine teeth and gums, treat oral health conditions, and help patients prevent future problems. Some pursue additional specialty training.",
    education: "8 years",
    salary: "$130k–$220k+",
    salaryFloor: 130000,
    years: 8,
    iconColor: "icon-yellow",
    keywords: "teeth oral health hands-on science"
  },
  {
    title: "Clinical Psychologist",
    category: "Mental health",
    description: "Support mental health through assessment and evidence-based therapy.",
    details: "Clinical psychologists assess emotional and behavioral concerns and provide therapy. Doctoral training and licensing requirements vary by location.",
    education: "8–12 years",
    salary: "$70k–$130k",
    salaryFloor: 70000,
    years: 8,
    iconColor: "icon-lavender",
    keywords: "therapy listening behavior counseling mental"
  },
  {
    title: "Medical Laboratory Scientist",
    category: "Diagnostics",
    description: "Analyze samples that help care teams detect and understand disease.",
    details: "Laboratory scientists test blood, tissue, and other samples using clinical instruments, quality controls, and established procedures.",
    education: "4 years",
    salary: "$60k–$100k",
    salaryFloor: 60000,
    years: 4,
    iconColor: "icon-mint",
    keywords: "lab science biology samples testing research"
  },
  {
    title: "Occupational Therapist",
    category: "Rehabilitation",
    description: "Help people build skills for everyday activities and greater independence.",
    details: "Occupational therapists adapt tasks and environments and practice daily living skills with people affected by injury, illness, disability, or developmental needs.",
    education: "6–7 years",
    salary: "$70k–$110k",
    salaryFloor: 70000,
    years: 6,
    iconColor: "icon-peach",
    keywords: "daily living independence recovery hands-on"
  },
  {
    title: "Radiologic Technologist",
    category: "Diagnostics",
    description: "Capture medical images that help diagnose injuries and illness.",
    details: "Radiologic technologists prepare patients, operate imaging equipment such as X-ray machines, and follow safety procedures while working with care teams.",
    education: "2–4 years",
    salary: "$55k–$90k",
    salaryFloor: 55000,
    years: 2,
    iconColor: "icon-lavender",
    keywords: "x-ray imaging technology anatomy"
  },
  {
    title: "Respiratory Therapist",
    category: "Clinical care",
    description: "Care for people with breathing problems and respiratory conditions.",
    details: "Respiratory therapists assess breathing and support treatments and equipment for patients with lung or cardiopulmonary conditions, often in hospitals or clinics.",
    education: "2–4 years",
    salary: "$60k–$100k",
    salaryFloor: 60000,
    years: 2,
    iconColor: "icon-mint",
    keywords: "lungs breathing hospital patient care"
  },
  {
    title: "Diagnostic Medical Sonographer",
    category: "Diagnostics",
    description: "Use ultrasound to create images that help assess health conditions.",
    details: "Sonographers operate ultrasound equipment, capture images of internal structures, and share findings with clinicians who interpret them.",
    education: "2–4 years",
    salary: "$65k–$105k",
    salaryFloor: 65000,
    years: 2,
    iconColor: "icon-yellow",
    keywords: "ultrasound imaging technology pregnancy"
  },
  {
    title: "Speech-Language Pathologist",
    category: "Rehabilitation",
    description: "Help people improve communication and swallowing skills.",
    details: "Speech-language pathologists evaluate and treat speech, language, voice, and swallowing challenges across age groups and care settings.",
    education: "6–7 years",
    salary: "$65k–$110k",
    salaryFloor: 65000,
    years: 6,
    iconColor: "icon-lavender",
    keywords: "speech language communication therapy children"
  },
  {
    title: "Registered Dietitian",
    category: "Nutrition",
    description: "Use nutrition science to support health and personal goals.",
    details: "Registered dietitians assess nutrition needs and provide food and wellness guidance in settings such as hospitals, community programs, and private practice.",
    education: "4–5 years",
    salary: "$60k–$100k",
    salaryFloor: 60000,
    years: 4,
    iconColor: "icon-mint",
    keywords: "food nutrition health science wellness"
  },
  {
    title: "Optometrist",
    category: "Vision care",
    description: "Check vision, diagnose common eye conditions, and prescribe lenses.",
    details: "Optometrists perform eye exams, prescribe glasses or contact lenses, and identify eye conditions that may need treatment or specialist care.",
    education: "8 years",
    salary: "$110k–$180k",
    salaryFloor: 110000,
    years: 8,
    iconColor: "icon-peach",
    keywords: "eyes vision glasses optometry"
  },
  {
    title: "Paramedic",
    category: "Emergency care",
    description: "Provide urgent care and transport patients with an emergency team.",
    details: "Paramedics assess patients at emergency scenes, provide pre-hospital treatment, and coordinate transport with dispatchers and receiving care teams.",
    education: "1–2 years",
    salary: "$40k–$75k",
    salaryFloor: 40000,
    years: 1,
    iconColor: "icon-yellow",
    keywords: "ambulance emergency first responder fast-paced"
  },
  {
    title: "Medical Assistant",
    category: "Clinical care",
    description: "Support patient visits and the daily work of a medical clinic.",
    details: "Medical assistants help prepare patients and support routine clinical and administrative tasks. Duties depend on the employer and local rules.",
    education: "1–2 years",
    salary: "$35k–$55k",
    salaryFloor: 35000,
    years: 1,
    iconColor: "icon-peach",
    keywords: "clinic entry-level patient office"
  }
];

const careerGrid = document.querySelector("#career-grid");
const searchInput = document.querySelector("#career-search");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const categoryFilters = document.querySelector("#category-filters");
const resultsCount = document.querySelector("#results-count");
const totalCareers = document.querySelector("#total-careers");
const exploredCount = document.querySelector("#explored-count");
const progressBar = document.querySelector("#exploration-progress");
const progressFill = progressBar.querySelector(".progress-fill");
const achievementList = document.querySelector("#achievement-list");
const favoriteCount = document.querySelector("#favorite-count");
const favoritesNote = document.querySelector("#favorites-note");
const quizForm = document.querySelector("#career-quiz");
const quizInterest = document.querySelector("#quiz-interest");
const quizResults = document.querySelector("#quiz-results");

const categories = [...new Set(careers.map((career) => career.category))].sort();
const exploredCareerIds = new Set();
const exploredCategories = new Set();
const openCareerIds = new Set();
let activeFilter = "all";
let activeCategory = "all";

function careerId(career) {
  return career.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function reportFavoritesStorageIssue(message) {
  favoritesNote.textContent = message;
  favoritesNote.hidden = false;
}

function loadSavedFavorites() {
  let saved;
  try {
    saved = window.localStorage.getItem("carepath-favorites");
  } catch (error) {
    if (error.name === "SecurityError") {
      reportFavoritesStorageIssue("Your browser blocked favorite saving. Favorites will stay available until you close this page.");
      return new Set();
    }
    throw error;
  }

  if (!saved) return new Set();

  let savedIds;
  try {
    savedIds = JSON.parse(saved);
  } catch (error) {
    if (error instanceof SyntaxError) {
      reportFavoritesStorageIssue("Saved favorites could not be read, so this session starts with an empty list.");
      return new Set();
    }
    throw error;
  }

  if (!Array.isArray(savedIds) || !savedIds.every((id) => typeof id === "string")) {
    reportFavoritesStorageIssue("Saved favorites had an invalid format, so this session starts with an empty list.");
    return new Set();
  }

  const knownIds = new Set(careers.map(careerId));
  return new Set(savedIds.filter((id) => knownIds.has(id)));
}

const favoriteIds = loadSavedFavorites();

function saveFavorites() {
  try {
    window.localStorage.setItem("carepath-favorites", JSON.stringify([...favoriteIds]));
  } catch (error) {
    if (error.name === "SecurityError" || error.name === "QuotaExceededError") {
      reportFavoritesStorageIssue("Your browser could not save favorites. They will stay available until you close this page.");
      return;
    }
    throw error;
  }
}

function updateFavoriteCount() {
  favoriteCount.textContent = favoriteIds.size;
}

function toggleFavorite(id, button) {
  if (favoriteIds.has(id)) {
    favoriteIds.delete(id);
  } else {
    favoriteIds.add(id);
  }
  saveFavorites();
  updateFavoriteCount();

  if (activeFilter === "favorites") {
    renderCareers();
    document.querySelector('[data-filter="favorites"]').focus();
    return;
  }

  const isFavorite = favoriteIds.has(id);
  button.setAttribute("aria-pressed", String(isFavorite));
  button.setAttribute("aria-label", `${isFavorite ? "Remove" : "Add"} ${careers.find((career) => careerId(career) === id).title} ${isFavorite ? "from" : "to"} favorites`);
  button.querySelector(".sr-only").textContent = isFavorite ? "Remove from favorites" : "Add to favorites";
}

function renderCategoryFilters() {
  const options = ["All fields", ...categories];
  categoryFilters.innerHTML = options.map((category, index) => {
    const value = index === 0 ? "all" : category;
    const pressed = value === activeCategory;
    return `<button class="category-filter" type="button" data-category="${value}" aria-pressed="${pressed}">${category}</button>`;
  }).join("");

  categoryFilters.querySelectorAll(".category-filter").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderCategoryFilters();
      renderCareers();
    });
  });
}

function matchesTimeFilter(career) {
  if (activeFilter === "favorites") return favoriteIds.has(careerId(career));
  if (activeFilter === "short") return career.years <= 4;
  if (activeFilter === "medium") return career.years >= 5 && career.years <= 8;
  if (activeFilter === "long") return career.years >= 9;
  return true;
}

function renderCareerCard(career) {
  const id = careerId(career);
  const opened = openCareerIds.has(id);
  const isFavorite = favoriteIds.has(id);
  return `
    <details class="career-card" id="${id}" data-career-id="${id}" ${opened ? "open" : ""}>
      <summary class="career-card-summary">
        <div class="card-top">
          <span class="career-icon ${career.iconColor}" aria-hidden="true">♥</span>
          <span class="category">${career.category}</span>
          <button class="favorite-toggle" type="button" aria-label="${isFavorite ? `Remove ${career.title} from favorites` : `Add ${career.title} to favorites`}" aria-pressed="${isFavorite}">
            <span aria-hidden="true">♥</span>
            <span class="sr-only">${isFavorite ? "Remove from favorites" : "Add to favorites"}</span>
          </button>
        </div>
        <h3>${career.title}</h3>
        <p>${career.description}</p>
        <div class="card-metrics">
          <div class="metric">
            <span class="metric-label">Education</span>
            <span class="metric-value">${career.education}</span>
          </div>
          <div class="metric">
            <span class="metric-label">Est. U.S. salary / yr</span>
            <span class="metric-value salary">${career.salary}</span>
          </div>
        </div>
        <span class="select-hint">♥ TAP TO EXPLORE</span>
      </summary>
      <div class="career-details">
        <span class="career-detail-label">ROLE DETAILS</span>
        <p>${career.details}</p>
      </div>
    </details>
  `;
}

function renderCareers() {
  const query = searchInput.value.trim().toLowerCase();
  const visibleCareers = careers.filter((career) => {
    const searchableText = `${career.title} ${career.category} ${career.description} ${career.details} ${career.keywords}`.toLowerCase();
    return matchesTimeFilter(career)
      && (activeCategory === "all" || career.category === activeCategory)
      && searchableText.includes(query);
  });

  resultsCount.textContent = `${visibleCareers.length} ${visibleCareers.length === 1 ? "path" : "paths"}`;

  if (visibleCareers.length === 0) {
    const noFavorites = activeFilter === "favorites" && favoriteIds.size === 0;
    const emptyHeading = noFavorites ? "No favorite paths yet." : "No paths found just yet.";
    const emptyMessage = noFavorites
      ? "Tap the heart on any career to save it here."
      : "Try a different search or filter.";
    careerGrid.innerHTML = `<div class="empty-state"><strong>${emptyHeading}</strong>${emptyMessage}</div>`;
    return;
  }

  careerGrid.innerHTML = visibleCareers.map(renderCareerCard).join("");
  careerGrid.querySelectorAll(".career-card").forEach((card) => {
    card.querySelector(".favorite-toggle").addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      toggleFavorite(card.dataset.careerId, event.currentTarget);
    });
    card.addEventListener("toggle", () => {
      const { careerId: id } = card.dataset;
      if (card.open) {
        openCareerIds.add(id);
        markCareerExplored(id);
      } else {
        openCareerIds.delete(id);
      }
    });
  });
}

function renderAchievements() {
  achievementList.innerHTML = categories.map((category) => {
    const unlocked = exploredCategories.has(category);
    return `<span class="achievement-badge ${unlocked ? "is-unlocked" : ""}" aria-label="${category} ${unlocked ? "badge unlocked" : "badge locked"}"><span class="badge-icon" aria-hidden="true">♥</span>${category}</span>`;
  }).join("");
}

function markCareerExplored(id) {
  if (exploredCareerIds.has(id)) return;
  const career = careers.find((item) => careerId(item) === id);
  if (!career) return;

  exploredCareerIds.add(id);
  exploredCategories.add(career.category);
  const count = exploredCareerIds.size;
  exploredCount.textContent = count;
  progressBar.setAttribute("aria-valuenow", count);
  progressFill.style.width = `${(count / careers.length) * 100}%`;
  renderAchievements();
}

function renderQuizRecommendations(event) {
  event.preventDefault();
  const selectedCategory = quizInterest.value;
  const minimumSalary = Number(document.querySelector("#quiz-salary").value);
  const maximumYears = Number(document.querySelector("#quiz-education").value);
  const matches = careers
    .filter((career) => (selectedCategory === "any" || career.category === selectedCategory)
      && career.salaryFloor >= minimumSalary
      && career.years <= maximumYears)
    .sort((a, b) => minimumSalary > 0
      ? b.salaryFloor - a.salaryFloor || a.years - b.years
      : a.years - b.years || b.salaryFloor - a.salaryFloor)
    .slice(0, 3);

  if (matches.length === 0) {
    quizResults.innerHTML = '<p class="quiz-results-note">No exact matches this round. Try a lower salary goal, a longer study time, or another field.</p>';
    return;
  }

  quizResults.innerHTML = `<p class="quiz-results-note">Your best-fit paths · choose one to open its career card:</p>${matches.map((career) => `
    <button class="match-card" type="button" data-open-career="${careerId(career)}">
      <strong>♥ ${career.title}</strong>
      <span>${career.education} · ${career.salary}</span>
    </button>
  `).join("")}`;
}

function setupJellyCursor() {
  const supportsCustomCursor = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!supportsCustomCursor || prefersReducedMotion) return;

  const cursor = document.querySelector("#jelly-cursor");
  document.documentElement.classList.add("custom-cursor");
  let animationFrame = 0;
  let lastTrailTime = 0;

  document.addEventListener("pointermove", (event) => {
    cancelAnimationFrame(animationFrame);
    animationFrame = requestAnimationFrame(() => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      cursor.classList.add("is-visible");
    });

    const now = performance.now();
    if (now - lastTrailTime > 130) {
      lastTrailTime = now;
      const trail = document.createElement("span");
      trail.className = "pixel-trail";
      trail.textContent = "♥";
      trail.style.left = `${event.clientX}px`;
      trail.style.top = `${event.clientY}px`;
      document.body.appendChild(trail);
      window.setTimeout(() => trail.remove(), 520);
    }
  });

  document.addEventListener("pointerover", (event) => {
    if (event.target instanceof Element) {
      cursor.classList.toggle("is-hovering", Boolean(event.target.closest("a, button, summary, select")));
    }
  });

  document.addEventListener("pointerdown", () => cursor.classList.add("is-pressed"));
  document.addEventListener("pointerup", () => cursor.classList.remove("is-pressed"));
  document.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));
}

totalCareers.textContent = careers.length;
updateFavoriteCount();
progressBar.setAttribute("aria-valuemax", careers.length);
document.querySelector("#explored-count").nextElementSibling.textContent = ` / ${careers.length}`;
quizInterest.insertAdjacentHTML("beforeend", categories.map((category) => `<option value="${category}">${category}</option>`).join(""));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    renderCareers();
  });
});

searchInput.addEventListener("input", renderCareers);
quizForm.addEventListener("submit", renderQuizRecommendations);
quizResults.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const matchButton = event.target.closest("[data-open-career]");
  if (!matchButton) return;
  const id = matchButton.dataset.openCareer;
  const card = document.getElementById(id);
  if (!card) {
    activeFilter = "all";
    activeCategory = "all";
    searchInput.value = "";
    filterButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.filter === "all")));
    renderCategoryFilters();
    renderCareers();
  }
  const targetCard = document.getElementById(id);
  if (targetCard) {
    targetCard.open = true;
    openCareerIds.add(id);
    markCareerExplored(id);
    targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

renderCategoryFilters();
renderAchievements();
renderCareers();
setupJellyCursor();
