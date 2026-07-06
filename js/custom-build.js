// custom-build.js
// El menú mobile y el reveal on-scroll de [data-reveal] ya los resuelve
// js/scripts.js (compartido con la home). Acá van las interacciones
// propias de esta página: el configurador (tabs + chips) y el filmstrip.

  // keyboard navigation within each radiogroup
  document.querySelectorAll('.row-options').forEach(function (group) {
    group.addEventListener('keydown', function (e) {
      var options = Array.prototype.slice.call(group.querySelectorAll('.option'));
      var currentIndex = options.indexOf(document.activeElement);
      if (currentIndex === -1) return;
      var nextIndex = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIndex = (currentIndex + 1) % options.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIndex = (currentIndex - 1 + options.length) % options.length;
      if (nextIndex !== null) {
        e.preventDefault();
        options[nextIndex].focus();
        selectOption(options[nextIndex]);
      }
    });
  });

  // collapsible rows (useful on small screens, works everywhere)
  document.querySelectorAll('.row-header').forEach(function (header) {
    header.addEventListener('click', function () {
      var row = header.closest('.config-row');
      var collapsed = row.classList.toggle('is-collapsed');
      header.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    });
  });

    /* ==========================================
     Seccion de 01 a 05
  ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".process-card");

    if (!cards.length) return;

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            cards.forEach(c => c.classList.remove("is-hover"));

            card.classList.add("is-hover");

        });

    });

    const grid = document.querySelector(".process__grid");

    if (grid) {

        grid.addEventListener("mouseleave", () => {

            cards.forEach(c => c.classList.remove("is-hover"));

        });

    }

});


document.addEventListener("DOMContentLoaded", () => {

  const img = document.getElementById("guitarImage");

  let state = {
    body: "clasica",
    wood: "caoba"
  };

  const updateImage = () => {

    const fileName = `./assets/images/guitarra-${state.body}-${state.wood}.png`;

    img.classList.add("is-changing");

    setTimeout(() => {
      img.src = fileName;
      img.classList.remove("is-changing");
    }, 200);
  };

  document.querySelectorAll(".gb-option").forEach(btn => {

    btn.addEventListener("click", () => {

      const group = btn.closest(".gb-group").dataset.type;

      const value =
        btn.dataset.body || btn.dataset.wood;

      // actualizar estado
      state[group] = value;

      // UI active
      btn.parentElement.querySelectorAll(".gb-option")
        .forEach(b => b.classList.remove("is-active"));

      btn.classList.add("is-active");

      updateImage();
    });

  });

});



document.addEventListener("DOMContentLoaded", () => {

  /* ==========================================
     CONFIGURADOR: tabs + panel con chips
  ========================================== */
  const tabs = document.querySelectorAll(".build-config-tab");
  const panes = document.querySelectorAll(".build-config-pane");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.target;

      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      panes.forEach((pane) => {
        pane.classList.toggle("is-active", pane.id === target);
      });
    });
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("is-selected");
    });
  });

  // gallery-section.js
// Controla qué tarjeta aparece "destacada" (elevada) a través de las
// flechas y los puntos de paginación, tomando la idea de la referencia
// de la grilla de producto (TOP SALES).

document.addEventListener("DOMContentLoaded", () => {
  const cards = Array.from(document.querySelectorAll(".gallery-card"));
  const dots = Array.from(document.querySelectorAll(".dot"));
  const prevBtn = document.getElementById("galleryPrev");
  const nextBtn = document.getElementById("galleryNext");

  if (!cards.length) return;

  let current = cards.findIndex((c) => c.classList.contains("is-featured"));
  if (current === -1) current = 0;

  const cardsPerPage = Math.ceil(cards.length / dots.length) || 1;

  const setFeatured = (index) => {
    current = (index + cards.length) % cards.length;

    cards.forEach((card, i) => {
      card.classList.toggle("is-featured", i === current);
    });

    const page = Math.floor(current / cardsPerPage);
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === page));

    cards[current].scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  prevBtn?.addEventListener("click", () => setFeatured(current - 1));
  nextBtn?.addEventListener("click", () => setFeatured(current + 1));

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const page = Number(dot.dataset.page);
      setFeatured(page * cardsPerPage);
    });
  });

  cards.forEach((card, i) => {
    card.addEventListener("click", () => setFeatured(i));
  });

  setFeatured(current);
});

  /* ==========================================
     FILMSTRIP: arrastre, botones y barra de progreso
  ========================================== */
  const track = document.getElementById("filmTrack");
  const prevBtn = document.getElementById("filmPrev");
  const nextBtn = document.getElementById("filmNext");
  const progress = document.getElementById("filmProgress");
  const currentLabel = document.getElementById("filmCurrent");

  if (track) {
    const frames = track.querySelectorAll(".build-filmstrip-frame");
    const total = frames.length;

    const frameStep = () => {
      const frame = frames[0];
      const style = getComputedStyle(track);
      const gap = parseFloat(style.columnGap || style.gap || "18");
      return frame.getBoundingClientRect().width + gap;
    };

    const updateProgress = () => {
      const max = track.scrollWidth - track.clientWidth;
      const ratio = max > 0 ? track.scrollLeft / max : 0;
      if (progress) progress.style.width = `${Math.max(8, ratio * 100)}%`;

      const index = Math.round(track.scrollLeft / frameStep());
      const clamped = Math.min(total, Math.max(1, index + 1));
      if (currentLabel) currentLabel.textContent = String(clamped).padStart(2, "0");
    };

    prevBtn?.addEventListener("click", () => {
      track.scrollBy({ left: -frameStep(), behavior: "smooth" });
    });

    nextBtn?.addEventListener("click", () => {
      track.scrollBy({ left: frameStep(), behavior: "smooth" });
    });

    track.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();

    /* Drag horizontal con mouse / touch */
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;

    const pointerX = (e) => (e.type.includes("touch") ? e.touches[0].pageX : e.pageX);

    const dragStart = (e) => {
      isDown = true;
      startX = pointerX(e);
      scrollStart = track.scrollLeft;
      track.classList.add("is-dragging");
    };

    const dragMove = (e) => {
      if (!isDown) return;
      const walk = (pointerX(e) - startX) * 1.15;
      track.scrollLeft = scrollStart - walk;
    };

    const dragEnd = () => {
      isDown = false;
      track.classList.remove("is-dragging");
    };

    track.addEventListener("mousedown", dragStart);
    track.addEventListener("mousemove", dragMove);
    track.addEventListener("mouseup", dragEnd);
    track.addEventListener("mouseleave", dragEnd);
    track.addEventListener("touchstart", dragStart, { passive: true });
    track.addEventListener("touchmove", dragMove, { passive: true });
    track.addEventListener("touchend", dragEnd);
  }

});


/* ==========================================
   LUTHIERS
========================================== */

const luthiersTrack = document.getElementById("luthiersTrack");

if (luthiersTrack) {

  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;

  const getPointerX = (e) =>
    e.type.includes("touch") ? e.touches[0].pageX : e.pageX;

  const dragStart = (e) => {
    isDown = true;
    luthiersTrack.classList.add("is-dragging");

    startX = getPointerX(e);
    scrollLeft = luthiersTrack.scrollLeft;
  };

  const dragMove = (e) => {
    if (!isDown) return;

    const x = getPointerX(e);
    const walk = (x - startX) * 1.2;

    luthiersTrack.scrollLeft = scrollLeft - walk;
  };

  const dragEnd = () => {
    isDown = false;
    luthiersTrack.classList.remove("is-dragging");
  };

  /* Mouse */

  luthiersTrack.addEventListener("mousedown", dragStart);
  luthiersTrack.addEventListener("mousemove", dragMove);
  luthiersTrack.addEventListener("mouseup", dragEnd);
  luthiersTrack.addEventListener("mouseleave", dragEnd);

  /* Touch */

  luthiersTrack.addEventListener("touchstart", dragStart, {
    passive: true,
  });

  luthiersTrack.addEventListener("touchmove", dragMove, {
    passive: true,
  });

  luthiersTrack.addEventListener("touchend", dragEnd);

}

/* ==========================================
   LUTHIERS REVEAL
========================================== */

const luthierCards = document.querySelectorAll(".luthier-card");

const luthierObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("is-visible");

        }

    });

},{
    threshold:.15
});

luthierCards.forEach(card=>{

    luthierObserver.observe(card);

});