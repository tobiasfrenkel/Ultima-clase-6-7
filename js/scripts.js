// Interacciones generales: reveal editorial, hover de cursos, partes de guitarra y marquee continuo.
document.addEventListener("DOMContentLoaded", () => {

document.querySelectorAll("video").forEach(v => {
  v.muted = true;
  v.playsInline = true;
  v.autoplay = true;

  const playPromise = v.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {});
  }
});

  // Revela bloques al entrar en pantalla
  const revealItems = document.querySelectorAll("[data-reveal]");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  
    // Navbar toggle
  
  revealItems.forEach((item) => revealObserver.observe(item));


  const menuToggle=document.querySelector(".menu-toggle");
const mainNav=document.querySelector(".main-nav");

menuToggle.addEventListener("click",()=>{

    menuToggle.classList.toggle("active");
    mainNav.classList.toggle("active");

});

document.querySelectorAll(".main-nav a").forEach(link=>{

    link.addEventListener("click",()=>{

        menuToggle.classList.remove("active");
        mainNav.classList.remove("active");

    });

});

  

  // Animacion de las palabras en About Section

  const fillStatements = document.querySelectorAll(".statement");

  if (fillStatements.length > 0) {

    const wrapTextContent = (container, text) => {
      text.split(/(\s+)/).forEach((part) => {
        if (/^\s+$/.test(part)) {
          container.appendChild(document.createTextNode(part));
          return;
        }

        const wordSpan = document.createElement("span");
        wordSpan.className = "statement-word";

        part.split("").forEach((char) => {
          const span = document.createElement("span");
          span.className = "statement-char";
          span.textContent = char;
          wordSpan.appendChild(span);
        });

        container.appendChild(wordSpan);
      });
    };

    fillStatements.forEach((statement) => {
      const originalNodes = Array.from(statement.childNodes);
      statement.innerHTML = "";

      originalNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE && /^\s*$/.test(node.textContent || "")) {
          return;
        }

        if (node.nodeType === Node.ELEMENT_NODE && node.nodeName === "BR") {
          statement.appendChild(document.createElement("br"));
          return;
        }

        if (node.nodeType === Node.ELEMENT_NODE && node.classList.contains("statement-line")) {
          const line = document.createElement("span");
          line.className = "statement-line";
          wrapTextContent(line, node.textContent || "");
          statement.appendChild(line);
          return;
        }

        wrapTextContent(statement, node.textContent || "");
      });
    });

    const updateFill = () => {
      fillStatements.forEach((statement) => {
        const chars = statement.querySelectorAll(".statement-char");
        const rect = statement.getBoundingClientRect();
        const winHeight = window.innerHeight;

        const start = winHeight * 0.95;
        const end = winHeight * 0.25;

        const progress = Math.min(
          Math.max((start - rect.top) / (start - end), 0),
          1
        );

        const fillCount = Math.round(progress * chars.length);

        chars.forEach((char, index) => {
          if (index < fillCount) {
            char.classList.add("is-filled");
          } else {
            char.classList.remove("is-filled");
          }
        });
      });
    };

    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateFill();
          ticking = false;
        });
        ticking = true;
      }
    };

    updateFill();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateFill);
  }


const track = document.querySelector(".about-track");
const prevBtn = document.querySelector(".about-prev");
const nextBtn = document.querySelector(".about-next");

if (track && prevBtn && nextBtn) {

    const step = () =>
        track.querySelector(".about-card").offsetWidth + 24;

    const update = () => {
        const max = track.scrollWidth - track.clientWidth;
        const current = track.scrollLeft;

        const atStart = current <= 5;
        const atEnd = current >= max - 5;

        prevBtn.classList.toggle("is-hidden", atStart);
        nextBtn.classList.toggle("is-hidden", atEnd);
    };

    prevBtn.addEventListener("click", () => {
        track.scrollBy({ left: -step(), behavior: "smooth" });
    });

    nextBtn.addEventListener("click", () => {
        track.scrollBy({ left: step(), behavior: "smooth" });
    });

    /* drag */
    let isDown = false;
    let startX;
    let scrollLeft;

    const x = (e) =>
        e.type.includes("mouse") ? e.pageX : e.touches[0].pageX;

    const start = (e) => {
        isDown = true;
        startX = x(e);
        scrollLeft = track.scrollLeft;
        track.classList.add("is-dragging");
    };

    const move = (e) => {
        if (!isDown) return;
        const walk = (x(e) - startX) * 1.2;
        track.scrollLeft = scrollLeft - walk;
    };

    const stop = () => {
        isDown = false;
        track.classList.remove("is-dragging");
    };

    track.addEventListener("mousedown", start);
    track.addEventListener("mousemove", move);
    track.addEventListener("mouseup", stop);
    track.addEventListener("mouseleave", stop);

    track.addEventListener("touchstart", start, { passive: true });
    track.addEventListener("touchmove", move, { passive: false });
    track.addEventListener("touchend", stop);

    track.addEventListener("scroll", update);
    window.addEventListener("resize", update);

    update();
}

/* MOBILE TAP */
const cards = document.querySelectorAll(".about-card");

if (cards.length) {

    let active = null;

    cards.forEach(card => {
        card.addEventListener("click", () => {

            if (active === card) {
                card.classList.remove("is-active");
                active = null;
                return;
            }

            if (active) active.classList.remove("is-active");

            card.classList.add("is-active");
            active = card;
        });
    });

    document.addEventListener("click", (e) => {
        if (!e.target.closest(".about-card")) {
            cards.forEach(c => c.classList.remove("is-active"));
            active = null;
        }
    });

    if (window.innerWidth <= 900) {

    // desactiva drag en mobile (mejor UX)
    track?.removeEventListener("mousedown", start);
    track?.removeEventListener("mousemove", move);
    track?.removeEventListener("mouseup", stop);
    track?.removeEventListener("mouseleave", stop);
}
}

document.addEventListener("DOMContentLoaded", () => {

  const impact = document.querySelector(".impact");

  if (!impact) return;

  window.addEventListener("mousemove", (e) => {

    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;

    impact.style.setProperty("--mx", `${x}%`);
    impact.style.setProperty("--my", `${y}%`);

  });

});

 // =========================
// COURSE VIDEO HOVER
// =========================

const courseCards = document.querySelectorAll(".course-card");

courseCards.forEach(card => {
  const video = card.querySelector(".course-video");

  const activate = () => {
    courseCards.forEach(c => {
      c.classList.remove("is-active");
      const v = c.querySelector("course-video");
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
    });

    card.classList.add("is-active");

    if (video) {
      video.currentTime = 0;
      video.play();
    }
  };

  card.addEventListener("mouseenter", activate);
  card.addEventListener("focusin", activate);
});


  // =========================
  // PARTES DE GUITARRA
  // =========================
  const partBlocks = document.querySelectorAll(".part-block");
  const partsImage = document.querySelector("#parts-image");

  function activateBlock(block) {
    if (!partsImage) return;
    if (block.classList.contains("is-selected")) return;

    partBlocks.forEach(item => item.classList.remove("is-selected"));
    block.classList.add("is-selected");

    const button = block.querySelector(".part-item");

    partsImage.classList.remove("is-visible");

    setTimeout(() => {
      partsImage.src = button.dataset.image;
      partsImage.alt = button.textContent.trim();
      partsImage.classList.add("is-visible");
    }, 180);
  }

  partBlocks.forEach((block) => {
    const button = block.querySelector(".part-item");

    button.addEventListener("click", () => {
      activateBlock(block);
    });
  });

  if (partsImage) {
    partsImage.classList.add("is-visible");
  }

  const impact = document.querySelector(".impact");

  if (impact) {

    let targetX = 50;
    let targetY = 50;

    let currentX = 50;
    let currentY = 50;

    let offsetX = 0;
    let offsetY = 0;

    impact.addEventListener("mousemove", (e) => {
      const rect = impact.getBoundingClientRect();

      targetX = ((e.clientX - rect.left) / rect.width) * 100;
      targetY = ((e.clientY - rect.top) / rect.height) * 100;

      const dx = (e.clientX - rect.left - rect.width / 2) * 0.08;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.08;

      offsetX = dx;
      offsetY = dy;
    });

    function animate() {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      offsetX *= 0.92;
      offsetY *= 0.92;

      impact.style.setProperty("--x", currentX + "%");
      impact.style.setProperty("--y", currentY + "%");

      impact.style.setProperty("--dx", offsetX);
      impact.style.setProperty("--dy", offsetY);

      requestAnimationFrame(animate);
    }

    animate();
  }


  const marquee = document.querySelector(".marquee-track");
  if (marquee) {
    marquee.innerHTML += marquee.innerHTML;
  }


  const workshopVideo = document.querySelector('.video-placeholder');

  if (workshopVideo) {
    workshopVideo.muted = true;
    workshopVideo.loop = true;
    workshopVideo.controls = false;
    workshopVideo.setAttribute('tabindex', '-1');

    const playObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
          const p = workshopVideo.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } else {
          workshopVideo.pause();
        }
      });
    }, { threshold: [0.25, 0.5, 0.75] });

const videoSection = document.querySelector('.wide-video');

if (videoSection) {
  playObserver.observe(videoSection);
}
  }

});

/* ======================================================
   IMPACT SECTION
====================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const impact = document.querySelector(".impact");

    if (!impact) return;

    const video = impact.querySelector(".impact-video");
    const grid = impact.querySelector(".impact-grid-lines");

    /* ==========================================
       REVEAL
    ========================================== */

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                impact.classList.add("is-visible");

            }

        });

    },{

        threshold:.28

    });

    observer.observe(impact);

    /* ==========================================
       REDUCED MOTION
    ========================================== */

    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){

        impact.classList.add("is-visible");
        return;

    }

    /* ==========================================
       MOUSE PARALLAX
    ========================================== */

    let targetX = 0;
    let targetY = 0;

    let currentX = 0;
    let currentY = 0;

    impact.addEventListener("mousemove",(e)=>{

        const rect = impact.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        targetX = (x - .5) * 18;
        targetY = (y - .5) * 18;

    });

    impact.addEventListener("mouseleave",()=>{

        targetX = 0;
        targetY = 0;

    });

    /* ==========================================
       SCROLL PARALLAX
    ========================================== */

    let scrollY = 0;

    function updateScroll(){

        const rect = impact.getBoundingClientRect();

        const center = window.innerHeight * .5;

        scrollY = (rect.top - center) * -.03;

    }

    window.addEventListener("scroll",updateScroll,{
        passive:true
    });

    window.addEventListener("resize",updateScroll);

    updateScroll();

    /* ==========================================
       ANIMATION LOOP
    ========================================== */

    function animate(){

        currentX += (targetX-currentX)*.08;
        currentY += (targetY-currentY)*.08;

        if(video){

            video.style.transform =
            `translate(calc(-50% + ${currentX}px), calc(-50% + ${currentY + scrollY}px))
             scale(1.12)`;

        }

        if(grid){

            grid.style.transform =
            `translateX(${currentX*.45}px)`;

        }

        requestAnimationFrame(animate);

    }

    animate();

});

// =========================
// INTRO FAST ANIMATION
// =========================

const revealElements = document.querySelectorAll("[data-reveal]");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add("is-visible");

    if (entry.target.classList.contains("stats-grid")) {
      entry.target.classList.add("is-visible");
      animateNumbers(entry.target);
    }

    observer.unobserve(entry.target); // 🔥 clave: corre UNA vez
  });
}, {
  threshold: 0.25
});

revealElements.forEach(el => observer.observe(el));


// =========================
// COUNT UP RÁPIDO (MÁS NATURAL)
// =========================

function animateNumbers(container) {
  const numbers = container.querySelectorAll("strong");

  numbers.forEach(el => {
    const text = el.textContent.trim();
    const match = text.match(/\d+/);

    if (!match) return;

    const target = parseInt(match[0]);
    const suffix = text.replace(match[0], "");

    let current = 0;
    const duration = 600; // 🔥 más rápido
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = target / steps;

    const counter = setInterval(() => {
      current += increment;

      if (current >= target) {
        el.textContent = target + suffix;
        clearInterval(counter);
      } else {
        el.textContent = Math.floor(current) + suffix;
      }
    }, stepTime);
  });
}