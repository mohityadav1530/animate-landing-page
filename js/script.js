//  here the feature image change on scroll script 
const blocks = document.querySelectorAll('.feature-block');
const image = document.getElementById('featureImg');

let activeIndex = -1;

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = [...blocks].indexOf(entry.target);

        if (index !== activeIndex) {
          activeIndex = index;
          const newImage = entry.target.dataset.image;

          image.style.transition = 'opacity 0.1s ease-in-out';
          image.style.opacity = '0';

          setTimeout(() => {
            image.src = newImage;
            image.style.opacity = '1';
          }, 0);  
        }
      }
    });
  },
  {
    root: null,
    threshold: 0.1, 
    rootMargin: "0px 0px -40% 0px"  
  }
);

blocks.forEach(block => observer.observe(block));


//scorll bar section with content
const section = document.getElementById("scrollSection");
const dot = section.querySelector(".dot");
const cards = section.querySelectorAll(".card-content");
const timeline = section.querySelector(".timeline");

function clamp(num, min, max) {
  return Math.min(Math.max(num, min), max);
}

// Easing function for smooth transitions
function easeInOut(t) {
  return t < 0.5
    ? 2 * t * t
    : -1 + (4 - 2 * t) * t;
}

function update() {
  const rect = section.getBoundingClientRect();
  const viewHeight = window.innerHeight;

  if (rect.bottom <= 0 || rect.top >= viewHeight) {
    cards.forEach(card => {
      card.style.opacity = "0";
      card.style.pointerEvents = "none";
    });
    dot.style.top = "0px";
    return;
  }

  const startTrigger = viewHeight * 0.7;
  const endTrigger = viewHeight * 0.7;

  const totalRange = rect.height + (endTrigger - startTrigger);
  let rawProgress = (startTrigger - rect.top) / totalRange;
  rawProgress = clamp(rawProgress, 0, 1);

  const progress = easeInOut(rawProgress);

  const timelineHeight = timeline.offsetHeight;
  const dotHeight = dot.offsetHeight;
  const maxDotTop = timelineHeight - dotHeight;
  const dotTop = progress * maxDotTop;
  dot.style.top = `${dotTop}px`;

      const lineFill = timeline.querySelector(".line-fill");
      lineFill.style.height = `${dotTop + dotHeight / 2}px`;

  const totalCards = cards.length;

  cards.forEach((card, i) => {
    const segmentStart = i / totalCards;
    const segmentEnd = (i + 1) / totalCards;
    let opacity = 0;
    if (progress >= segmentStart && progress < segmentEnd) {
      opacity = (progress - segmentStart) / (segmentEnd - segmentStart);
    } else if (progress >= segmentEnd) {
      opacity = 1;
    }
    
    opacity = clamp(opacity, 0, 1);
    card.style.opacity = opacity;
    card.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
  });
}

function onScroll() {
  requestAnimationFrame(update);
}

window.addEventListener("scroll", onScroll);
window.addEventListener("resize", onScroll);

update();


// FAQ Accordion
document.querySelectorAll(".faq-question").forEach(q => {
  q.addEventListener("click", () => {
    const item = q.parentElement;

    document.querySelectorAll(".faq-item").forEach(i => {
      if(i !== item) i.classList.remove("active");
    });

    item.classList.toggle("active");
  });
});


// scroll animation for all js 
const boxes = document.querySelectorAll('.animated-box');
function animateOnScroll() {
  const windowHeight = window.innerHeight;

  boxes.forEach(box => {
    const rect = box.getBoundingClientRect();

    let visibleRatio = 1 - rect.top / windowHeight;
    visibleRatio = Math.min(Math.max(visibleRatio, 0), 1); 

    const fullyVisible = rect.top >= 0 && rect.bottom <= windowHeight;

    const opacity = fullyVisible ? 1 : (0 + visibleRatio * (1 - 0));

    const scale = 0.92 + visibleRatio * (1 - 0.92);

    box.style.transform = `translate3d(0, 0, 0) scale3d(${scale}, ${scale}, 1)`;
    box.style.opacity = opacity;
  });
}

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);
