const portfolioItems = [
  {
    title: "Jardim em silêncio",
    category: "casamentos",
    label: "Casamentos",
    place: "Campos do Jordão",
    year: "2026",
    description: "Uma celebração pequena, com mesa longa, votos discretos e luz fria atravessando o fim da tarde.",
    tone: "linear-gradient(145deg, rgba(200,168,115,.2), rgba(110,98,87,.2), rgba(18,20,23,.95))"
  },
  {
    title: "Dois corpos, uma pausa",
    category: "casais",
    label: "Casais",
    place: "Paraty",
    year: "2025",
    description: "Retratos conduzidos pelo vento, por conversas baixas e por uma estética calma de litoral antigo.",
    tone: "linear-gradient(135deg, rgba(244,239,232,.12), rgba(18,20,23,.96)), radial-gradient(circle at 70% 25%, rgba(200,168,115,.25), transparent 10rem)"
  },
  {
    title: "Casa de domingo",
    category: "familia",
    label: "Família",
    place: "São Paulo",
    year: "2026",
    description: "Afeto cotidiano em imagens íntimas, com textura suave e atenção aos gestos que passam rápido.",
    tone: "linear-gradient(155deg, rgba(110,98,87,.28), rgba(18,20,23,.95)), radial-gradient(circle at 36% 32%, rgba(244,239,232,.2), transparent 8rem)"
  },
  {
    title: "Baixa luz",
    category: "editorial",
    label: "Editorial",
    place: "Ateliê privado",
    year: "2025",
    description: "Retratos de presença para posicionamento pessoal, com sombras profundas e direção precisa.",
    tone: "linear-gradient(90deg, rgba(9,9,11,.96), rgba(200,168,115,.14), rgba(18,20,23,.9))"
  },
  {
    title: "Mesa para vinte",
    category: "eventos",
    label: "Eventos",
    place: "Pinheiros",
    year: "2026",
    description: "Um encontro intimista tratado como narrativa editorial, da chegada dos convidados ao último brinde.",
    tone: "linear-gradient(145deg, rgba(200,168,115,.16), rgba(18,20,23,.96)), repeating-linear-gradient(45deg, rgba(244,239,232,.04) 0 1px, transparent 1px 14px)"
  },
  {
    title: "Antes dos votos",
    category: "casamentos",
    label: "Casamentos",
    place: "Ilhabela",
    year: "2025",
    description: "Preparativos, silêncio e expectativa costurados por uma edição atemporal e delicada.",
    tone: "radial-gradient(circle at 30% 18%, rgba(244,239,232,.19), transparent 10rem), linear-gradient(145deg, rgba(110,98,87,.2), rgba(9,9,11,.96))"
  },
  {
    title: "Primeiro colo",
    category: "familia",
    label: "Família",
    place: "Higienópolis",
    year: "2026",
    description: "Uma manhã de família com imagens calmas, presença real e beleza sem pressa.",
    tone: "linear-gradient(155deg, rgba(244,239,232,.09), rgba(200,168,115,.12), rgba(18,20,23,.96))"
  },
  {
    title: "Retrato de marca",
    category: "editorial",
    label: "Editorial",
    place: "Jardins",
    year: "2025",
    description: "Imagem pessoal para uma marca premium, com direção limpa, elegante e segura.",
    tone: "linear-gradient(120deg, rgba(9,9,11,.92), rgba(110,98,87,.28), rgba(18,20,23,.94))"
  },
  {
    title: "Brinde reservado",
    category: "eventos",
    label: "Eventos",
    place: "Vila Nova",
    year: "2026",
    description: "Celebração pequena, atmosfera noturna e registro discreto dos detalhes que sustentam a memória.",
    tone: "radial-gradient(circle at 72% 38%, rgba(200,168,115,.24), transparent 9rem), linear-gradient(145deg, rgba(9,9,11,.98), rgba(18,20,23,.86))"
  }
];

const testimonials = [
  {
    quote: "Foi uma experiência leve, delicada e muito especial. As imagens ficaram cheias de verdade e beleza.",
    name: "Marina e Theo",
    type: "Casamento intimista"
  },
  {
    quote: "O cuidado em cada detalhe fez toda diferença. O resultado superou o que imaginávamos sem perder quem somos.",
    name: "Isabela Rocha",
    type: "Retratos editoriais"
  },
  {
    quote: "Nos sentimos à vontade do início ao fim, e isso apareceu em cada imagem. Foi bonito viver e ainda mais bonito rever.",
    name: "Clara, Rafael e Lia",
    type: "Família"
  }
];

const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
const gallery = document.querySelector("[data-gallery]");
const filterButtons = document.querySelectorAll("[data-filter]");
const modal = document.querySelector("[data-modal]");
const modalArt = document.querySelector("[data-modal-art]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalCategory = document.querySelector("[data-modal-category]");
const modalDescription = document.querySelector("[data-modal-description]");
const modalMeta = document.querySelector("[data-modal-meta]");
let activeFilter = "todos";
let activePortfolioIndex = 0;
let visiblePortfolioItems = [...portfolioItems];

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
});

menuToggle.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

function portfolioBackground(item) {
  return `${item.tone}, repeating-linear-gradient(0deg, rgba(244,239,232,.035) 0 1px, transparent 1px 11px)`;
}

function renderGallery() {
  visiblePortfolioItems = activeFilter === "todos"
    ? [...portfolioItems]
    : portfolioItems.filter((item) => item.category === activeFilter);

  gallery.innerHTML = visiblePortfolioItems.map((item, index) => `
    <article class="portfolio-card reveal visible" data-index="${index}">
      <div class="portfolio-art" style="background: ${portfolioBackground(item)}"><b class="art-label">sua obra de arte aqui</b></div>
      <div class="portfolio-info">
        <span>${item.label}</span>
        <h3>${item.title}</h3>
        <div class="portfolio-meta">
          <small>${item.place}</small>
          <small>${item.year}</small>
        </div>
      </div>
    </article>
  `).join("");

  gallery.querySelectorAll(".portfolio-card").forEach((card) => {
    card.addEventListener("click", () => openPortfolioModal(Number(card.dataset.index)));
  });
}

function openPortfolioModal(index) {
  activePortfolioIndex = index;
  const item = visiblePortfolioItems[activePortfolioIndex];
  modalArt.style.background = portfolioBackground(item);
  modalTitle.textContent = item.title;
  modalCategory.textContent = item.label;
  modalDescription.textContent = item.description;
  modalMeta.textContent = `${item.place} · ${item.year}`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closePortfolioModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function movePortfolio(direction) {
  activePortfolioIndex = (activePortfolioIndex + direction + visiblePortfolioItems.length) % visiblePortfolioItems.length;
  openPortfolioModal(activePortfolioIndex);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderGallery();
  });
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", closePortfolioModal);
});

document.querySelector("[data-modal-prev]").addEventListener("click", () => movePortfolio(-1));
document.querySelector("[data-modal-next]").addEventListener("click", () => movePortfolio(1));

const videoModal = document.querySelector("[data-video-modal]");
const videoTitle = document.querySelector("[data-video-title]");

document.querySelectorAll("[data-video]").forEach((card) => {
  card.addEventListener("click", () => {
    videoTitle.textContent = card.dataset.video;
    videoModal.classList.add("open");
    videoModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  });
});

document.querySelectorAll("[data-close-video]").forEach((button) => {
  button.addEventListener("click", () => {
    videoModal.classList.remove("open");
    videoModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePortfolioModal();
    videoModal.classList.remove("open");
    videoModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  if (modal.classList.contains("open") && event.key === "ArrowRight") {
    movePortfolio(1);
  }

  if (modal.classList.contains("open") && event.key === "ArrowLeft") {
    movePortfolio(-1);
  }
});

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const accordion = item.parentElement;
    accordion.querySelectorAll(".faq-item").forEach((faq) => {
      if (faq !== item) faq.classList.remove("open");
    });
    item.classList.toggle("open");
  });
});

const testimonialTrack = document.querySelector("[data-testimonials]");
const dots = document.querySelector("[data-dots]");
let activeTestimonial = 0;

function renderTestimonials() {
  testimonialTrack.innerHTML = testimonials.map((testimonial, index) => `
    <article class="testimonial-slide ${index === activeTestimonial ? "active" : ""}">
      <blockquote>“${testimonial.quote}”</blockquote>
      <div class="client-line">
        <span class="client-mark">${testimonial.name.charAt(0)}</span>
        <div>
          <strong>${testimonial.name}</strong>
          <span>${testimonial.type}</span>
        </div>
      </div>
    </article>
  `).join("");

  dots.innerHTML = testimonials.map((_, index) => `
    <button type="button" class="${index === activeTestimonial ? "active" : ""}" aria-label="Ver depoimento ${index + 1}" data-dot="${index}"></button>
  `).join("");

  dots.querySelectorAll("[data-dot]").forEach((dot) => {
    dot.addEventListener("click", () => {
      activeTestimonial = Number(dot.dataset.dot);
      renderTestimonials();
    });
  });
}

function moveTestimonial(direction) {
  activeTestimonial = (activeTestimonial + direction + testimonials.length) % testimonials.length;
  renderTestimonials();
}

document.querySelector("[data-prev]").addEventListener("click", () => moveTestimonial(-1));
document.querySelector("[data-next]").addEventListener("click", () => moveTestimonial(1));

setInterval(() => moveTestimonial(1), 7000);

renderGallery();
renderTestimonials();
