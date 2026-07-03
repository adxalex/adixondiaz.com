(function(){
  'use strict';

  function resolve(key, dict){
    return key.split('.').reduce(function(acc, k){ return acc && acc[k]; }, dict);
  }

  function applyStaticText(dict){
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var value = resolve(el.getAttribute('data-i18n'), dict);
      if (typeof value === 'string') el.textContent = value;
    });
  }

  function applyMeta(dict){
    document.title = dict.meta.title;
    document.getElementById('meta-title').textContent = dict.meta.title;
    document.getElementById('meta-description').setAttribute('content', dict.meta.description);
  }

  function renderStack(dict){
    var grid = document.getElementById('stack-grid');
    grid.innerHTML = '';
    dict.stack.groups.forEach(function(group){
      var card = document.createElement('div');
      card.className = 'stack-group reveal';

      var h3 = document.createElement('h3');
      h3.textContent = group.title;
      card.appendChild(h3);

      if (group.note){
        var note = document.createElement('p');
        note.className = 'stack-note';
        note.textContent = group.note;
        card.appendChild(note);
      }

      var tags = document.createElement('div');
      tags.className = 'stack-tags';
      group.items.forEach(function(item){
        var span = document.createElement('span');
        span.textContent = item;
        tags.appendChild(span);
      });
      card.appendChild(tags);

      grid.appendChild(card);
    });
  }

  function renderProjects(dict){
    var grid = document.getElementById('projects-grid');
    grid.innerHTML = '';
    dict.projects.items.forEach(function(p){
      var card = document.createElement('div');
      card.className = 'project-card reveal';

      var h3 = document.createElement('h3');
      h3.textContent = p.title;

      var meta = document.createElement('span');
      meta.className = 'project-meta';
      meta.textContent = p.meta;

      var desc = document.createElement('p');
      desc.textContent = p.description;

      card.appendChild(h3);
      card.appendChild(meta);
      card.appendChild(desc);
      grid.appendChild(card);
    });
  }

  function renderExperience(dict){
    var list = document.getElementById('experience-list');
    list.innerHTML = '';
    dict.experience.items.forEach(function(item){
      var li = document.createElement('li');
      li.className = 'timeline-item reveal';

      var h3 = document.createElement('h3');
      h3.textContent = item.role;

      var company = document.createElement('span');
      company.className = 'timeline-company';
      company.textContent = item.company;

      var period = document.createElement('span');
      period.className = 'timeline-period';
      period.textContent = item.period;

      li.appendChild(h3);
      li.appendChild(company);
      li.appendChild(period);
      list.appendChild(li);
    });
  }

  function renderEducation(dict){
    var bootcampCard = document.getElementById('bootcamp-card');
    var b = dict.education.bootcamp;
    bootcampCard.innerHTML = '';

    var h3 = document.createElement('h3');
    h3.textContent = b.title;

    var meta = document.createElement('span');
    meta.className = 'bootcamp-meta';
    meta.textContent = b.meta;

    var tags = document.createElement('div');
    tags.className = 'bootcamp-tags';
    b.tags.forEach(function(t){
      var span = document.createElement('span');
      span.textContent = t;
      tags.appendChild(span);
    });

    bootcampCard.appendChild(h3);
    bootcampCard.appendChild(meta);
    bootcampCard.appendChild(tags);

    var certsList = document.getElementById('certs-list');
    certsList.innerHTML = '';
    dict.education.certs.forEach(function(c){
      var li = document.createElement('li');
      li.className = 'reveal';

      var name = document.createElement('span');
      name.className = 'cert-name';
      name.textContent = c.name;

      var org = document.createElement('span');
      org.className = 'cert-org';
      org.textContent = c.org;

      li.appendChild(name);
      li.appendChild(org);
      certsList.appendChild(li);
    });

    var langList = document.getElementById('languages-list');
    langList.innerHTML = '';
    dict.education.languages.forEach(function(l){
      var li = document.createElement('li');
      li.innerHTML = '';
      var name = document.createElement('span');
      name.textContent = l.name + ': ';
      var level = document.createElement('span');
      level.className = 'lang-level';
      level.textContent = l.level;
      li.appendChild(name);
      li.appendChild(level);
      langList.appendChild(li);
    });
  }

  var revealObserver = null;

  function initScrollReveal(){
    if (!('IntersectionObserver' in window)){
      document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('is-visible'); });
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(function(el){ revealObserver.observe(el); });
  }

  function initScrollSpy(){
    if (!('IntersectionObserver' in window)) return;
    var navLinks = document.querySelectorAll('.main-nav a');
    var spy = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (!entry.isIntersecting) return;
        var link = document.querySelector('.main-nav a[href="#' + entry.target.id + '"]');
        if (!link) return;
        navLinks.forEach(function(l){ l.classList.remove('active-link'); });
        link.classList.add('active-link');
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    document.querySelectorAll('main section[id]').forEach(function(s){ spy.observe(s); });
  }

  function setActiveLangButton(lang){
    document.querySelectorAll('.lang-btn').forEach(function(btn){
      btn.classList.toggle('active', btn.getAttribute('data-lang-btn') === lang);
    });
  }

  function applyLanguage(lang){
    var dict = translations[lang] || translations.en;
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
    applyMeta(dict);
    applyStaticText(dict);
    renderStack(dict);
    renderProjects(dict);
    renderExperience(dict);
    renderEducation(dict);
    setActiveLangButton(lang);
    sessionStorage.setItem('lang', lang);
    initScrollReveal();
  }

  function detectInitialLanguage(){
    var saved = sessionStorage.getItem('lang');
    if (saved === 'es' || saved === 'en') return saved;
    var browserLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    return browserLang.indexOf('es') === 0 ? 'es' : 'en';
  }

  document.addEventListener('DOMContentLoaded', function(){
    applyLanguage(detectInitialLanguage());
    document.body.classList.remove('i18n-loading');

    document.getElementById('lang-es').addEventListener('click', function(){ applyLanguage('es'); });
    document.getElementById('lang-en').addEventListener('click', function(){ applyLanguage('en'); });

    document.getElementById('year').textContent = new Date().getFullYear();

    var toggle = document.getElementById('nav-toggle');
    var header = document.querySelector('.site-header');
    toggle.addEventListener('click', function(){
      var isOpen = header.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.querySelectorAll('.main-nav a').forEach(function(a){
      a.addEventListener('click', function(){ header.classList.remove('nav-open'); });
    });

    initScrollSpy();
  });
})();
