/* -------------------------------------------------------------
   SCRIPT.JS - Priyanshu Raj Personal Portfolio
   Interactive Elements, Canvas Particles, CMD+K, and Theme Logic
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. Particle Network Background (Canvas)
  // ==========================================
  const canvas = document.getElementById('fx-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height, particles = [];
    let active = true;
    let mouse = { x: null, y: null };

    function initCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      
      // Responsive particle count
      const count = Math.min(80, Math.floor((width * height) / 20000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 0.8
      }));
    }

    initCanvas();
    window.addEventListener('resize', initCanvas);
    
    // Track mouse for connection links
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    // Pause canvas if tab is hidden
    document.addEventListener('visibilitychange', () => {
      active = document.visibilityState === 'visible';
    });

    // Curated accent RGB color values
    const isDark = () => !document.documentElement.hasAttribute('data-theme') || document.documentElement.getAttribute('data-theme') === 'dark';
    
    function draw() {
      if (!active) {
        requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      
      // Determine dynamic theme colors
      const accentColor = isDark() ? '139, 123, 255' : '99, 102, 241';
      const nodeColor = isDark() ? 'rgba(0, 229, 255, 0.4)' : 'rgba(6, 182, 212, 0.3)';

      // Update positions
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce boundaries
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      });

      // Draw particle connections
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        
        // Draw node
        ctx.fillStyle = nodeColor;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fill();

        // Connect nodes to each other
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.12;
            ctx.strokeStyle = `rgba(${accentColor}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Connect nodes to mouse pointer
        if (mouse.x !== null && mouse.y !== null) {
          const mDist = Math.hypot(p1.x - mouse.x, p1.y - mouse.y);
          if (mDist < 150) {
            const alpha = (1 - mDist / 150) * 0.18;
            ctx.strokeStyle = `rgba(${accentColor}, ${alpha})`;
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    }
    
    draw();
  }

  // ==========================================
  // 2. Custom Cursor & Spotlight Glow Tracker
  // ==========================================
  const cur = document.getElementById('cur');
  const spotlight = document.getElementById('spotlight');

  window.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;
    
    if (cur) {
      cur.style.left = `${x}px`;
      cur.style.top = `${y}px`;
    }
    if (spotlight) {
      spotlight.style.left = `${x}px`;
      spotlight.style.top = `${y}px`;
    }
  });

  // Expand cursor on hovering interactive elements
  const interactives = 'a, button, .iconbtn, .kbd-hint, .p-item, .pcard, .profile-card, .btn, #scrollTop';
  document.body.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactives)) {
      cur?.classList.add('hov');
    }
  });

  document.body.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactives)) {
      cur?.classList.remove('hov');
    }
  });

  // ==========================================
  // 3. Magnetic Hover Animation
  // ==========================================
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const bounds = btn.getBoundingClientRect();
      const x = e.clientX - bounds.left - bounds.width / 2;
      const y = e.clientY - bounds.top - bounds.height / 2;
      
      // Pull toward cursor slightly
      btn.style.transform = `translate(${x * 0.28}px, ${y * 0.28}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // ==========================================
  // 4. 3D Card Perspective Tilt
  // ==========================================
  document.querySelectorAll('.pcard, .profile-card, .phil-card').forEach(card => {
    card.style.transformStyle = 'preserve-3d';
    card.style.willChange = 'transform';

    card.addEventListener('mousemove', (e) => {
      const bounds = card.getBoundingClientRect();
      const relativeX = (e.clientX - bounds.left) / bounds.width - 0.5; // Range: -0.5 to 0.5
      const relativeY = (e.clientY - bounds.top) / bounds.height - 0.5; // Range: -0.5 to 0.5

      // Slight rotation factor
      const rotY = relativeX * 8; 
      const rotX = -relativeY * 8; 
      
      card.style.transform = `perspective(800px) rotateY(${rotY}deg) rotateX(${rotX}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ==========================================
  // 5. Scroll Progress Bar & Nav styling
  // ==========================================
  const progress = document.getElementById('progress');
  const nav = document.getElementById('nav');
  const scrollTop = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    const scrollDoc = document.documentElement;
    const scrollMax = scrollDoc.scrollHeight - scrollDoc.clientHeight;
    const scrollPercent = (scrollDoc.scrollTop / scrollMax) * 100;
    
    if (progress) {
      progress.style.width = `${scrollPercent}%`;
    }
    
    // Add border background when page scrolls
    if (nav) {
      nav.classList.toggle('scrolled', scrollDoc.scrollTop > 20);
    }
    
    // Show/hide scroll top arrow
    if (scrollTop) {
      scrollTop.classList.toggle('show', scrollDoc.scrollTop > 500);
    }
  });

  if (scrollTop) {
    scrollTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ==========================================
  // 6. Intersection Observer Scroll Reveals
  // ==========================================
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ==========================================
  // 7. Stats Counter Rollup Animation
  // ==========================================
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        let current = 0;
        const duration = 1200; // in milliseconds
        const frameTime = 16;  // ~60fps
        const totalFrames = Math.round(duration / frameTime);
        let frame = 0;

        const countTimer = setInterval(() => {
          frame++;
          // Ease-out quad formula
          const progress = frame / totalFrames;
          const easeProgress = progress * (2 - progress);
          current = Math.round(easeProgress * target);

          el.textContent = current.toLocaleString();

          if (frame >= totalFrames) {
            el.textContent = target.toLocaleString();
            clearInterval(countTimer);
          }
        }, frameTime);
        
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.2 });

  counters.forEach(counter => counterObserver.observe(counter));

  // ==========================================
  // 8. Spotlight Command Palette (CMD + K)
  // ==========================================
  const sections = [
    { label: 'About Me', tag: 'section', href: '#about' },
    { label: 'Engineering Philosophy', tag: 'section', href: '#philosophy' },
    { label: 'Featured Projects', tag: 'section', href: '#projects' },
    { label: 'HealthBridge (Healthcare AI)', tag: 'project', href: '#projects' },
    { label: 'Voxa AI (Speech Translation)', tag: 'project', href: '#projects' },
    { label: 'DentWise (Clinic Management SaaS)', tag: 'project', href: '#projects' },
    { label: 'Growth Arc / Path', tag: 'section', href: '#growth' },
    { label: 'Tech Stack (Languages & Tools)', tag: 'section', href: '#stack' },
    { label: 'Coding Profiles (Stats)', tag: 'section', href: '#coding' },
    { label: 'Achievements List', tag: 'section', href: '#achievements' },
    { label: 'Resume Preview & Details', tag: 'section', href: '#resume' },
    { label: 'Download Resume PDF', tag: 'action', href: 'Priyanshu_Raj_Resume.pdf' },
    { label: 'Open GitHub Profile', tag: 'link', href: 'https://github.com/priyanshuraj20' },
    { label: 'Open LinkedIn Profile', tag: 'link', href: 'https://linkedin.com/in/priyanshu-raj-8b4140308' },
    { label: 'Open LeetCode Profile', tag: 'link', href: 'https://leetcode.com/u/Priyanshuagr2005/' },
    { label: 'Open Codeforces Profile', tag: 'link', href: 'https://codeforces.com/profile/priyanshu2005' },
    { label: 'Open CodeChef Profile', tag: 'link', href: 'https://www.codechef.com/users/steam_steel_61' },
    { label: 'Email Priyanshu', tag: 'action', href: 'mailto:itzpriyanshudev@gmail.com' },
  ];

  const paletteOverlay = document.getElementById('palette-overlay');
  const paletteInput = document.getElementById('paletteInput');
  const paletteResults = document.getElementById('palette-results');
  const openPaletteBtn = document.getElementById('openPalette');
  
  let activeIndex = 0;
  let filteredList = sections;

  function renderPalette() {
    if (!paletteResults) return;
    paletteResults.innerHTML = '';
    
    if (filteredList.length === 0) {
      paletteResults.innerHTML = '<div class="p-item" style="cursor:default; opacity:0.5;">No results found...</div>';
      return;
    }

    filteredList.forEach((item, index) => {
      const div = document.createElement('div');
      div.className = `p-item ${index === activeIndex ? 'active' : ''}`;
      div.innerHTML = `<span>${item.label}</span><span class="tag">${item.tag}</span>`;
      
      div.addEventListener('click', () => {
        executePaletteItem(item);
      });
      paletteResults.appendChild(div);
    });
  }

  function executePaletteItem(item) {
    closePalette();
    if (item.href.startsWith('#')) {
      const targetEl = document.querySelector(item.href);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (item.tag === 'action' && item.href.endsWith('.pdf')) {
      // Force download of resume
      const link = document.createElement('a');
      link.href = item.href;
      link.download = 'Priyanshu_Raj_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      window.open(item.href, '_blank');
    }
  }

  function openPalette() {
    paletteOverlay?.classList.add('open');
    if (paletteInput) paletteInput.value = '';
    filteredList = sections;
    activeIndex = 0;
    renderPalette();
    setTimeout(() => paletteInput?.focus(), 50);
  }

  function closePalette() {
    paletteOverlay?.classList.remove('open');
  }

  openPaletteBtn?.addEventListener('click', openPalette);
  
  paletteOverlay?.addEventListener('click', (e) => {
    if (e.target === paletteOverlay) closePalette();
  });

  paletteInput?.addEventListener('input', () => {
    const query = paletteInput.value.toLowerCase().trim();
    filteredList = sections.filter(item => 
      item.label.toLowerCase().includes(query) || 
      item.tag.toLowerCase().includes(query)
    );
    activeIndex = 0;
    renderPalette();
  });

  document.addEventListener('keydown', (e) => {
    // CMD+K or CTRL+K
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (paletteOverlay?.classList.contains('open')) {
        closePalette();
      } else {
        openPalette();
      }
    }

    if (e.key === 'Escape') {
      closePalette();
    }

    if (paletteOverlay?.classList.contains('open')) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % filteredList.length;
        renderPalette();
        scrollActiveItemIntoView();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = (activeIndex - 1 + filteredList.length) % filteredList.length;
        renderPalette();
        scrollActiveItemIntoView();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredList[activeIndex]) {
          executePaletteItem(filteredList[activeIndex]);
        }
      }
    }
  });

  function scrollActiveItemIntoView() {
    const activeItem = paletteResults?.querySelector('.p-item.active');
    if (activeItem) {
      activeItem.scrollIntoView({ block: 'nearest' });
    }
  }

  // ==========================================
  // 9. Active Nav Link Scroll Spy
  // ==========================================
  const navLinks = document.querySelectorAll('.navlinks a');
  const spySections = document.querySelectorAll('section, header.hero');

  window.addEventListener('scroll', () => {
    let currentId = '';
    
    spySections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 120) {
        currentId = section.getAttribute('id') || '';
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}` || (currentId === '' && link.getAttribute('href') === '#home')) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================
  // 10. Persistent Theme Controller
  // ==========================================
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme') || 'dark'; // Dark theme default

  // Initialize theme
  if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    if (themeToggle) themeToggle.textContent = '☼';
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (themeToggle) themeToggle.textContent = '◑';
  }

  themeToggle?.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'light') {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'dark');
      themeToggle.textContent = '◑';
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
      themeToggle.textContent = '☼';
    }
  });
});
