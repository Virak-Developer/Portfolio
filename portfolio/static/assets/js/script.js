const DATA = {
      personal: {
        name: "Pheng Virak",
        role: "Computer Science Student",
        email: "youremail@example.com",
        phone: "+855 12 345 678",
        location: "Phnom Penh, Cambodia",
        website: "https://example.com",
        github: "https://github.com/example",
        linkedin: "https://www.linkedin.com/in/example/",
        resume: "./PhengVirak_CV.pdf",
        photo: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=600&auto=format&fit=crop",
        summary: "Final-year CS student passionate about full-stack web development, algorithms, and clean UI/UX.",
        personalData: {
          Birthday: "Jan 1, 2000",
          Nationality: "Cambodian",
          Address: "Street 123, Phnom Penh",
          "Marital Status": "Single"
        },
        highlights: [
          "Top 10% in Algorithms & Data Structures",
          "Built 6+ full-stack projects (Django, React)",
          "Mentor for Intro to Programming"
        ],
        interests: ["Full-Stack", "APIs", "Databases", "UI/UX", "Cloud"],
        languages: [
          { name: "Khmer", level: "Native" },
          { name: "English", level: "Professional" }
        ],
        hobbies: ["Reading", "Badminton", "Open-source", "Blogging"]
      },
      education: [
        { school: "ACLEDA University of Business", degree: "B.Sc. in Computer Science", period: "2022 – 2026", details: ["GPA: 3.7/4.0", "Relevant: Data Structures, DB Systems, Web Dev"] }
      ],
      skills: {
        top: [
          { name: "JavaScript", level: 85 },
          { name: "HTML/CSS", level: 90 },
          { name: "Python", level: 80 },
          { name: "Django/DRF", level: 80 },
          { name: "SQL", level: 75 }
        ],
        all: [
          { name: "Java", level: 70 },
          { name: "Git/GitHub", level: 85 },
          { name: "REST APIs", level: 80 },
          { name: "Docker", level: 60 },
          { name: "Linux", level: 70 },
          { name: "TailwindCSS", level: 75 },
          { name: "React", level: 65 },
          { name: "Testing (Pytest/Jest)", level: 55 }
        ]
      },
      projects: [
        { title: "E-Commerce API", image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1200&auto=format&fit=crop", tags: ["Django", "DRF", "JWT"], description: "Secure REST API with products, orders, payments; 90% test coverage.", link: "https://github.com/example/ecommerce-api" },
        { title: "Portfolio Website", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop", tags: ["HTML", "CSS", "JS"], description: "Responsive single-file portfolio with dark/light themes.", link: "https://example.com" },
        { title: "QR Code Checkout", image: "https://images.unsplash.com/photo-1617396900799-f4ec9d8c2e05?q=80&w=1200&auto=format&fit=crop", tags: ["Django", "Payments"], description: "Integrated QR code payments and order tracking for a cafe.", link: "https://github.com/example/qr-checkout" }
      ],
      experience: [
        { role: "Backend Intern", company: "Tech Co.", period: "Jun 2024 – Sep 2024", bullets: ["Built REST endpoints and improved response times by 35%","Wrote SQL queries and optimized indexes","Collaborated in Agile sprints (Jira)"] },
        { role: "Teaching Assistant (Part-time)", company: "University", period: "Oct 2024 – Present", bullets: ["Assisted in grading and weekly lab sessions","Held office hours for Python beginners"] }
      ],
      extra: { certifications: ["Google IT Support", "AWS Cloud Practitioner (Studying)", "Meta Front-End (Coursera)"], awards: ["Dean’s List (2023, 2024)", "Hackathon Winner – Web Track"], volunteer: ["Local Tech Meetup Organizer", "Community Coding Tutor"] }
    };

    // ===== UTIL =====
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => Array.from(document.querySelectorAll(sel));
    const el = (tag, attrs = {}, children = []) => {
      const n = document.createElement(tag);
      Object.entries(attrs).forEach(([k,v])=>{ if(k==='class') n.className=v; else if(k==='html') n.innerHTML=v; else n.setAttribute(k,v); });
      children.forEach(c=> n.appendChild(typeof c==='string'? document.createTextNode(c): c));
      return n;
    };

    // ===== RENDERERS =====
    function renderPersonal(){
      document.title = `${DATA.personal.name} – Portfolio`;
      $('#hero-title').textContent = `Hi, I'm ${DATA.personal.name} — ${DATA.personal.role}`;
      $('#hero-sub').textContent = DATA.personal.summary;
      $('#footer-name').textContent = DATA.personal.name;
      $('#profileName').textContent = DATA.personal.name;
      $('#profileRole').textContent = DATA.personal.role;
      // $('#profilePhoto').src = DATA.personal.photo;
      $('#profileMeta').innerHTML = `<strong>Location:</strong> ${DATA.personal.location}<br><strong>Phone:</strong> ${DATA.personal.phone}`;
      $('#btnEmail').href = `mailto:${DATA.personal.email}`;
      $('#btnResume').href = DATA.personal.resume;
      $('#btnGithub').href = DATA.personal.github;
      $('#btnLinkedIn').href = DATA.personal.linkedin;
      // Navbar brand initials (no regex to avoid escaping problems)
      const parts = DATA.personal.name.trim().split(' ').filter(Boolean);
      const initials = (parts[0]?.[0] || '') + (parts[1]?.[0] || '');
      $('#brandName').textContent = DATA.personal.name;
      $('#brandAvatar').textContent = initials.toUpperCase();

      const plist = $('#personal-list'); plist.innerHTML='';
      Object.entries(DATA.personal.personalData).forEach(([k,v])=>{
        plist.appendChild(el('div',{class:'item'},[el('div',{class:'dot'}), el('div',{html:`<strong>${k}:</strong> ${v}`})]));
      });
      const highlights = $('#highlights'); highlights.innerHTML='';
      DATA.personal.highlights.forEach(h=>{ highlights.appendChild(el('li',{class:'item'},[el('div',{class:'dot'}), el('span',{html:h})])); });
      const interests = $('#interests'); interests.innerHTML='';
      DATA.personal.interests.forEach(t => interests.appendChild(el('span',{class:'tag'},[t])));

      // Schema.org Person JSON-LD
      const schema = { '@context':'https://schema.org', '@type':'Person', name:DATA.personal.name, jobTitle:DATA.personal.role, email:DATA.personal.email, telephone:DATA.personal.phone, url:DATA.personal.website, sameAs:[DATA.personal.github, DATA.personal.linkedin], address:{'@type':'PostalAddress', addressLocality:DATA.personal.location} };
      document.getElementById('schema-person').textContent = JSON.stringify(schema,null,2);
    }

    function renderEducation(){
      const wrap = $('#education-timeline'); wrap.innerHTML='';
      DATA.education.forEach(e=>{
        wrap.appendChild(el('div',{class:'t-item'},[
          el('div',{class:'row'},[el('strong',{html:e.school}), el('span',{class:'pill'},[e.period])]),
          el('div',{class:'muted'},[e.degree]),
          el('ul',{}, e.details.map(d=>el('li',{},[d])))
        ]));
      });
    }

    function renderSkills(){
      const grid = $('#skills-grid'); grid.innerHTML='';
      const all = [...DATA.skills.top, ...DATA.skills.all];
      all.forEach(s=>{
        const bar = el('div',{class:'bar'},[el('span',{style:`width:${s.level}%`})]);
        grid.appendChild(el('div',{class:'skill'},[el('div',{class:'row'},[el('strong',{html:s.name}), el('span',{class:'pill'},[s.level+"%"])]), bar]));
      });
    }

    function renderProjects(){
      const grid = $('#projects-grid'); grid.innerHTML='';
      DATA.projects.forEach(p=>{
        grid.appendChild(el('article',{class:'project card'},[
          el('img',{src:p.image, alt:p.title}),
          el('div',{class:'row'},[el('strong',{html:p.title}), el('span',{class:'pill'},[p.tags.join(' • ')])]),
          el('p',{class:'muted'},[p.description]),
          el('a',{href:p.link, class:'btn', target:'_blank', rel:'noreferrer'},['View'])
        ]));
      });
    }

    function renderExperience(){
      const wrap = $('#experience-timeline'); wrap.innerHTML='';
      DATA.experience.forEach(e=>{
        wrap.appendChild(el('div',{class:'t-item'},[
          el('div',{class:'row'},[el('strong',{html:`${e.role} — ${e.company}`}), el('span',{class:'pill'},[e.period])]),
          el('ul',{}, e.bullets.map(b=>el('li',{},[b])))
        ]));
      });
    }

    function renderExtras(){
      const fill = (sel, arr)=>{ const ul=$(sel); ul.innerHTML=''; arr.forEach(x=>ul.appendChild(el('li',{class:'item'},[el('div',{class:'dot'}), el('span',{html:x})]))); };
      fill('#certs', DATA.extra.certifications);
      fill('#awards', DATA.extra.awards);
      fill('#volunteer', DATA.extra.volunteer);
    }

    function setYear(){ $('#year').textContent = new Date().getFullYear(); }

    // ===== THEME TOGGLE & NAV =====
    const themeToggle = () => {
      const body = document.body;
      const next = body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      body.setAttribute('data-theme', next);
      document.getElementById('themeToggle').setAttribute('aria-pressed', next==='dark'? 'false':'true');
      localStorage.setItem('theme', next);
      setNavHeight(); // theme can change nav height
    };

    // Keep --nav-h in sync with the *actual* navbar height
    function setNavHeight(){
      const nav = document.getElementById('navbar');
      if (!nav) return;
      const h = nav.offsetHeight || 64;
      document.documentElement.style.setProperty('--nav-h', h + 'px');
    }

    function wireNav(){
      const nav = $('#navbar');
      const links = $$('#navLinks a.chip');
      const hamb = $('#hamburger');
      const navLinks = $('#navLinks');
      hamb.addEventListener('click', ()=>{
        navLinks.classList.toggle('open');
        setNavHeight(); // recalc after menu opens/closes
      });
      // Scroll shadow
      window.addEventListener('scroll', ()=>{ nav.classList.toggle('scrolled', window.scrollY>4);});
      // Active section highlight
      const sections = ['about','education','skills','projects','experience','extras','contact'].map(id=>document.getElementById(id));
      const obs = new IntersectionObserver((entries)=>{
        entries.forEach(e=>{
          const id = e.target.id;
          const link = links.find(a=>a.getAttribute('href') === `#${id}`);
          if(link){ e.isIntersecting ? link.classList.add('active') : link.classList.remove('active'); }
        });
      }, {rootMargin:'-40% 0px -50% 0px', threshold:0});
      sections.forEach(s=> s && obs.observe(s));
    }

    // Contact form (demo only)
    function wireForm(){
      const form = document.getElementById('contactForm');
      form.addEventListener('submit', (e)=>{
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        const status = document.getElementById('formStatus');
        if(!data.name || !data.email || !data.message){
          status.textContent = 'Please fill all required fields.';
          status.style.color = 'var(--warn)';
          return;
        }
        status.textContent = 'Thanks! This demo form validates locally. Connect it to an API or email service to make it live.';
        status.style.color = 'var(--ok)';
        form.reset();
      });
    }

    // ===== INIT =====
    (function init(){
      const saved = localStorage.getItem('theme');
      if(saved) document.body.setAttribute('data-theme', saved);
      renderPersonal();
      renderEducation();
      renderSkills();
      renderProjects();
      renderExperience();
      renderExtras();
      wireForm();
      setYear();
      document.getElementById('themeToggle').addEventListener('click', themeToggle);
      wireNav();

      // Sync nav height on load/resize/font load and DOM changes
      setNavHeight();
      window.addEventListener('load', setNavHeight);
      window.addEventListener('resize', setNavHeight);
      window.addEventListener('orientationchange', setNavHeight);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(setNavHeight).catch(()=>{});
      }
      const nav = document.getElementById('navbar');
      if (window.MutationObserver && nav) {
        new MutationObserver(setNavHeight).observe(nav, {childList:true, subtree:true, attributes:true});
      }
    })();


    function applySkillWidths() {
    document.querySelectorAll('.bar .bar-fill').forEach(el => {
      const w = parseInt(el.dataset.width, 10);
      if (!isNaN(w)) el.style.width = w + '%';
    });
  }

  (function init(){
    // ...your existing init code...
    applySkillWidths(); // <-- add this call
  })();