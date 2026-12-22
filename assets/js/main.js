/**
 * MAHEEN PORTFOLIO - Gen-Z Interactive & Animated Engine
 * Featuring: Scroll Reveals, Live Number Count-ups, 3D Card Tilt,
 * Interactive Emoji Reaction Bursts, Confetti Popper, and Smooth Nav.
 */

document.addEventListener('DOMContentLoaded', () => {

  if (window.lucide) {
    lucide.createIcons();
  }

  // =========================================================================
  // 0. CUTE STARTUP LOADING BAR + TOP SCROLL PROGRESS BAR
  // =========================================================================
  const loader = document.getElementById('mz-loader');
  const loaderFill = document.getElementById('mz-loader-fill');
  const loaderPct = document.getElementById('mz-loader-pct');
  const scrollProg = document.getElementById('mz-scroll-prog');

  if (loader && loaderFill && loaderPct) {
    const duration = 560;
    const start = performance.now();
    const tickLoader = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // Smooth easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);
      loaderFill.style.width = `${pct}%`;
      loaderPct.textContent = `${pct}%`;
      if (t < 1) {
        requestAnimationFrame(tickLoader);
      } else {
        setTimeout(() => {
          loader.classList.add('is-done');
          setTimeout(() => loader.remove(), 620);
        }, 120);
      }
    };
    requestAnimationFrame(tickLoader);
  }

  if (scrollProg) {
    let spTicking = false;
    const updateScrollProg = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
      scrollProg.style.width = `${pct.toFixed(2)}%`;
      spTicking = false;
    };
    window.addEventListener('scroll', () => {
      if (!spTicking) {
        spTicking = true;
        requestAnimationFrame(updateScrollProg);
      }
    }, { passive: true });
    updateScrollProg();
  }

  // =========================================================================
  // 1. SCROLL REVEAL OBSERVER
  // =========================================================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-scale');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.04,
      rootMargin: '0px 0px -20px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('is-visible'));
  }

  // =========================================================================
  // 2. ANIMATED NUMBER COUNTERS
  // =========================================================================
  const counterElements = document.querySelectorAll('[data-counter-target]');
  
  const animateCount = (el) => {
    const target = parseFloat(el.getAttribute('data-counter-target'));
    const suffix = el.getAttribute('data-counter-suffix') || '';
    const prefix = el.getAttribute('data-counter-prefix') || '';
    const duration = 1800;
    const start = 0;
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (target - start) * easeProgress);

      el.textContent = `${prefix}${current}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = `${prefix}${target}${suffix}`;
      }
    };

    requestAnimationFrame(updateCounter);
  };

  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counterElements.forEach(el => counterObserver.observe(el));
  } else {
    counterElements.forEach(el => animateCount(el));
  }

  // =========================================================================
  // 3. INTERACTIVE EMOJI REACTION POPPER
  // =========================================================================
  const reactionsContainer = document.getElementById('floatingReactionsContainer');
  const reactionButtons = document.querySelectorAll('.reaction-btn');

  reactionButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const emoji = btn.getAttribute('data-emoji') || btn.textContent.trim();
      spawnFloatingReaction(emoji, e.clientX, e.clientY);
    });
  });

  function spawnFloatingReaction(emoji, originX, originY) {
    if (!reactionsContainer) return;

    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        const item = document.createElement('div');
        item.className = 'floating-reaction-item';
        item.textContent = emoji;

        // Spread around origin
        const spreadX = (Math.random() - 0.5) * 60;
        const x = (originX || window.innerWidth - 60) + spreadX;
        const y = (originY || window.innerHeight - 60) + (Math.random() * 20);

        item.style.left = `${Math.max(20, Math.min(window.innerWidth - 50, x))}px`;
        item.style.top = `${y}px`;

        reactionsContainer.appendChild(item);

        setTimeout(() => {
          item.remove();
        }, 1700);
      }, i * 90);
    }
  }

  // =========================================================================
  // 4. CONFETTI BURST ON CTA BUTTON CLICKS
  // =========================================================================
  const confettiContainer = document.getElementById('confettiContainer');
  const ctaButtons = document.querySelectorAll('.btn-theme-matcha, .btn-theme-sakura, .btn-theme-dark');

  ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      // Don't prevent link navigation, just celebrate
      const rect = button.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      createConfettiBurst(x, y);
    });
  });

  function createConfettiBurst(x, y) {
    if (!confettiContainer) return;
    const colors = ['#9BB07D', '#E87192', '#FCD5DF', '#374624', '#FAF5ED', '#D54D74'];
    const count = 24;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.left = `${x}px`;
      piece.style.top = `${y}px`;

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5);
      const velocity = 60 + Math.random() * 110;
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity - 30; // slightly upward
      const rot = Math.random() * 720 - 360;

      piece.style.setProperty('--tx', `${tx}px`);
      piece.style.setProperty('--ty', `${ty}px`);
      piece.style.setProperty('--rot', `${rot}deg`);

      // random shapes
      if (Math.random() > 0.5) {
        piece.style.borderRadius = '50%';
      } else {
        piece.style.borderRadius = '2px';
      }

      confettiContainer.appendChild(piece);

      setTimeout(() => {
        piece.remove();
      }, 1250);
    }
  }

  // =========================================================================
  // 5. CARD HOVER (Pure GPU CSS transitions — zero mousemove repaint overhead)
  // =========================================================================

  // =========================================================================
  // 6. MOBILE NAVIGATION DRAWER
  // =========================================================================
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuClose = document.getElementById('mobileMenuClose');

  if (mobileMenuBtn && mobileMenu) {
    const openMenu = () => {
      mobileMenu.classList.remove('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('overflow-hidden');
    };

    const closeMenu = () => {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('overflow-hidden');
    };

    mobileMenuBtn.addEventListener('click', openMenu);

    if (mobileMenuClose) {
      mobileMenuClose.addEventListener('click', closeMenu);
    }

    mobileMenu.addEventListener('click', (e) => {
      if (e.target === mobileMenu) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        closeMenu();
      }
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  // =========================================================================
  // 7. TOAST NOTIFICATION HELPER
  // =========================================================================
  let toastTimer = null;
  const showToast = (message, title = 'Certified In The Loop!') => {
    let toast = document.getElementById('customToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'customToast';
      toast.className = 'fixed bottom-6 right-6 left-6 sm:left-auto z-50 bg-[#FFFDF9] border-2 border-[#28341A] rounded-2xl shadow-[6px_6px_0px_#28341A] p-4 flex items-center gap-3 transition-all duration-300 sm:max-w-sm';
      const iconWrap = document.createElement('div');
      iconWrap.className = 'w-10 h-10 rounded-full bg-[#FCD5DF] border border-[#28341A] flex items-center justify-center text-xl shrink-0';
      iconWrap.textContent = '💌';
      const textWrap = document.createElement('div');
      const heading = document.createElement('h4');
      heading.className = 'font-bubble font-bold text-[#28341A] text-sm';
      heading.setAttribute('data-toast-title', '');
      const body = document.createElement('p');
      body.className = 'text-xs text-[#55683D] font-medium leading-relaxed';
      body.setAttribute('data-toast-message', '');
      textWrap.appendChild(heading);
      textWrap.appendChild(body);
      toast.appendChild(iconWrap);
      toast.appendChild(textWrap);
      document.body.appendChild(toast);
    }
    toast.querySelector('[data-toast-title]').textContent = title;
    toast.querySelector('[data-toast-message]').textContent = message;
    toast.style.display = 'flex';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.style.display = 'none';
    }, 4500);
  };

  // =========================================================================
  // 8. NEWSLETTER SUBMISSION
  // =========================================================================
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input[type="email"]');
      if (input && input.value.trim()) {
        const email = input.value.trim();
        showToast(`You're on the list! Weekly notes heading to ${email} every Wednesday.`, 'Welcome To The Inner Circle!');
        createConfettiBurst(window.innerWidth / 2, window.innerHeight / 2);
        input.value = '';
      }
    });
  }

  // =========================================================================
  // 9. ACTIVE NAV SCROLL SPY
  // =========================================================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('header nav a.nav-link[href^="#"]');

  const updateActiveNav = () => {
    let currentId = '';
    const scrollPos = window.scrollY + 140;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('is-active', href === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // =========================================================================
  // 10. EDITORIAL PORTRAIT SIGNATURE INTERACTION
  // =========================================================================
  const portraitPlate = document.querySelector('.editorial-portrait-plate');
  const portraitGroup = document.querySelector('[role="region"][aria-label*="Editorial portrait"]');

  if (portraitPlate) {
    let isTouch = false;

    window.addEventListener('touchstart', () => { isTouch = true; }, { once: true, passive: true });

    const activateTrace = () => {
      portraitPlate.classList.add('trace-active');
    };

    const deactivateTrace = () => {
      portraitPlate.classList.remove('trace-active');
    };

    // Desktop hover & proximity
    portraitPlate.addEventListener('mouseenter', activateTrace);
    portraitPlate.addEventListener('mouseleave', deactivateTrace);

    // Keyboard navigation focus
    if (portraitGroup) {
      portraitGroup.addEventListener('focus', activateTrace);
      portraitGroup.addEventListener('blur', deactivateTrace);
    }

    // Touch tap toggle for mobile
    portraitPlate.addEventListener('click', () => {
      if (isTouch || window.innerWidth < 1024) {
        portraitPlate.classList.toggle('trace-active');
      }
    });

    // Gentle auto-reveal hint on scroll for mobile touch users
    if ('IntersectionObserver' in window && window.innerWidth < 1024) {
      const portraitObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            activateTrace();
            setTimeout(deactivateTrace, 2600);
            portraitObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      portraitObserver.observe(portraitPlate);
    }
  }

  // =========================================================================
  // 11. FIZZO-STYLE UNIFIED PULL-DOWN RECEIPT MENU
  // =========================================================================
  const fzMenuWrap = document.getElementById('fz-menu-wrap');
  const fzPull = document.getElementById('fz-pull');
  const fzPullTxt = document.getElementById('fz-pull-txt');
  const fzMenu = document.getElementById('fz-menu');
  const fzBackdrop = document.getElementById('fz-menu-backdrop');
  const fzLogoLink = document.getElementById('fz-logo-link');

  if (fzMenuWrap && fzPull && fzMenu) {
    const setMenuOpen = (open) => {
      fzMenuWrap.classList.toggle('on', open);
      if (fzBackdrop) fzBackdrop.classList.toggle('on', open);
      fzPull.setAttribute('aria-expanded', String(open));
      fzPull.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      fzMenu.setAttribute('aria-hidden', String(!open));
      if (fzPullTxt) fzPullTxt.textContent = open ? 'PUT BACK' : 'PULL ME';
    };

    fzPull.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(!fzMenuWrap.classList.contains('on'));
    });

    if (fzBackdrop) {
      fzBackdrop.addEventListener('click', () => setMenuOpen(false));
    }

    fzMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href') || '';
        setMenuOpen(false);
        if (href.startsWith('#')) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            requestAnimationFrame(() => {
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
          }
        }
      });
    });

    if (fzLogoLink) {
      fzLogoLink.addEventListener('click', (e) => {
        e.preventDefault();
        setMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && fzMenuWrap.classList.contains('on')) {
        setMenuOpen(false);
      }
    });
  }

  // =========================================================================
  // 12. DYNAMIC HEADER TAGLINE CONTRAST OVER DARK FOOTER
  // =========================================================================
  const fzTag = document.getElementById('fz-tag');
  const fzFooter = document.getElementById('fz-footer');
  const fzFooterCurve = document.getElementById('fz-footer-curve');

  if (fzTag && fzFooter) {
    const updateTagContrast = () => {
      const tagRect = fzTag.getBoundingClientRect();
      const footRect = fzFooter.getBoundingClientRect();
      const curveHeight = fzFooterCurve ? fzFooterCurve.offsetHeight * 0.55 : 0;
      const darkTop = footRect.top + curveHeight;
      const tagMid = tagRect.top + tagRect.height / 2;
      fzTag.style.setProperty('--tc', tagMid >= darkTop ? '#FCD5DF' : '#28341A');
    };

    window.addEventListener('scroll', updateTagContrast, { passive: true });
    window.addEventListener('resize', updateTagContrast);
    updateTagContrast();
  }

  // =========================================================================
  // 13. FOOTER DISPLAY HEADLINE REVEAL
  // =========================================================================
  if (fzFooter) {
    if ('IntersectionObserver' in window) {
      const footObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            fzFooter.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      footObserver.observe(fzFooter);
    } else {
      fzFooter.classList.add('is-revealed');
    }
  }

  // =========================================================================
  // 14. INTERACTIVE DRAG & BOUNCE PHYSICS ARENA (#fz-phys-arena)
  // =========================================================================
  const arena = document.getElementById('fz-phys-arena');
  if (arena) {
    const nodes = Array.from(arena.querySelectorAll('.fz-phys-obj'));
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bodies = [];
    let arenaW = 0;
    let arenaH = 0;
    let started = false;
    let rafId = null;

    const getSizes = (w) => {
      const isMobile = w < 700;
      const sm = isMobile ? Math.max(66, Math.min(84, w * 0.19)) : Math.max(96, Math.min(134, w * 0.105));
      const lg = isMobile ? Math.max(96, Math.min(126, w * 0.28)) : Math.max(146, Math.min(204, w * 0.155));
      return { sm, lg };
    };

    const layoutBodies = (initialDrop) => {
      arenaW = arena.clientWidth || window.innerWidth;
      arenaH = arena.clientHeight || 360;
      const { sm, lg } = getSizes(arenaW);
      const count = nodes.length;

      nodes.forEach((el, i) => {
        const d = el.dataset.size === 'lg' ? lg : sm;
        const r = d / 2;
        el.style.width = `${d}px`;
        el.style.height = `${d}px`;

        if (!bodies[i]) {
          const xFrac = (i + 0.5) / count;
          const baseX = Math.max(r + 8, Math.min(arenaW - r - 8, xFrac * arenaW));
          const startY = initialDrop ? -r - (i % 3) * 85 - 20 : arenaH - r - 4;
          bodies[i] = {
            el,
            x: baseX,
            y: startY,
            vx: (Math.random() - 0.5) * 2.2,
            vy: initialDrop ? (Math.random() * 1.5) : 0,
            r,
            rot: (Math.random() - 0.5) * 18,
            vrot: (Math.random() - 0.5) * 0.8,
            dragging: false,
            moved: 0,
            lastX: 0,
            lastY: 0,
            pointerId: null
          };
        } else {
          bodies[i].r = r;
          bodies[i].x = Math.max(r, Math.min(arenaW - r, bodies[i].x));
          bodies[i].y = Math.max(r, Math.min(arenaH - r, bodies[i].y));
        }
      });

      renderBodies();
    };

    const renderBodies = () => {
      for (const b of bodies) {
        b.el.style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px, ${(b.y - b.r).toFixed(1)}px, 0) rotate(${b.rot.toFixed(1)}deg)`;
      }
    };

    let settleFrames = 0;
    let sleeping = true;

    const wakePhysics = () => {
      if (!started || prefersReduced) return;
      settleFrames = 0;
      if (sleeping) {
        sleeping = false;
        rafId = requestAnimationFrame(stepPhysics);
      }
    };

    const stepPhysics = () => {
      const gravity = 0.52;
      const bounce = 0.42;
      const friction = 0.992;
      let maxSpeed = 0;
      let anyDragging = false;

      for (const b of bodies) {
        if (b.dragging) {
          anyDragging = true;
          continue;
        }
        b.vy += gravity;
        b.vx *= friction;
        b.vy *= friction;
        b.x += b.vx;
        b.y += b.vy;
        b.rot += b.vrot;
        b.vrot *= 0.985;

        // Walls & floor
        if (b.x - b.r < 0) {
          b.x = b.r;
          b.vx = Math.abs(b.vx) * bounce;
          b.vrot += b.vy * 0.04;
        } else if (b.x + b.r > arenaW) {
          b.x = arenaW - b.r;
          b.vx = -Math.abs(b.vx) * bounce;
          b.vrot -= b.vy * 0.04;
        }

        if (b.y + b.r > arenaH) {
          b.y = arenaH - b.r;
          if (Math.abs(b.vy) > 1.2) {
            b.vy = -Math.abs(b.vy) * bounce;
          } else {
            b.vy = 0;
          }
          b.vx *= 0.92;
          b.vrot = b.vx * 0.65;
        } else if (b.y - b.r < -220) {
          b.y = -220 + b.r;
          b.vy = Math.abs(b.vy) * 0.5;
        }

        const sp = Math.hypot(b.vx, b.vy);
        if (sp > maxSpeed) maxSpeed = sp;
      }

      // Circle-circle collisions (2 passes for stable stacking)
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const distSq = dx * dx + dy * dy;
            const minDist = a.r + b.r;

            if (distSq < minDist * minDist) {
              const dist = Math.sqrt(distSq) || 0.001;
              const nx = dx / dist;
              const ny = dy / dist;
              const overlap = minDist - dist;

              const aFixed = a.dragging ? 0 : 0.5;
              const bFixed = b.dragging ? 0 : 0.5;
              const total = aFixed + bFixed || 1;

              a.x -= nx * overlap * (aFixed / total);
              a.y -= ny * overlap * (aFixed / total);
              b.x += nx * overlap * (bFixed / total);
              b.y += ny * overlap * (bFixed / total);

              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const velAlongNormal = rvx * nx + rvy * ny;

              if (velAlongNormal < 0) {
                const impulse = -(1 + bounce) * velAlongNormal * 0.5;
                if (!a.dragging) {
                  a.vx -= impulse * nx;
                  a.vy -= impulse * ny;
                }
                if (!b.dragging) {
                  b.vx += impulse * nx;
                  b.vy += impulse * ny;
                }
              }
            }
          }
        }
      }

      renderBodies();

      // Auto-sleep when settled to save CPU & keep scrolling silky
      if (!anyDragging && maxSpeed < 0.14) {
        settleFrames++;
      } else {
        settleFrames = 0;
      }

      if (settleFrames > 28) {
        sleeping = true;
        rafId = null;
        return;
      }

      rafId = requestAnimationFrame(stepPhysics);
    };

    // Bind pointer dragging (keeps click working for social <a> links!)
    layoutBodies(!prefersReduced);

    bodies.forEach(b => {
      b.el.addEventListener('pointerdown', (e) => {
        b.dragging = true;
        b.moved = 0;
        b.pointerId = e.pointerId;
        b.lastX = e.clientX;
        b.lastY = e.clientY;
        b.vx = 0;
        b.vy = 0;
        b.vrot = 0;
        b.el.setPointerCapture?.(e.pointerId);
        wakePhysics();
      });

      b.el.addEventListener('pointermove', (e) => {
        if (!b.dragging || e.pointerId !== b.pointerId) return;
        const dx = e.clientX - b.lastX;
        const dy = e.clientY - b.lastY;
        b.lastX = e.clientX;
        b.lastY = e.clientY;
        b.moved += Math.hypot(dx, dy);
        b.x = Math.max(b.r, Math.min(arenaW - b.r, b.x + dx));
        b.y = Math.max(b.r, Math.min(arenaH - b.r, b.y + dy));
        b.vx = Math.max(-22, Math.min(22, dx * 0.9));
        b.vy = Math.max(-22, Math.min(22, dy * 0.9));
        b.vrot = b.vx * 0.5;
        if (prefersReduced) renderBodies();
        else wakePhysics();
      });

      const release = (e) => {
        if (!b.dragging || (e && e.pointerId !== b.pointerId)) return;
        b.dragging = false;
        b.pointerId = null;
        wakePhysics();
      };

      b.el.addEventListener('pointerup', release);
      b.el.addEventListener('pointercancel', release);

      // Cancel link navigation only if the user dragged the badge
      if (b.el.tagName === 'A') {
        b.el.addEventListener('click', (e) => {
          if (b.moved > 8) {
            e.preventDefault();
          }
        });
      }
    });

    const startPhysics = () => {
      if (started || prefersReduced) return;
      started = true;
      sleeping = false;
      layoutBodies(true);
      rafId = requestAnimationFrame(stepPhysics);
    };

    if ('IntersectionObserver' in window && !prefersReduced) {
      const physObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            startPhysics();
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      physObserver.observe(arena);
    } else if (!prefersReduced) {
      startPhysics();
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        layoutBodies(false);
        wakePhysics();
      }, 120);
    });
  }

});
