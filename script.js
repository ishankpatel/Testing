// =============================================================
// JUKU OPS — SpaceX-flavored liquid-glass animation set
//   1. Reveal-on-scroll (fade + lift)
//   2. Pointer-tracked lens highlight + subtle 3D tilt
//   3. Animated stat counters
//   4. Sticky nav shrink
//   5. Smooth anchor scroll
//   6. Vertical scroll-progress bar
//   7. Parallax backdrop drift
//   8. Magnetic CTA buttons
//   9. Reveal-line under section heads on scroll
// =============================================================
(function () {
  const canHover = matchMedia('(hover: hover)').matches;
  const reduced  = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // -----------------------------------------------------------
  // 0. Boot loader — cinematic intro
  //    - Plays a ~2.7s choreographed intro
  //    - FLIPs the mark to the nav brand position on exit
  //    - Click anywhere or press Esc to skip
  // -----------------------------------------------------------
  (function boot() {
    const boot       = document.getElementById('boot');
    const powerOn    = document.getElementById('power-on');
    if (!boot) return;
    if (reduced) {
      boot.remove();
      if (powerOn) powerOn.remove();
      document.body.classList.remove('is-booting');
      return;
    }

    const bootMarkWrap = document.getElementById('boot-mark-wrap');
    const bootWord     = boot.querySelector('.boot__word');
    const navMark      = document.querySelector('.nav .brand__mark');
    const navWord      = document.querySelector('.nav .brand__word');

    let bootDone = false;
    const leave = () => {
      if (bootDone) return;
      bootDone = true;

      // FLIP: boot mark -> nav mark
      if (bootMarkWrap && navMark) {
        const src = bootMarkWrap.getBoundingClientRect();
        const dst = navMark.getBoundingClientRect();
        const dx  = (dst.left + dst.width  / 2) - (src.left + src.width  / 2);
        const dy  = (dst.top  + dst.height / 2) - (src.top  + src.height / 2);
        const ds  = dst.width / src.width;
        bootMarkWrap.style.setProperty('--flip-x', `${dx}px`);
        bootMarkWrap.style.setProperty('--flip-y', `${dy}px`);
        bootMarkWrap.style.setProperty('--flip-s', `${ds.toFixed(3)}`);
      }

      // FLIP: boot wordmark -> nav wordmark (left-aligned, width-scaled)
      if (bootWord && navWord) {
        const src = bootWord.getBoundingClientRect();
        const dst = navWord.getBoundingClientRect();
        const dx  = dst.left - src.left;
        const dy  = (dst.top + dst.height / 2) - (src.top + src.height / 2);
        const ds  = dst.width / src.width;
        bootWord.style.setProperty('--wflip-x', `${dx}px`);
        bootWord.style.setProperty('--wflip-y', `${dy}px`);
        bootWord.style.setProperty('--wflip-s', `${ds.toFixed(3)}`);
      }

      boot.classList.add('is-leaving');

      // Power-on: triggered just as the FLIPping mark/word "touch" the nav
      // Mark FLIP delay 100ms + duration 1300ms; "land" feels right around 1100ms
      setTimeout(() => {
        document.body.classList.add('is-powering-on');
      }, 1150);

      // After power-on slide finishes, drop the overlay & unlock scroll
      setTimeout(() => {
        document.body.classList.remove('is-booting');
        document.body.classList.remove('is-powering-on');
        document.body.classList.add('is-power-on');
        if (powerOn && powerOn.isConnected) powerOn.remove();
      }, 1150 + 1750);

      // Remove boot overlay after its leave animation
      const onEnd = (e) => {
        if (e.target !== boot) return;
        if (e.animationName !== 'bootLeave') return;
        boot.removeEventListener('animationend', onEnd);
        boot.remove();
        document.dispatchEvent(new CustomEvent('boot:done'));
      };
      boot.addEventListener('animationend', onEnd);
      setTimeout(() => {
        if (boot.isConnected) boot.remove();
      }, 3200);
    };

    // Skip controls
    boot.addEventListener('click', leave);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') leave();
    }, { once: true });

    // Auto-trigger after the shutter sweep finishes its run
    // Build phase ~3.8s + shutter sweep 1.5s starting at 4.5s -> finishes ~6s
    // We trigger leave at ~5.5s so FLIP overlaps tail of shutter for cleaner handoff
    setTimeout(leave, 5500);
  })();

  // -----------------------------------------------------------
  // 1. Reveal on scroll
  // -----------------------------------------------------------
  // hero__title self-animates per-word via CSS; skip it here.
  const revealTargets = document.querySelectorAll(
    '.stat, .feature, .example, .tl__card, .quote, .price, .cta, ' +
    '.compare, .lane, .whofor, .how-we-do-it, ' +
    '.section__head, .hero__sub, .hero__cta, .hero .kicker'
  );
  revealTargets.forEach(el => el.setAttribute('data-reveal', ''));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => io.observe(el));

  // -----------------------------------------------------------
  // 2. Pointer-tracked lens highlight + 3D tilt (cards only)
  // -----------------------------------------------------------
  if (canHover && !reduced) {
    document.querySelectorAll('.glass--card').forEach(card => {
      let raf = null;

      const onMove = (e) => {
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;

          card.style.setProperty('--mx', (x * 100) + '%');
          card.style.setProperty('--my', (y * 100) + '%');

          // Subtle tilt — 2 degrees max
          card.style.setProperty('--tilt-x', ((y - 0.5) * -2) + 'deg');
          card.style.setProperty('--tilt-y', ((x - 0.5) *  2) + 'deg');

          card.classList.add('is-hovering');
        });
      };

      const onLeave = () => {
        card.classList.remove('is-hovering');
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      };

      card.addEventListener('pointermove',  onMove);
      card.addEventListener('pointerleave', onLeave);
    });
  }

  // -----------------------------------------------------------
  // 3. Animated stat counters
  // -----------------------------------------------------------
  const formatNumber = (n, isFloat) => {
    if (isFloat) return n.toFixed(1);
    return Math.round(n).toLocaleString();
  };

  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      counterIO.unobserve(el);

      const target = parseFloat(el.dataset.count);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const isFloat = !Number.isInteger(target);

      const duration = 1500;
      const start = performance.now();

      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const v = target * eased;
        el.textContent = `${prefix}${formatNumber(v, isFloat)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = `${prefix}${formatNumber(target, isFloat)}${suffix}`;
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

  // -----------------------------------------------------------
  // 4. Sticky nav shrink
  // -----------------------------------------------------------
  const navInner = document.querySelector('.nav__inner');
  if (navInner) {
    const onScroll = () => navInner.classList.toggle('is-scrolled', window.scrollY > 12);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // -----------------------------------------------------------
  // 5. Smooth anchor scroll
  // -----------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const el = document.querySelector(id);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // -----------------------------------------------------------
  // 6. Vertical scroll-progress bar
  // -----------------------------------------------------------
  const progress = document.querySelector('.scroll-progress');
  if (progress) {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const pct = max > 0 ? Math.min(100, (scrollY / max) * 100) : 0;
      progress.style.width = pct + '%';
    };
    addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // -----------------------------------------------------------
  // 7. Parallax backdrop drift — tiny translation tied to scroll
  //    so the starfield + glows feel anchored in space, not pinned.
  // -----------------------------------------------------------
  if (!reduced) {
    const stars   = document.querySelector('.starfield');
    const blobs   = document.querySelectorAll('.blob');
    const horizon = document.querySelector('.horizon');
    let raf = null;

    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = scrollY;
        if (stars)   stars.style.transform   = `translate3d(0, ${y * -0.04}px, 0)`;
        if (horizon) horizon.style.transform = `translate3d(0, ${y * -0.10}px, 0)`;
        blobs.forEach((b, i) => {
          const factor = i === 0 ? -0.06 : -0.10;
          b.style.transform = `translate3d(0, ${y * factor}px, 0)`;
        });
      });
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // -----------------------------------------------------------
  // 8. Magnetic CTA buttons — subtle pull toward the cursor
  // -----------------------------------------------------------
  if (canHover && !reduced) {
    document.querySelectorAll('.btn--primary').forEach(btn => {
      const onMove = (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top  - r.height / 2;
        btn.style.transform = `translate3d(${x * 0.12}px, ${y * 0.18}px, 0)`;
      };
      const onLeave = () => { btn.style.transform = ''; };
      btn.addEventListener('pointermove',  onMove);
      btn.addEventListener('pointerleave', onLeave);
    });
  }
})();
