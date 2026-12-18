(function () {
      function trackGA(eventName, params) {
        if (typeof window.gtag === 'function') {
          window.gtag('event', eventName, params || {});
        }
      }

      var btn = document.getElementById('mobile-menu-btn');
      var menu = document.getElementById('mobile-menu');
      if (btn && menu) {
        btn.addEventListener('click', function () {
          var isHidden = menu.hasAttribute('hidden');
          if (isHidden) {
            menu.removeAttribute('hidden');
            btn.setAttribute('aria-expanded', 'true');
          } else {
            menu.setAttribute('hidden', '');
            btn.setAttribute('aria-expanded', 'false');
          }
        });
      }

      document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
        link.addEventListener('click', function () {
          trackGA('contact_whatsapp', {
            event_category: 'conversion',
            event_label: link.getAttribute('data-ga-event') || 'whatsapp_link'
          });
        });
      });

      var form = document.getElementById('trial-form');
      var feedback = document.getElementById('form-feedback');
      if (form && feedback) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var nombre = document.getElementById('form-nombre').value.trim();
          var whatsapp = document.getElementById('form-whatsapp').value.trim();
          var programa = document.getElementById('form-programa').value;
          if (!nombre || !whatsapp) {
            feedback.textContent = 'Por favor completa tu nombre y número de WhatsApp.';
            feedback.removeAttribute('hidden');
            return;
          }
          trackGA('generate_lead', {
            event_category: 'conversion',
            event_label: programa
          });
          feedback.textContent = '¡Gracias, ' + nombre + '! Abriendo WhatsApp para confirmar tu clase en ' + programa + '.';
          feedback.removeAttribute('hidden');
          var waText = encodeURIComponent('Hola IKA Perú, soy ' + nombre + ' (WhatsApp: ' + whatsapp + ') y quiero agendar mi 1° clase gratis en ' + programa + '.');
          window.open('https://wa.me/51999661276?text=' + waText, '_blank', 'noopener,noreferrer');
        });
      }
      var progressBar = document.getElementById('scroll-progress');
      var heroKanji = document.getElementById('hero-kanji-parallax');
      var ticking = false;
      function updateScrollEffects() {
        var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
        var docHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        var ratio = Math.min(Math.max(scrollTop / docHeight, 0), 1);
        if (progressBar) {
          progressBar.style.transform = 'scaleX(' + ratio + ')';
        }
        if (heroKanji) {
          heroKanji.style.transform = 'translateY(' + Math.round(scrollTop * 0.14) + 'px)';
        }
        ticking = false;
      }
      window.addEventListener('scroll', function () {
        if (!ticking) {
          window.requestAnimationFrame(updateScrollEffects);
          ticking = true;
        }
      }, { passive: true });

      if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('#horarios article, #comunidad figure, #resenas article, #faq .faq-item').forEach(function (el, idx) {
          el.setAttribute('data-reveal', idx % 2 === 0 ? 'left' : 'right');
          el.style.transitionDelay = ((idx % 4) * 75) + 'ms';
        });
        document.documentElement.classList.add('js-scroll-ready');
        var revealEls = document.querySelectorAll('[data-reveal], [data-pillar-bar]');
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        revealEls.forEach(function (el) {
          observer.observe(el);
        });

        var countEls = document.querySelectorAll('[data-count-target]');
        var countObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            var target = parseInt(el.getAttribute('data-count-target'), 10);
            var startTime = null;
            var duration = 900;
            function step(ts) {
              if (!startTime) startTime = ts;
              var progress = Math.min((ts - startTime) / duration, 1);
              var eased = 1 - Math.pow(1 - progress, 3);
              el.textContent = Math.round(eased * target).toLocaleString('en-US');
              if (progress < 1) {
                window.requestAnimationFrame(step);
              }
            }
            window.requestAnimationFrame(step);
            countObserver.unobserve(el);
          });
        }, { threshold: 0.3 });
        countEls.forEach(function (el) {
          countObserver.observe(el);
        });
      }

      document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
        trigger.addEventListener('click', function () {
          var item = trigger.closest('.faq-item');
          var panel = item ? item.querySelector('.faq-panel') : null;
          var icon = trigger.querySelector('.material-symbols-outlined');
          var expanded = trigger.getAttribute('aria-expanded') === 'true';
          trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
          if (panel) {
            if (expanded) {
              panel.setAttribute('hidden', '');
            } else {
              panel.removeAttribute('hidden');
            }
          }
          if (icon) {
            icon.classList.toggle('rotate-180', !expanded);
          }
        });
      });
    })();
