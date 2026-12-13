import gsap from 'gsap';

export type ToastVariant = 'default' | 'success' | 'error';

export const SPRING_EASE = 'back.out(1.7)';
export const CRISP_EASE = 'power3.out';
export const MORPH_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

let activeObserver: IntersectionObserver | null = null;
let toolMutationObserver: MutationObserver | null = null;
let statusCheckTimer: number | null = null;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getBrandColors(): string[] {
  const styles = getComputedStyle(document.documentElement);
  const accent = styles.getPropertyValue('--sk-accent').trim() || '#a9692e';
  const dark = styles.getPropertyValue('--sk-accent-dark').trim() || '#8a531d';
  const live = styles.getPropertyValue('--sk-live').trim() || '#3e9b5b';
  const hl = styles.getPropertyValue('--color-highlight').trim() || '#f6dc84';
  return [accent, dark, hl, live];
}

/* ==========================================================================
   1. 3D Tilt with Dynamic Radial Glare
   ========================================================================== */
export function initTiltCards(scope: ParentNode = document): void {
  if (prefersReducedMotion()) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const cards = scope.querySelectorAll<HTMLElement>('[data-motion="tilt"]');
  cards.forEach((card) => {
    if (card.dataset.tiltBound === '1') return;
    card.dataset.tiltBound = '1';

    const maxDeg = Number(card.dataset.tiltMax || '5.5');
    const rxTo = gsap.quickTo(card, 'rotationX', { duration: 0.28, ease: CRISP_EASE });
    const ryTo = gsap.quickTo(card, 'rotationY', { duration: 0.28, ease: CRISP_EASE });

    gsap.set(card, { transformPerspective: 1000, transformOrigin: 'center center' });

    card.addEventListener('pointerenter', () => {
      if (prefersReducedMotion()) return;
      card.style.setProperty('--tilt-glare-opacity', '1');
    });

    card.addEventListener('pointermove', (e) => {
      if (prefersReducedMotion() || e.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const rotY = (px - 0.5) * 2 * maxDeg;
      const rotX = -(py - 0.5) * 2 * maxDeg;

      card.style.setProperty('--tilt-gx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--tilt-gy', `${(py * 100).toFixed(1)}%`);
      rxTo(rotX);
      ryTo(rotY);
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-glare-opacity', '0');
      rxTo(0);
      ryTo(0);
    });
  });
}

/* ==========================================================================
   2. Number Pop-In
   ========================================================================== */
export function popNumber(el: HTMLElement, opts?: { countFromZero?: boolean }): void {
  if (!el) return;
  if (prefersReducedMotion()) return;

  const rawText = (el.dataset.targetNum || el.textContent || '').trim();
  if (opts?.countFromZero) {
    const match = rawText.match(/^([^\d\-+]*)([-+]?\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (match) {
      const [, prefix, numStr, suffix] = match;
      const clean = Number(numStr.replace(/,/g, ''));
      const decimals = (numStr.split('.')[1] || '').length;
      const hasComma = numStr.includes(',');
      if (Number.isFinite(clean)) {
        const counter = { val: 0 };
        gsap.fromTo(
          el,
          { scale: 0.84, y: 8, opacity: 0, filter: 'blur(4px)' },
          { scale: 1, y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.45, ease: SPRING_EASE, clearProps: 'filter,transform' }
        );
        gsap.to(counter, {
          val: clean,
          duration: 0.65,
          ease: CRISP_EASE,
          onUpdate: () => {
            const formatted = decimals > 0
              ? counter.val.toFixed(decimals)
              : Math.round(counter.val).toString();
            const withComma = hasComma
              ? Number(formatted).toLocaleString(undefined, {
                  minimumFractionDigits: decimals,
                  maximumFractionDigits: decimals
                })
              : formatted;
            el.textContent = `${prefix}${withComma}${suffix}`;
          },
          onComplete: () => {
            el.textContent = rawText;
          }
        });
        return;
      }
    }
  }

  gsap.fromTo(
    el,
    { scale: 0.82, y: 7, opacity: 0.25, filter: 'blur(3px)' },
    {
      scale: 1,
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      duration: 0.36,
      ease: SPRING_EASE,
      overwrite: 'auto',
      clearProps: 'filter,transform'
    }
  );
}

export function initNumberPopIns(scope: ParentNode = document): void {
  if (prefersReducedMotion()) return;

  const nums = Array.from(scope.querySelectorAll<HTMLElement>('[data-motion="number"]'));
  if (nums.length === 0) return;

  activeObserver?.disconnect();
  activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target as HTMLElement;
        if (target.dataset.numAnimated === '1') return;
        target.dataset.numAnimated = '1';
        popNumber(target, { countFromZero: target.dataset.countUp === '1' });
        activeObserver?.unobserve(target);
      });
    },
    { threshold: 0.2 }
  );

  nums.forEach((el) => {
    el.dataset.numObserved = '1';
    activeObserver?.observe(el);
  });
}

/* ==========================================================================
   3. Text State Swaps (Smooth width + vertical blur slide)
   ========================================================================== */
export function swapButtonText(
  btn: HTMLElement | null,
  nextLabel: string,
  revertAfterMs?: number
): void {
  if (!btn) return;
  const current = btn.textContent?.trim() || '';
  if (current === nextLabel) return;

  if (!btn.dataset.origText) {
    btn.dataset.origText = current;
  }

  const timerKey = '__skSwapTimer';
  const anyBtn = btn as unknown as Record<string, number | undefined>;
  if (anyBtn[timerKey]) {
    window.clearTimeout(anyBtn[timerKey]);
    anyBtn[timerKey] = undefined;
  }

  if (prefersReducedMotion()) {
    btn.textContent = nextLabel;
    if (revertAfterMs && btn.dataset.origText) {
      anyBtn[timerKey] = window.setTimeout(() => {
        btn.textContent = btn.dataset.origText || '';
      }, revertAfterMs);
    }
    return;
  }

  const labelEl = btn.querySelector<HTMLElement>('[data-swap-label]') || btn;
  btn.classList.add('sk-swap-btn');

  // Measure target width smoothly without snap
  const prevWidth = btn.getBoundingClientRect().width;
  btn.style.width = `${prevWidth}px`;

  gsap.to(labelEl, {
    y: -7,
    opacity: 0,
    filter: 'blur(3px)',
    duration: 0.09,
    ease: 'power2.in',
    onComplete: () => {
      labelEl.textContent = nextLabel;
      btn.style.width = 'auto';
      const nextWidth = btn.getBoundingClientRect().width;
      btn.style.width = `${prevWidth}px`;
      requestAnimationFrame(() => {
        btn.style.width = `${nextWidth}px`;
      });
      window.setTimeout(() => {
        btn.style.width = '';
      }, 220);

      gsap.fromTo(
        labelEl,
        { y: 8, opacity: 0, filter: 'blur(3px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.2,
          ease: CRISP_EASE,
          clearProps: 'filter,transform'
        }
      );
    }
  });

  if (revertAfterMs && btn.dataset.origText) {
    anyBtn[timerKey] = window.setTimeout(() => {
      swapButtonText(btn, btn.dataset.origText || current);
    }, revertAfterMs);
  }
}

/* ==========================================================================
   4. Confetti Burst (Lightweight canvas burst in brand accent colors)
   ========================================================================== */
export function confettiBurst(anchor?: HTMLElement | null, count = 34): void {
  if (prefersReducedMotion()) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'sk-confetti-canvas';
  canvas.width = window.innerWidth * window.devicePixelRatio;
  canvas.height = window.innerHeight * window.devicePixelRatio;
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }

  const dpr = window.devicePixelRatio || 1;
  ctx.scale(dpr, dpr);

  let originX = window.innerWidth / 2;
  let originY = window.innerHeight * 0.45;
  if (anchor) {
    const rect = anchor.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      originX = rect.left + rect.width / 2;
      originY = rect.top + rect.height / 2;
    }
  }

  const palette = getBrandColors();
  const particles = Array.from({ length: count }, (_, i) => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.15;
    const speed = 4.2 + Math.random() * 6.5;
    return {
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      size: 4 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      color: palette[i % palette.length],
      alpha: 1,
      rect: i % 3 !== 0
    };
  });

  const start = performance.now();
  const maxMs = 1250;

  const frame = (now: number) => {
    const elapsed = now - start;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    let alive = 0;
    for (const p of particles) {
      p.vy += 0.26;
      p.vx *= 0.985;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      if (elapsed > maxMs * 0.55) {
        p.alpha = Math.max(0, 1 - (elapsed - maxMs * 0.55) / (maxMs * 0.45));
      }
      if (p.alpha <= 0.02 || p.y > window.innerHeight + 30) continue;

      alive++;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.rect) {
        ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.65);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (alive > 0 && elapsed < maxMs + 100) {
      requestAnimationFrame(frame);
    } else {
      canvas.remove();
    }
  };

  requestAnimationFrame(frame);
}

/* ==========================================================================
   6. Icon Swap (Simultaneous scale-blur-rotate out & spring in)
   ========================================================================== */
export function swapIcons(
  outIcon: Element | null,
  inIcon: Element | null,
  isInShown: boolean
): void {
  if (!outIcon || !inIcon) return;

  if (prefersReducedMotion()) {
    outIcon.classList.toggle('hidden', isInShown);
    inIcon.classList.toggle('hidden', !isInShown);
    return;
  }

  const incoming = isInShown ? inIcon : outIcon;
  const outgoing = isInShown ? outIcon : inIcon;

  outgoing.classList.remove('hidden');
  incoming.classList.remove('hidden');

  gsap.killTweensOf([outgoing, incoming]);

  gsap.to(outgoing, {
    scale: 0.5,
    rotate: -45,
    opacity: 0,
    filter: 'blur(2px)',
    duration: 0.18,
    ease: 'power2.in',
    onComplete: () => {
      outgoing.classList.add('hidden');
      gsap.set(outgoing, { clearProps: 'transform,opacity,filter' });
    }
  });

  gsap.fromTo(
    incoming,
    { scale: 0.5, rotate: 45, opacity: 0, filter: 'blur(2px)' },
    {
      scale: 1,
      rotate: 0,
      opacity: 1,
      filter: 'blur(0px)',
      duration: 0.32,
      ease: SPRING_EASE,
      clearProps: 'filter,transform'
    }
  );
}

/* ==========================================================================
   7. Success Check (SVG stroke-dashoffset + spring pulse)
   ========================================================================== */
export function animateSuccessCheck(el: Element | null): void {
  if (!el || prefersReducedMotion()) return;
  const svg = el.tagName.toLowerCase() === 'svg' ? (el as SVGElement) : el.querySelector('svg');
  if (!svg) return;

  const paths = svg.querySelectorAll<SVGGeometryElement>('path, polyline');
  paths.forEach((p) => {
    try {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(p, {
        strokeDashoffset: 0,
        duration: 0.42,
        ease: CRISP_EASE,
        clearProps: 'strokeDasharray,strokeDashoffset'
      });
    } catch {}
  });

  gsap.fromTo(
    el,
    { scale: 0.72 },
    { scale: 1, duration: 0.44, ease: SPRING_EASE, clearProps: 'transform' }
  );
}

export function initScrollSuccessChecks(scope: ParentNode = document): void {
  if (prefersReducedMotion()) return;
  const items = scope.querySelectorAll<HTMLElement>('[data-motion="success-check"]');
  if (items.length === 0) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, idx) => {
        if (!entry.isIntersecting) return;
        const target = entry.target as HTMLElement;
        if (target.dataset.checked === '1') return;
        target.dataset.checked = '1';
        window.setTimeout(() => animateSuccessCheck(target), idx * 90);
        io.unobserve(target);
      });
    },
    { threshold: 0.3 }
  );

  items.forEach((item) => io.observe(item));
}

/* ==========================================================================
   10. Error State Shake
   ========================================================================== */
export function shakeError(el: HTMLElement | null): void {
  if (!el) return;
  el.classList.add('sk-is-error');
  window.setTimeout(() => el.classList.remove('sk-is-error'), 1100);

  if (prefersReducedMotion()) return;

  gsap.fromTo(
    el,
    { x: 0 },
    {
      keyframes: [
        { x: -6, duration: 0.055 },
        { x: 6, duration: 0.055 },
        { x: -4, duration: 0.055 },
        { x: 4, duration: 0.055 },
        { x: -2, duration: 0.05 },
        { x: 0, duration: 0.07 }
      ],
      ease: 'power2.out',
      overwrite: 'auto',
      clearProps: 'transform'
    }
  );
}

/* ==========================================================================
   11. Input Clear with Dissolve
   ========================================================================== */
export function dissolveClearInput(
  inputEl: HTMLInputElement | HTMLTextAreaElement | null,
  clearBtn?: HTMLElement | null,
  onCleared?: () => void
): void {
  if (!inputEl) return;

  if (prefersReducedMotion() || !inputEl.value) {
    inputEl.value = '';
    onCleared?.();
    inputEl.focus();
    return;
  }

  if (clearBtn && !clearBtn.classList.contains('hidden')) {
    gsap.to(clearBtn, {
      scale: 0.72,
      opacity: 0,
      duration: 0.14,
      ease: 'power2.in',
      onComplete: () => {
        clearBtn.classList.add('hidden');
        gsap.set(clearBtn, { clearProps: 'transform,opacity' });
      }
    });
  }

  gsap.to(inputEl, {
    opacity: 0,
    scale: 0.985,
    filter: 'blur(4px)',
    duration: 0.15,
    ease: 'power2.in',
    onComplete: () => {
      inputEl.value = '';
      onCleared?.();
      gsap.fromTo(
        inputEl,
        { opacity: 0, scale: 0.99, filter: 'blur(2px)' },
        {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.22,
          ease: CRISP_EASE,
          clearProps: 'transform,opacity,filter'
        }
      );
      inputEl.focus();
    }
  });
}

/* ==========================================================================
   12. Skeleton Loader and Reveal
   ========================================================================== */
export function revealElement(el: HTMLElement | null, delay = 0): void {
  if (!el) return;
  if (prefersReducedMotion()) {
    el.style.opacity = '1';
    return;
  }
  gsap.fromTo(
    el,
    { opacity: 0, y: 6 },
    { opacity: 1, y: 0, delay, duration: 0.32, ease: CRISP_EASE, clearProps: 'transform,opacity' }
  );
}

/* ==========================================================================
   13. Text Reveal (Line-by-line / word-group upward masked reveal)
   ========================================================================== */
export function initTextReveals(scope: ParentNode = document): void {
  const targets = scope.querySelectorAll<HTMLElement>('[data-motion="text-reveal"]');
  targets.forEach((el) => {
    if (el.dataset.textRevealed === '1') return;
    el.dataset.textRevealed = '1';

    if (prefersReducedMotion()) return;

    const children = el.querySelectorAll<HTMLElement>('[data-reveal-line]');
    if (children.length > 0) {
      gsap.fromTo(
        children,
        { yPercent: 105, opacity: 0, filter: 'blur(4px)' },
        {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.56,
          stagger: 0.08,
          ease: CRISP_EASE,
          clearProps: 'transform,opacity,filter'
        }
      );
    } else {
      gsap.fromTo(
        el,
        { y: 14, opacity: 0, filter: 'blur(3px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.46,
          ease: CRISP_EASE,
          clearProps: 'transform,opacity,filter'
        }
      );
    }
  });
}

/* ==========================================================================
   16. Dropdown Menu Morph
   ========================================================================== */
export function openPopoverMorph(
  panel: HTMLElement | null,
  origin = 'top right'
): void {
  if (!panel) return;
  panel.classList.remove('hidden');

  if (prefersReducedMotion()) return;

  panel.style.transformOrigin = origin;
  gsap.killTweensOf(panel);
  gsap.fromTo(
    panel,
    { opacity: 0, scale: 0.95, y: -6, filter: 'blur(4px)' },
    {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.26,
      ease: CRISP_EASE,
      clearProps: 'filter,transform,opacity'
    }
  );
}

export function closePopoverMorph(
  panel: HTMLElement | null,
  onDone?: () => void
): void {
  if (!panel || panel.classList.contains('hidden')) {
    onDone?.();
    return;
  }

  if (prefersReducedMotion()) {
    panel.classList.add('hidden');
    onDone?.();
    return;
  }

  gsap.killTweensOf(panel);
  gsap.to(panel, {
    opacity: 0,
    scale: 0.96,
    y: -4,
    filter: 'blur(3px)',
    duration: 0.16,
    ease: 'power2.in',
    onComplete: () => {
      panel.classList.add('hidden');
      gsap.set(panel, { clearProps: 'transform,opacity,filter' });
      onDone?.();
    }
  });
}

/* ==========================================================================
   17. Toast Open/Close Stack (Spring entrance, depth scaling, swipe dismiss)
   ========================================================================== */
function restackToasts(host: HTMLElement): void {
  const items = Array.from(host.children) as HTMLElement[];
  // column-reverse means latest appended is at index items.length - 1 (front-most visually)
  items.forEach((toast, idx) => {
    const depth = items.length - 1 - idx;
    toast.dataset.depth = String(Math.min(depth, 2));
  });
}

export function showToast(message: string, variant: ToastVariant = 'default', duration = 2600): void {
  const host = document.getElementById('sk-toast-host');
  if (!host) return;

  while (host.children.length >= 3) {
    host.firstElementChild?.remove();
  }

  const toast = document.createElement('div');
  toast.className = 'sk-toast';
  toast.setAttribute('role', 'status');

  const iconColor =
    variant === 'error'
      ? 'text-[var(--sk-vermilion)]'
      : variant === 'success'
      ? 'text-[var(--sk-live)]'
      : 'text-brand';

  const iconSvg =
    variant === 'error'
      ? `<svg class="w-4 h-4 shrink-0 ${iconColor}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" /></svg>`
      : `<svg class="w-4 h-4 shrink-0 ${iconColor}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>`;

  toast.innerHTML = `${iconSvg}<span class="truncate"></span>`;
  const textSpan = toast.querySelector('span');
  if (textSpan) textSpan.textContent = message;

  host.appendChild(toast);
  restackToasts(host);

  let dismissed = false;
  const dismiss = (swipeDx = 0) => {
    if (dismissed) return;
    dismissed = true;
    if (prefersReducedMotion()) {
      toast.remove();
      restackToasts(host);
      return;
    }
    const h = toast.getBoundingClientRect().height;
    gsap.to(toast, {
      x: swipeDx || 28,
      opacity: 0,
      scale: 0.94,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        gsap.fromTo(
          toast,
          { height: h, paddingTop: '0.65rem', paddingBottom: '0.65rem', margin: 0 },
          {
            height: 0,
            paddingTop: 0,
            paddingBottom: 0,
            borderWidth: 0,
            duration: 0.16,
            ease: 'power2.out',
            onComplete: () => {
              toast.remove();
              restackToasts(host);
            }
          }
        );
      }
    });
  };

  if (!prefersReducedMotion()) {
    gsap.fromTo(
      toast,
      { x: 42, opacity: 0, scale: 0.92 },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 0.36,
        ease: SPRING_EASE,
        clearProps: 'transform,opacity'
      }
    );
    const svg = toast.querySelector('svg');
    if (svg) animateSuccessCheck(svg);
  }

  let startX = 0;
  let dragging = false;
  toast.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
    dragging = true;
    toast.style.cursor = 'grabbing';
  });
  toast.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = Math.max(-20, e.clientX - startX);
    gsap.set(toast, { x: dx, opacity: Math.max(0.25, 1 - Math.abs(dx) / 140) });
  });
  toast.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    toast.style.cursor = 'grab';
    const dx = e.clientX - startX;
    if (dx > 52) {
      dismiss(dx + 40);
    } else if (!prefersReducedMotion()) {
      gsap.to(toast, { x: 0, opacity: 1, duration: 0.24, ease: SPRING_EASE });
    }
  });

  const timer = window.setTimeout(() => dismiss(), duration);
  toast.addEventListener('click', () => {
    window.clearTimeout(timer);
    dismiss();
  });
}

/* ==========================================================================
   18. Like / Favorite Button Burst
   ========================================================================== */
export function burstLikeButton(btn: HTMLElement | null, iconEl: Element | null, active: boolean): void {
  if (!btn || prefersReducedMotion()) return;

  gsap.fromTo(
    btn,
    { scale: 0.86 },
    { scale: 1, duration: 0.4, ease: SPRING_EASE, clearProps: 'transform' }
  );

  if (iconEl) {
    gsap.fromTo(
      iconEl,
      { scale: active ? 0.65 : 0.9, rotate: active ? -18 : 0 },
      {
        scale: 1,
        rotate: 0,
        keyframes: active ? [{ scale: 1.28, duration: 0.16 }, { scale: 1, duration: 0.24 }] : undefined,
        duration: 0.42,
        ease: SPRING_EASE,
        clearProps: 'transform'
      }
    );
  }

  if (!active || !iconEl) return;

  const rect = iconEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const palette = getBrandColors();

  // Ring pulse
  const ring = document.createElement('span');
  ring.className = 'sk-like-burst-ring';
  ring.style.left = `${cx - 11}px`;
  ring.style.top = `${cy - 11}px`;
  document.body.appendChild(ring);
  gsap.fromTo(
    ring,
    { scale: 0.4, opacity: 0.95 },
    {
      scale: 2.1,
      opacity: 0,
      duration: 0.45,
      ease: CRISP_EASE,
      onComplete: () => ring.remove()
    }
  );

  // Radiating dots
  for (let i = 0; i < 6; i++) {
    const dot = document.createElement('span');
    dot.className = 'sk-like-burst-dot';
    dot.style.backgroundColor = palette[i % palette.length];
    dot.style.left = `${cx - 2.5}px`;
    dot.style.top = `${cy - 2.5}px`;
    document.body.appendChild(dot);
    const angle = (Math.PI * 2 * i) / 6;
    const dist = 16 + Math.random() * 8;
    gsap.to(dot, {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      scale: 0.2,
      opacity: 0,
      duration: 0.45,
      ease: CRISP_EASE,
      onComplete: () => dot.remove()
    });
  }
}

/* ==========================================================================
   20. Checkbox Check Progressive Enhancement
   ========================================================================== */
export function enhanceCheckboxes(scope: ParentNode = document): void {
  const inputs = scope.querySelectorAll<HTMLInputElement>('input[type="checkbox"]:not([data-no-motion])');
  inputs.forEach((cb) => {
    if (cb.dataset.cbEnhanced === '1') return;
    if (cb.parentElement?.classList.contains('sk-cb-wrap')) {
      cb.dataset.cbEnhanced = '1';
      return;
    }

    cb.dataset.cbEnhanced = '1';
    const wrap = document.createElement('span');
    wrap.className = 'sk-cb-wrap';
    cb.parentNode?.insertBefore(wrap, cb);
    wrap.appendChild(cb);

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'sk-cb-svg');

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M5 12.5 9.5 17 19 7');
    path.setAttribute('class', 'sk-cb-path');
    svg.appendChild(path);
    wrap.appendChild(svg);

    cb.addEventListener('change', () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        wrap,
        { scale: 0.84 },
        { scale: 1, duration: 0.34, ease: SPRING_EASE, clearProps: 'transform' }
      );
    });
  });
}

/* ==========================================================================
   Tool Workspace Progressive Enhancers (Across all 180 tools seamlessly)
   ========================================================================== */
function enhanceToolWorkspaces(): void {
  const workspace = document.querySelector<HTMLElement>('.tool-calculator-container');
  if (!workspace) return;

  enhanceCheckboxes(workspace);

  if (toolMutationObserver) {
    toolMutationObserver.disconnect();
    toolMutationObserver = null;
  }

  // Watch dynamically injected checkboxes, error banners, and status processing text
  toolMutationObserver = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'childList') {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          enhanceCheckboxes(node);
          // Shake new red error alerts inside tools
          if (
            node.matches('[role="alert"], .bg-red-50, .border-red-300, .border-red-500') ||
            (node.className && typeof node.className === 'string' && node.className.includes('text-red-'))
          ) {
            if (node.textContent?.trim()) shakeError(node);
          }
        });
      }
    }
  });

  toolMutationObserver.observe(workspace, { childList: true, subtree: true });

  // Delegated tactile feedback on Copy, Clear, and Invalid submit inside tools
  if (!workspace.dataset.motionDelegated) {
    workspace.dataset.motionDelegated = '1';

    workspace.addEventListener(
      'click',
      (e) => {
        const target = e.target as HTMLElement | null;
        const btn = target?.closest('button, [role="button"]') as HTMLElement | null;
        if (!btn || !workspace.contains(btn)) return;

        const txt = (btn.textContent || '').trim().toLowerCase();
        // Copy action enhancement (Text pop + toast)
        if (txt.includes('copy') && !btn.hasAttribute('data-no-motion')) {
          window.setTimeout(() => {
            if ((btn.textContent || '').trim().toLowerCase().includes('copied')) {
              if (!prefersReducedMotion()) {
                gsap.fromTo(
                  btn,
                  { y: 4, opacity: 0.55 },
                  { y: 0, opacity: 1, duration: 0.24, ease: CRISP_EASE, clearProps: 'transform,opacity' }
                );
              }
              showToast('Copied to clipboard', 'success', 1900);
            }
          }, 40);
        }

        // Tool Download milestone feedback
        if (
          (btn.matches('[data-c2i-dl]') || txt.startsWith('download') || txt.startsWith('export')) &&
          !btn.hasAttribute('data-no-motion')
        ) {
          showToast('Export ready', 'success', 2000);
        }

        // Clear button scale pop
        if (txt === 'clear' && !btn.hasAttribute('data-no-motion')) {
          const nearbyTextarea = btn.closest('div')?.parentElement?.querySelector<HTMLElement>('textarea, input[type="text"]');
          if (nearbyTextarea && !prefersReducedMotion()) {
            gsap.fromTo(
              nearbyTextarea,
              { opacity: 0.35, filter: 'blur(3px)' },
              { opacity: 1, filter: 'blur(0px)', duration: 0.24, ease: CRISP_EASE, clearProps: 'opacity,filter' }
            );
          }
        }
      },
      true
    );

    workspace.addEventListener(
      'invalid',
      (e) => {
        const el = e.target as HTMLElement | null;
        if (el) shakeError(el);
      },
      true
    );
  }

  // Shimmer Text on active async tool status indicators
  if (statusCheckTimer) {
    window.clearInterval(statusCheckTimer);
    statusCheckTimer = null;
  }
  statusCheckTimer = window.setInterval(() => {
    if (!document.body.contains(workspace)) {
      if (statusCheckTimer) window.clearInterval(statusCheckTimer);
      statusCheckTimer = null;
      return;
    }
    workspace.querySelectorAll<HTMLElement>('[data-status], [data-pdc-status], [data-hg-finfo], [data-cf-status]').forEach((el) => {
      const t = (el.textContent || '').trim();
      const active = /\.\.\.$|^(processing|converting|generating|computing|loading|rendering)/i.test(t);
      el.classList.toggle('sk-shimmer-text', active);
    });
  }, 350);
}

/* ==========================================================================
   Global Orchestrator
   ========================================================================== */
export function initMotionSystem(): void {
  initTextReveals(document);
  initTiltCards(document);
  initNumberPopIns(document);
  initScrollSuccessChecks(document);
  enhanceCheckboxes(document);
  enhanceToolWorkspaces();
}

declare global {
  interface Window {
    skToast?: (message: string, variant?: ToastVariant, duration?: number) => void;
    skMotion?: {
      popNumber: typeof popNumber;
      swapButtonText: typeof swapButtonText;
      confettiBurst: typeof confettiBurst;
      swapIcons: typeof swapIcons;
      animateSuccessCheck: typeof animateSuccessCheck;
      shakeError: typeof shakeError;
      dissolveClearInput: typeof dissolveClearInput;
      revealElement: typeof revealElement;
      openPopoverMorph: typeof openPopoverMorph;
      closePopoverMorph: typeof closePopoverMorph;
      showToast: typeof showToast;
      burstLikeButton: typeof burstLikeButton;
      enhanceCheckboxes: typeof enhanceCheckboxes;
    };
  }
}

export function registerGlobalMotion(): void {
  if (typeof window === 'undefined') return;
  window.skToast = showToast;
  window.skMotion = {
    popNumber,
    swapButtonText,
    confettiBurst,
    swapIcons,
    animateSuccessCheck,
    shakeError,
    dissolveClearInput,
    revealElement,
    openPopoverMorph,
    closePopoverMorph,
    showToast,
    burstLikeButton,
    enhanceCheckboxes
  };
}
