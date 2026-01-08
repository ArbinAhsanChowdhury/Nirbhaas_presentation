let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
  
  document.getElementById('currentSlide').textContent = index + 1;
  document.getElementById('prevBtn').disabled = index === 0;
  document.getElementById('nextBtn').disabled = index === totalSlides - 1;

  // Initialize emotion demos when reaching that slide
  if (index === 5) {
    initEmotionDemos();
  }
}

document.getElementById('prevBtn').addEventListener('click', () => {
  if (currentSlideIndex > 0) {
    currentSlideIndex--;
    showSlide(currentSlideIndex);
  }
});

document.getElementById('nextBtn').addEventListener('click', () => {
  if (currentSlideIndex < totalSlides - 1) {
    currentSlideIndex++;
    showSlide(currentSlideIndex);
  }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === ' ') {
    e.preventDefault();
    document.getElementById('nextBtn').click();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    document.getElementById('prevBtn').click();
  }
});

document.getElementById('totalSlides').textContent = totalSlides;

// Create emotion demos
let demoInitialized = false;

function initEmotionDemos() {
  if (demoInitialized) return;
  demoInitialized = true;

  // Joy - Yellow, circles, medium speed
  new p5((p) => {
    let time = 0;
    let particles = [];
    
    p.setup = function() {
      const canvas = p.createCanvas(240, 240);
      canvas.parent('joyCanvas');
      
      for (let i = 0; i < 25; i++) {
        particles.push({
          x: p.random(240),
          y: p.random(240),
          offset: p.random(p.TWO_PI)
        });
      }
    };
    
    p.draw = function() {
      p.background(0, 0, 0, 30);
      time += 0.04;
      
      p.colorMode(p.HSB);
      p.noStroke();
      
      particles.forEach(particle => {
        const alpha = p.map(p.sin(time * 1.2 + particle.offset), -1, 1, 100, 255);
        p.fill(60, 70, 90, alpha);
        
        const x = 120 + p.cos(time + particle.offset) * 50;
        const y = 120 + p.sin(time + particle.offset) * 50;
        const size = 6 + p.sin(time + particle.offset) * 3;
        
        p.ellipse(x, y, size);
      });
    };
  });

  // Calm - Blue, waves, slow
  new p5((p) => {
    let time = 0;
    let particles = [];
    
    p.setup = function() {
      const canvas = p.createCanvas(240, 240);
      canvas.parent('calmCanvas');
      
      for (let i = 0; i < 20; i++) {
        particles.push({
          x: p.random(240),
          y: p.random(240),
          offset: p.random(p.TWO_PI)
        });
      }
    };
    
    p.draw = function() {
      p.background(0, 0, 0, 30);
      time += 0.02;
      
      p.colorMode(p.HSB);
      p.noStroke();
      
      particles.forEach(particle => {
        const alpha = p.map(p.sin(time * 0.8 + particle.offset), -1, 1, 100, 255);
        p.fill(180, 70, 90, alpha);
        
        const x = particle.x + p.sin(time + particle.offset) * 20;
        const y = particle.y + p.cos(time * 0.5 + particle.offset) * 15;
        const size = 5 + p.sin(time + particle.offset) * 2;
        
        p.ellipse(x, y, size);
      });
    };
  });

  // Excitement - Red, shards, fast
  new p5((p) => {
    let time = 0;
    let particles = [];
    
    p.setup = function() {
      const canvas = p.createCanvas(240, 240);
      canvas.parent('excitementCanvas');
      
      for (let i = 0; i < 35; i++) {
        particles.push({
          x: p.random(240),
          y: p.random(240),
          offset: p.random(p.TWO_PI),
          vx: p.random(-2, 2),
          vy: p.random(-2, 2)
        });
      }
    };
    
    p.draw = function() {
      p.background(0, 0, 0, 30);
      time += 0.08;
      
      p.colorMode(p.HSB);
      p.noStroke();
      
      particles.forEach(particle => {
        const alpha = p.map(p.sin(time * 2.5 + particle.offset), -1, 1, 120, 255);
        p.fill(0, 70, 90, alpha);
        
        particle.x += particle.vx * 2;
        particle.y += particle.vy * 2;
        
        if (particle.x < 0 || particle.x > 240) particle.vx *= -1;
        if (particle.y < 0 || particle.y > 240) particle.vy *= -1;
        
        const size = 5 + p.sin(time + particle.offset) * 3;
        p.ellipse(particle.x, particle.y, size);
      });
    };
  });
}

// Elements SDK Integration
const defaultConfig = {
  presentation_title: "🤫 NIRBHAAS",
  subtitle: "Communication Beyond Words",
  author_name: "A New Paradigm in Human Connection"
};

async function onConfigChange(config) {
  document.getElementById('mainTitle').textContent = config.presentation_title || defaultConfig.presentation_title;
  document.getElementById('subtitleText').textContent = config.subtitle || defaultConfig.subtitle;
  document.getElementById('authorName').textContent = config.author_name || defaultConfig.author_name;
}

if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig: defaultConfig,
    onConfigChange: onConfigChange,
    mapToCapabilities: (config) => ({
      recolorables: [],
      borderables: [],
      fontEditable: undefined,
      fontSizeable: undefined
    }),
    mapToEditPanelValues: (config) => new Map([
      ["presentation_title", config.presentation_title || defaultConfig.presentation_title],
      ["subtitle", config.subtitle || defaultConfig.subtitle],
      ["author_name", config.author_name || defaultConfig.author_name]
    ])
  });
}