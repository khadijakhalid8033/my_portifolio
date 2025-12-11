// ==================== AOS init ====================
AOS.init({
  duration: 700,
  easing: 'cubic-bezier(.2,.9,.2,1)',
  once: true,
  mirror: false
});

// ==================== Particles.js init ====================
/* Basic particle config. Tweak if you like. */
particlesJS("particles-js", {
  "particles": {
    "number": {"value": 45, "density": {"enable": true, "value_area": 800}},
    "color": {"value": "#3B82F6"},
    "shape": {"type": "circle"},
    "opacity": {"value": 0.12, "random": true},
    "size": {"value": 3, "random": true},
    "line_linked": {"enable": true, "distance": 150, "color": "#6EE7B7", "opacity": 0.06, "width": 1},
    "move": {"enable": true, "speed": 1.5, "direction": "none", "out_mode": "out"}
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {"onhover": {"enable": true, "mode": "grab"}, "onclick": {"enable": false}},
    "modes": {"grab": {"distance": 140, "line_linked": {"opacity": 0.12}}}
  },
  "retina_detect": true
});

// ==================== Typing effect ====================
const typingEl = document.getElementById('typing');
const phrases = [
  "AI Engineer & Web Developer.",
  "Building ML models and animated UIs.",
  "Open to collaboration and internships."
];
let pi = 0, ci = 0, direction = 1; // direction: 1 typing, -1 deleting
function typeLoop(){
  if(!typingEl) return;
  const current = phrases[pi];
  if(direction === 1){
    ci++;
    typingEl.textContent = current.slice(0,ci);
    if(ci === current.length){
      direction = -1;
      setTimeout(typeLoop, 1200);
      return;
    }
  } else {
    ci--;
    typingEl.textContent = current.slice(0,ci);
    if(ci === 0){
      direction = 1;
      pi = (pi + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, direction === 1 ? 90 : 40);
}
typeLoop();

// ==================== Header layout switching ====================
const header = document.getElementById('main-header');
const sections = document.querySelectorAll('section[data-section]');
const options = { root: null, rootMargin: '0px', threshold: 0.55 };

function setHeaderMode(mode){
  header.classList.remove('header--home','header--vertical-left','header--vertical-right');
  header.classList.add(mode);
}
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting) return;
    const name = entry.target.dataset.section;
    if(name === 'home') setHeaderMode('header--home');
    else if(name === 'about') setHeaderMode('header--vertical-left');
    else if(name === 'contact') setHeaderMode('header--vertical-right');
  });
}, options);

sections.forEach(s => obs.observe(s));

// =================================================
// Smooth scroll for internal nav links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href.startsWith('#')){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
      // update active header state quickly (helps when clicking)
      const sec = document.querySelector(href);
      if(sec) {
        const ds = sec.dataset.section;
        if(ds === 'about') setHeaderMode('header--vertical-left');
        else if(ds === 'contact') setHeaderMode('header--vertical-right');
        else setHeaderMode('header--home');
      }
    }
  });
});

// Set year in footer
document.getElementById('year').textContent = new Date().getFullYear();
