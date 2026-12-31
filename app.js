(() => {
  // 1. Mobile Navigation Drawer
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.hasAttribute("hidden");
      if (open) {
        drawer.removeAttribute("hidden");
        menuBtn.setAttribute("aria-expanded", "true");
      } else {
        drawer.setAttribute("hidden", "");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.setAttribute("hidden", "");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 1b. Interactive 3D Faceted Music & E-Learning Mirror Ball
  const orbCanvas = document.getElementById("mirrorBallCanvas");
  const mirrorStage = document.getElementById("mirrorStage");
  const orbReadout = document.getElementById("orbReadout");
  const orbitActiveArc = document.getElementById("orbitActiveArc");
  const orbButtons = Array.from(document.querySelectorAll(".orbit-node[data-orb-pillar]"));

  const orbPillars = {
    courses: {
      text: "Introductory courses included across expanding music programmes.",
      arcPath: "M 89.2 266.9 A 236 236 0 0 1 156.1 146.2",
      targetYaw: -0.45,
      targetPitch: 0.14,
      lightX: 0.62,
      lightY: -0.46
    },
    bootcamps: {
      text: "Focused music bootcamps, 1-on-1 mentorship, and the TSA alumni network.",
      arcPath: "M 89.2 266.9 A 236 236 0 0 1 320 80",
      targetYaw: 0.0,
      targetPitch: -0.06,
      lightX: 0.18,
      lightY: -0.78
    },
    projects: {
      text: "Module assignments, final projects, daily streaks, and an AI chatbot for clarity.",
      arcPath: "M 89.2 266.9 A 236 236 0 0 1 483.9 146.2",
      targetYaw: 0.45,
      targetPitch: 0.12,
      lightX: 0.88,
      lightY: -0.34
    }
  };

  if (orbCanvas && orbCanvas.getContext) {
    const ctx = orbCanvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Precompute spherical mirror facets (24 latitude bands x proportional longitude tiles)
    const facets = [];
    const latBands = 24;
    const seedRand = (i) => {
      const x = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
      return x - Math.floor(x);
    };
    let idx = 1;
    for (let i = 1; i < latBands; i++) {
      const phi0 = (i / latBands) * Math.PI - Math.PI / 2;
      const phi1 = ((i + 1) / latBands) * Math.PI - Math.PI / 2;
      const phiMid = (phi0 + phi1) * 0.5;
      const ringRadius = Math.cos(phiMid);
      const lonCount = Math.max(12, Math.round(48 * ringRadius));
      const dTheta = (Math.PI * 2) / lonCount;
      const dPhi = (phi1 - phi0) * 0.84;
      const halfTheta = dTheta * 0.43;

      for (let j = 0; j < lonCount; j++) {
        const theta = j * dTheta + (i % 2) * (dTheta * 0.5);
        // Subtle per-tile mirror canting for real glass disco-ball specular glints
        const jitterX = (seedRand(idx++) - 0.5) * 0.18;
        const jitterY = (seedRand(idx++) - 0.5) * 0.18;
        const reflectBias = 0.68 + seedRand(idx++) * 0.64;
        const isAcousticBand = i === 7 || i === 12;
        facets.push({
          phi: phiMid,
          theta,
          halfPhi: dPhi * 0.5,
          halfTheta,
          jitterX,
          jitterY,
          reflectBias,
          isAcousticBand
        });
      }
    }

    // Subtle reflected light flecks floating around the upper crown
    const flecks = Array.from({ length: 24 }, (_, k) => ({
      angle: Math.PI * 1.12 + (k / 23) * Math.PI * 0.76,
      dist: 1.07 + seedRand(k + 500) * 0.22,
      size: 1.0 + seedRand(k + 700) * 1.4,
      warm: k % 2 === 0,
      phase: seedRand(k + 900) * Math.PI * 2
    }));

    let yaw = 0.42;
    let pitch = 0.14;
    let velYaw = 0.0038;
    let targetPitch = 0.14;
    let pointerLightX = 0.68;
    let pointerLightY = -0.46;
    let baseLightX = 0.68;
    let baseLightY = -0.46;
    let rippleTime = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let isVisible = true;
    let rafHandle = null;
    let time = 0;

    const resizeOrb = () => {
      const rect = orbCanvas.getBoundingClientRect();
      const cssW = Math.max(280, Math.round(rect.width || 620));
      const cssH = Math.max(158, Math.round(rect.height || 349));
      orbCanvas.width = cssW * dpr;
      orbCanvas.height = cssH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeOrb();
    window.addEventListener("resize", resizeOrb, { passive: true });

    const projectPoint = (phi, theta, r, cx, cy, cosY, sinY, cosP, sinP) => {
      const cp = Math.cos(phi);
      const x0 = cp * Math.sin(theta);
      const y0 = Math.sin(phi);
      const z0 = cp * Math.cos(theta);

      // Rotate Y (yaw)
      const x1 = x0 * cosY + z0 * sinY;
      const z1 = -x0 * sinY + z0 * cosY;

      // Rotate X (pitch)
      const y2 = y0 * cosP - z1 * sinP;
      const z2 = y0 * sinP + z1 * cosP;

      return {
        x: cx + x1 * r,
        y: cy + y2 * r,
        nx: x1,
        ny: y2,
        nz: z2
      };
    };

    const drawMirrorBall = () => {
      const w = orbCanvas.width / dpr;
      const h = orbCanvas.height / dpr;
      // Concentric with SVG viewBox="0 0 640 360" arc center (320, 316) & monumental rising dome
      const cx = w * 0.5;
      const cy = h * (316 / 360);
      const r = w * (190 / 640);

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);

      // Soft studio halo hugging the rising mirror dome (#B07565 right, #95577D left)
      const rightRim = ctx.createRadialGradient(cx + r * 0.52, cy - r * 0.58, r * 0.08, cx + r * 0.36, cy - r * 0.42, r * 1.18);
      rightRim.addColorStop(0, "rgba(176, 117, 101, 0.30)");
      rightRim.addColorStop(0.5, "rgba(176, 117, 101, 0.08)");
      rightRim.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = rightRim;
      ctx.fillRect(0, 0, w, h);

      const leftRim = ctx.createRadialGradient(cx - r * 0.58, cy - r * 0.42, r * 0.08, cx - r * 0.42, cy - r * 0.32, r * 1.12);
      leftRim.addColorStop(0, "rgba(149, 87, 125, 0.28)");
      leftRim.addColorStop(0.5, "rgba(149, 87, 125, 0.07)");
      leftRim.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = leftRim;
      ctx.fillRect(0, 0, w, h);

      // Reflected light flecks sparkling softly above the mirror crown
      flecks.forEach((f) => {
        const a = f.angle + Math.sin(time * 0.65 + f.phase) * 0.035;
        const fx = cx + Math.cos(a) * r * f.dist;
        const fy = cy + Math.sin(a) * r * f.dist;
        const twinkle = 0.22 + 0.78 * Math.pow(0.5 + 0.5 * Math.sin(time * 2.2 + f.phase + yaw * 3.2), 3);
        ctx.beginPath();
        ctx.arc(fx, fy, f.size, 0, Math.PI * 2);
        ctx.fillStyle = f.warm
          ? `rgba(229, 174, 152, ${(twinkle * 0.62).toFixed(3)})`
          : `rgba(209, 154, 189, ${(twinkle * 0.55).toFixed(3)})`;
        ctx.fill();
      });

      // Solid pitch-obsidian core sphere so grout seams stay crisp black
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      const coreGrad = ctx.createRadialGradient(cx + r * 0.26, cy - r * 0.36, r * 0.08, cx, cy, r);
      coreGrad.addColorStop(0, "#141012");
      coreGrad.addColorStop(0.62, "#060506");
      coreGrad.addColorStop(1, "#010101");
      ctx.fillStyle = coreGrad;
      ctx.fill();

      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      // Two studio light vectors: Warm Terracotta (#B07565) upper-right, Plum (#95577D) left
      const kLen = Math.hypot(pointerLightX, pointerLightY, 0.72) || 1;
      const kx = pointerLightX / kLen;
      const ky = pointerLightY / kLen;
      const kz = 0.72 / kLen;

      const fx = -0.84;
      const fy = -0.26;
      const fz = 0.48;

      const rippleActive = rippleTime > 0.01;

      for (let i = 0; i < facets.length; i++) {
        const f = facets[i];
        const center = projectPoint(f.phi, f.theta, r, cx, cy, cosY, sinY, cosP, sinP);
        if (center.nz <= 0.04 || center.y > h * 0.99) continue;

        // Slightly canted glass-tile normal for authentic mirror glints
        let nx = center.nx + f.jitterX;
        let ny = center.ny + f.jitterY;
        let nz = center.nz;
        const nl = Math.hypot(nx, ny, nz) || 1;
        nx /= nl; ny /= nl; nz /= nl;

        // Diffuse + sharp mirror specular from Terracotta key light
        const diffKey = Math.max(0, nx * kx + ny * ky + nz * kz);
        const hx = kx;
        const hy = ky;
        const hz = kz + 1;
        const hl = Math.hypot(hx, hy, hz) || 1;
        const specKey = Math.pow(Math.max(0, (nx * hx + ny * hy + nz * hz) / hl), 20) * f.reflectBias;

        // Diffuse + mirror specular from Plum fill light
        const diffFill = Math.max(0, nx * fx + ny * fy + nz * fz);
        const fhx = fx;
        const fhy = fy;
        const fhz = fz + 1;
        const fhl = Math.hypot(fhx, fhy, fhz) || 1;
        const specFill = Math.pow(Math.max(0, (nx * fhx + ny * fhy + nz * fhz) / fhl), 16) * f.reflectBias;

        // Acoustic learning-pillar shimmer wave when switching nodes
        let waveBoost = 0;
        if (rippleActive) {
          const bandDist = Math.abs((f.phi + Math.PI / 2) / Math.PI - (1 - rippleTime));
          if (bandDist < 0.16) {
            waveBoost = (1 - bandDist / 0.16) * rippleTime * 0.72;
          }
        }

        // Sculptural metallic Fresnel rim glow
        const fresnel = Math.pow(1 - center.nz, 2.5) * 0.36;

        // Compose RGB strictly from Black, #B07565 (176,117,101), #95577D (149,87,125), & crisp white glints
        let cr = 10 + diffKey * 124 + diffFill * 84 + specKey * 222 + specFill * 122 + fresnel * 92 + waveBoost * 158;
        let cg = 8 + diffKey * 78 + diffFill * 46 + specKey * 172 + specFill * 82 + fresnel * 62 + waveBoost * 108;
        let cb = 10 + diffKey * 68 + diffFill * 76 + specKey * 154 + specFill * 124 + fresnel * 78 + waveBoost * 116;

        if (f.isAcousticBand) {
          cr += 20; cg += 13; cb += 15;
        }

        cr = Math.min(255, Math.round(cr));
        cg = Math.min(255, Math.round(cg));
        cb = Math.min(255, Math.round(cb));

        // Project 4 tile corners
        const p1 = projectPoint(f.phi - f.halfPhi, f.theta - f.halfTheta, r, cx, cy, cosY, sinY, cosP, sinP);
        const p2 = projectPoint(f.phi - f.halfPhi, f.theta + f.halfTheta, r, cx, cy, cosY, sinY, cosP, sinP);
        const p3 = projectPoint(f.phi + f.halfPhi, f.theta + f.halfTheta, r, cx, cy, cosY, sinY, cosP, sinP);
        const p4 = projectPoint(f.phi + f.halfPhi, f.theta - f.halfTheta, r, cx, cy, cosY, sinY, cosP, sinP);

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.lineTo(p4.x, p4.y);
        ctx.closePath();
        ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
        ctx.fill();

        // Crisp 4-point star glint on hottest angled mirror tiles
        const hotSpec = Math.max(specKey, specFill);
        if (hotSpec > 0.72) {
          const glintAlpha = Math.min(0.92, (hotSpec - 0.68) * 2.2);
          ctx.fillStyle = `rgba(255, 248, 245, ${glintAlpha.toFixed(3)})`;
          ctx.fillRect(center.x - 1, center.y - 1, 2, 2);
          if (hotSpec > 0.9) {
            ctx.strokeStyle = `rgba(255, 242, 236, ${(glintAlpha * 0.55).toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(center.x - 5, center.y);
            ctx.lineTo(center.x + 5, center.y);
            ctx.moveTo(center.x, center.y - 5);
            ctx.lineTo(center.x, center.y + 5);
            ctx.stroke();
          }
        }
      }

      // Crisp specular outer rim arc along upper dome
      const rimStroke = ctx.createLinearGradient(cx - r, cy - r * 0.55, cx + r, cy - r * 0.45);
      rimStroke.addColorStop(0, "rgba(149, 87, 125, 0.55)");
      rimStroke.addColorStop(0.5, "rgba(255, 255, 255, 0.28)");
      rimStroke.addColorStop(1, "rgba(176, 117, 101, 0.68)");
      ctx.beginPath();
      ctx.arc(cx, cy, r - 0.6, Math.PI * 1.06, Math.PI * 1.94);
      ctx.strokeStyle = rimStroke;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Seamless alpha melt at bottom edge (zero rectangular box seam against edge glows)
      ctx.globalCompositeOperation = "destination-in";
      const alphaMask = ctx.createLinearGradient(0, h * 0.66, 0, h * 0.96);
      alphaMask.addColorStop(0, "rgba(0, 0, 0, 1)");
      alphaMask.addColorStop(0.55, "rgba(0, 0, 0, 0.35)");
      alphaMask.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = alphaMask;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
    };

    const tick = () => {
      rafHandle = null;
      if (!isVisible) return;
      time += 0.016;
      if (!isDragging) {
        yaw += velYaw;
        // Gently ease spin velocity back to calm studio rotation
        velYaw += (0.0034 - velYaw) * 0.035;
        pitch += (targetPitch - pitch) * 0.06;
      }
      if (rippleTime > 0.005) rippleTime *= 0.94;
      else rippleTime = 0;

      drawMirrorBall();
      if (!reducedMotion) {
        rafHandle = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (reducedMotion) {
        drawMirrorBall();
      } else if (!rafHandle && isVisible) {
        rafHandle = requestAnimationFrame(tick);
      }
    };

    // Drag-to-spin & hover light response
    orbCanvas.addEventListener("pointerdown", (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      orbCanvas.setPointerCapture?.(e.pointerId);
    });

    orbCanvas.addEventListener("pointermove", (e) => {
      const rect = orbCanvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerLightX = baseLightX + nx * 0.42;
      pointerLightY = baseLightY + ny * 0.32;

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        yaw += dx * 0.010;
        velYaw = dx * 0.0055;
        pitch = Math.max(-0.38, Math.min(0.42, pitch + dy * 0.007));
        if (reducedMotion) drawMirrorBall();
      } else if (!reducedMotion) {
        targetPitch = 0.14 + ny * 0.14;
      }
    });

    const endDrag = () => { isDragging = false; };
    orbCanvas.addEventListener("pointerup", endDrag);
    orbCanvas.addEventListener("pointercancel", endDrag);

    if (mirrorStage) {
      mirrorStage.addEventListener("pointerleave", () => {
        isDragging = false;
        pointerLightX = baseLightX;
        pointerLightY = baseLightY;
        targetPitch = 0.14;
      });
    }

    // Orbital E-Learning Pillar Switching
    const selectOrbPillar = (key) => {
      const cfg = orbPillars[key];
      if (!cfg) return;
      if (mirrorStage) mirrorStage.setAttribute("data-active-pillar", key);
      if (orbitActiveArc && cfg.arcPath) orbitActiveArc.setAttribute("d", cfg.arcPath);
      orbButtons.forEach((btn) => {
        const active = btn.getAttribute("data-orb-pillar") === key;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      if (orbReadout) {
        orbReadout.classList.add("is-updating");
        orbReadout.textContent = cfg.text;
        requestAnimationFrame(() => orbReadout.classList.remove("is-updating"));
      }
      velYaw = (cfg.targetYaw >= 0 ? 1 : -1) * 0.028;
      targetPitch = cfg.targetPitch;
      baseLightX = cfg.lightX;
      baseLightY = cfg.lightY;
      pointerLightX = cfg.lightX;
      pointerLightY = cfg.lightY;
      rippleTime = 1.0;
      if (reducedMotion) {
        yaw = cfg.targetYaw + 0.42;
        pitch = cfg.targetPitch;
        drawMirrorBall();
      }
    };

    orbButtons.forEach((btn) => {
      const key = btn.getAttribute("data-orb-pillar");
      btn.addEventListener("click", () => selectOrbPillar(key));
    });

    // Pause animation loop automatically when hero scrolls offscreen
    const heroEl = document.getElementById("top");
    if (heroEl && "IntersectionObserver" in window) {
      const orbObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible) startLoop();
            else if (rafHandle) {
              cancelAnimationFrame(rafHandle);
              rafHandle = null;
            }
          });
        },
        { threshold: 0.02 }
      );
      orbObserver.observe(heroEl);
    }

    startLoop();
  }

  // 2. Section 2 Interactive Platform Studio Console + Catalogue Switcher + Scroll Reveal
  const revealBlocks = Array.from(document.querySelectorAll("[data-reveal]"));
  const reduceMotionPref = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (revealBlocks.length && !reduceMotionPref && "IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    revealBlocks.forEach((el) => revealObs.observe(el));
  }

  // 2b. Interactive 3D Flip Deck (tap & keyboard support alongside CSS hover flip)
  const flipCards = Array.from(document.querySelectorAll("[data-flip-card]"));
  flipCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-expanded", String(flipped));
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (document.activeElement && document.activeElement.tagName === "A") return;
        e.preventDefault();
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-expanded", String(flipped));
      }
    });
  });

  // 3. D3motion Feature Showcase Choreography (Unified Clock + Staggered Demos + Direct Takeover)
  (() => {
    const featureSection = document.getElementById("assessments");
    if (!featureSection) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const smoothStep = (t) => {
      const c = Math.max(0, Math.min(1, t));
      return c * c * (3 - 2 * c);
    };
    const easeOutCubic = (t) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);

    // Local clipped baseline roll helper (Section 6: old rises out, new enters from below)
    const rollText = (el, nextText, immediate = false) => {
      if (!el) return;
      const currText = el.getAttribute("data-roll-text") || "";
      if (currText === nextText) return;
      el.setAttribute("data-roll-text", nextText);

      const currSpan = el.querySelector(".d3-roll-curr");
      const nextSpan = el.querySelector(".d3-roll-next");
      if (!currSpan || !nextSpan) {
        el.textContent = nextText;
        return;
      }

      if (el._rollTimer) {
        clearTimeout(el._rollTimer);
        el._rollTimer = null;
      }

      if (immediate || prefersReduced) {
        el.classList.remove("is-rolling");
        currSpan.textContent = nextText;
        nextSpan.textContent = "";
        return;
      }

      el.classList.remove("is-rolling");
      nextSpan.textContent = nextText;
      void el.offsetWidth; // trigger fresh roll from current state
      el.classList.add("is-rolling");

      el._rollTimer = setTimeout(() => {
        currSpan.textContent = nextText;
        nextSpan.textContent = "";
        el.classList.remove("is-rolling");
        el._rollTimer = null;
      }, 270);
    };

    // Per-card hover pause & short post-click grace hold (resumes continuous loop automatically)
    const hoveredCards = {
      assessments: false,
      streaks: false,
      bootcamps: false,
      mentorship: false
    };
    const manualHoldUntil = {
      assessments: 0,
      streaks: 0,
      bootcamps: 0,
      mentorship: 0
    };
    const holdCardBriefly = (key, ms = 4500) => {
      manualHoldUntil[key] = performance.now() + ms;
      hideCursor(key);
    };
    const isCardPaused = (key, nowMs) => hoveredCards[key] || nowMs < manualHoldUntil[key];

    const cursors = {
      assessments: document.querySelector('[data-d3-cursor="assessments"]'),
      streaks: document.querySelector('[data-d3-cursor="streaks"]'),
      bootcamps: document.querySelector('[data-d3-cursor="bootcamps"]'),
      mentorship: document.querySelector('[data-d3-cursor="mentorship"]')
    };

    const stages = {
      assessments: document.querySelector('[data-d3-stage="assessments"]'),
      streaks: document.querySelector('[data-d3-stage="streaks"]'),
      bootcamps: document.querySelector('[data-d3-stage="bootcamps"]'),
      mentorship: document.querySelector('[data-d3-stage="mentorship"]')
    };

    const hideCursor = (key) => {
      const c = cursors[key];
      if (!c) return;
      c.classList.remove("is-visible", "is-pressing");
    };

    const placeCursor = (key, x, y, visible, pressing = false) => {
      const c = cursors[key];
      if (!c || prefersReduced) return;
      c.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      c.classList.toggle("is-visible", visible);
      c.classList.toggle("is-pressing", pressing);
    };

    const targetCenterInStage = (stageEl, targetEl, offsetX = 0, offsetY = 0) => {
      if (!stageEl || !targetEl) return { x: 180, y: 140 };
      const s = stageEl.getBoundingClientRect();
      const t = targetEl.getBoundingClientRect();
      return {
        x: t.left - s.left + t.width * 0.5 + offsetX,
        y: t.top - s.top + t.height * 0.5 + offsetY
      };
    };

    const quadCurve = (p0, p1, p2, t) => {
      const u = 1 - t;
      return {
        x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
        y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y
      };
    };

    // --- CARD 1: Assessments & Final Project ---
    const assessMockup = document.getElementById("assessMockup");
    const gateStep3 = document.getElementById("gateStep3");
    const gateStep5 = document.getElementById("gateStep5");
    const gateStep3Ico = document.getElementById("gateStep3Ico");
    const gateStep5Ico = document.getElementById("gateStep5Ico");
    const gateStep3Score = document.getElementById("gateStep3Score");
    const gateStep5Score = document.getElementById("gateStep5Score");
    const gateProgressLabel = document.getElementById("gateProgressLabel");
    let gateStage = 0;

    const applyAssessmentStage = (stage, immediate = false) => {
      if (stage === gateStage && !immediate) return;
      gateStage = stage;

      if (stage === 1) {
        gateStep3?.classList.remove("is-focus");
        gateStep3?.classList.add("is-done");
        if (gateStep3Ico) {
          gateStep3Ico.textContent = "✓";
          gateStep3Ico.className = "ui-ico ico-terra is-pop";
          setTimeout(() => gateStep3Ico.classList.remove("is-pop"), 260);
        }
        if (gateStep3Score) {
          gateStep3Score.className = "ui-row-val is-verified d3-roll-slot";
          rollText(gateStep3Score, "96%", immediate);
        }
        gateStep5?.classList.remove("is-faded", "is-done", "is-certified");
        gateStep5?.classList.add("is-focus");
        if (gateStep5Ico) {
          gateStep5Ico.textContent = "●";
          gateStep5Ico.className = "ui-ico ico-live";
        }
        if (gateStep5Score) {
          gateStep5Score.className = "ui-row-badge d3-roll-slot";
          rollText(gateStep5Score, "Review", immediate);
        }
        rollText(gateProgressLabel, "4 / 5 passed", immediate);
      } else if (stage === 2) {
        gateStep3?.classList.remove("is-focus");
        gateStep3?.classList.add("is-done");
        if (gateStep3Ico) {
          gateStep3Ico.textContent = "✓";
          gateStep3Ico.className = "ui-ico ico-terra";
        }
        if (gateStep3Score) {
          gateStep3Score.className = "ui-row-val is-verified d3-roll-slot";
          rollText(gateStep3Score, "96%", immediate);
        }
        gateStep5?.classList.remove("is-faded", "is-focus");
        gateStep5?.classList.add("is-done", "is-certified");
        if (gateStep5Ico) {
          gateStep5Ico.textContent = "★";
          gateStep5Ico.className = "ui-ico ico-terra is-pop";
          setTimeout(() => gateStep5Ico.classList.remove("is-pop"), 260);
        }
        if (gateStep5Score) {
          gateStep5Score.className = "ui-row-val is-verified d3-roll-slot";
          rollText(gateStep5Score, "Certified ✓", immediate);
        }
        rollText(gateProgressLabel, "5 / 5 certified", immediate);
      } else {
        gateStep3?.classList.remove("is-done");
        gateStep3?.classList.add("is-focus");
        if (gateStep3Ico) {
          gateStep3Ico.textContent = "●";
          gateStep3Ico.className = "ui-ico ico-live";
        }
        if (gateStep3Score) {
          gateStep3Score.className = "ui-row-badge d3-roll-slot";
          rollText(gateStep3Score, "Submit", immediate);
        }
        gateStep5?.classList.remove("is-done", "is-focus", "is-certified");
        gateStep5?.classList.add("is-faded");
        if (gateStep5Ico) {
          gateStep5Ico.textContent = "★";
          gateStep5Ico.className = "ui-ico ico-muted";
        }
        if (gateStep5Score) {
          gateStep5Score.className = "ui-row-val d3-roll-slot";
          rollText(gateStep5Score, "Locked", immediate);
        }
        rollText(gateProgressLabel, "2 / 5 passed", immediate);
      }
    };

    const advanceAssessmentManual = () => {
      holdCardBriefly("assessments");
      applyAssessmentStage((gateStage + 1) % 3, false);
    };

    if (assessMockup) {
      assessMockup.addEventListener("click", advanceAssessmentManual);
      assessMockup.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          advanceAssessmentManual();
        }
      });
    }

    // --- CARD 2: Daily Streaks & Skill Badges ---
    const streakMockup = document.getElementById("streakMockup");
    const wbStreakDays = document.getElementById("wbStreakDays");
    const wbXpPoints = document.getElementById("wbXpPoints");
    const wbBadgeCount = document.getElementById("wbBadgeCount");
    const todayPill = document.getElementById("todayPill");
    const xpSparkLine = document.getElementById("xpSparkLine");
    const xpSparkArea = document.getElementById("xpSparkArea");
    const xpSparkDot = document.getElementById("xpSparkDot");
    const xpSparkGlow = document.getElementById("xpSparkGlow");

    let sparkLen = 240;
    if (xpSparkLine && typeof xpSparkLine.getTotalLength === "function") {
      sparkLen = xpSparkLine.getTotalLength();
      xpSparkLine.style.strokeDasharray = `${sparkLen}`;
    }

    let streakLogged = false;
    let streakInitialized = false;
    const applyStreakState = (logged, immediate = false) => {
      if (streakInitialized && logged === streakLogged && !immediate) return;
      streakInitialized = true;
      streakLogged = logged;
      rollText(wbStreakDays, logged ? "15" : "14", immediate);
      rollText(wbXpPoints, logged ? "1,350" : "1,250", immediate);
      rollText(wbBadgeCount, logged ? "4 / 4" : "3 / 4", immediate);
      todayPill?.classList.toggle("is-hit", logged);

      const fraction = logged ? 1.0 : 0.80;
      if (xpSparkLine) {
        if (immediate) xpSparkLine.style.transition = "none";
        xpSparkLine.style.strokeDashoffset = `${(sparkLen * (1 - fraction)).toFixed(1)}`;
        if (immediate) {
          void xpSparkLine.getBoundingClientRect();
          xpSparkLine.style.transition = "";
        }
      }
      if (xpSparkArea) {
        xpSparkArea.style.opacity = logged ? "1" : "0.62";
      }
      if (xpSparkLine && typeof xpSparkLine.getPointAtLength === "function") {
        const pt = xpSparkLine.getPointAtLength(sparkLen * fraction);
        const dx = pt.x - 192;
        const dy = pt.y - 17;
        const tf = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        if (xpSparkDot) xpSparkDot.style.transform = tf;
        if (xpSparkGlow) {
          xpSparkGlow.style.transform = tf;
          xpSparkGlow.style.opacity = logged ? "1" : "0.45";
        }
      }
    };
    applyStreakState(false, true);

    const toggleStreakManual = () => {
      holdCardBriefly("streaks");
      applyStreakState(!streakLogged, false);
    };

    if (streakMockup) {
      streakMockup.addEventListener("click", toggleStreakManual);
      streakMockup.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleStreakManual();
        }
      });
    }

    // --- CARD 3: Focused Bootcamps (True 3-Seat Physical Fan Carousel) ---
    const bootcampFan = document.getElementById("bootcampFan");
    const fanCards = Array.from(document.querySelectorAll("[data-fan-card]"));
    const fanSlots = ["center", "left", "right"];
    let fanIndex = -1;

    const applyFanIndex = (idx) => {
      const normalized = ((idx % 3) + 3) % 3;
      if (normalized === fanIndex) return;
      fanIndex = normalized;
      fanCards.forEach((card, cardIdx) => {
        const rel = ((cardIdx - fanIndex) % 3 + 3) % 3;
        card.setAttribute("data-slot", fanSlots[rel]);
      });
    };
    applyFanIndex(0);

    const cycleBootcampManual = () => {
      holdCardBriefly("bootcamps");
      applyFanIndex(fanIndex + 1);
    };

    if (bootcampFan) {
      bootcampFan.addEventListener("click", cycleBootcampManual);
      bootcampFan.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          cycleBootcampManual();
        }
      });
    }

    // --- CARD 4: 1-on-1 Mentorship & Job Board (Gliding Focus + Session Booking) ---
    const mentorFeed = document.getElementById("mentorFeed");
    const feedHighlight = document.getElementById("feedHighlight");
    const feedItems = Array.from(document.querySelectorAll("#mentorFeed .ui-feed-item"));
    let activeFeedIdx = -1;
    const bookedSet = new Set();

    const moveFeedHighlight = (idx) => {
      const item = feedItems[idx];
      if (!item || !feedHighlight) return;
      feedHighlight.style.transform = `translate3d(0, ${item.offsetTop}px, 0)`;
      feedHighlight.style.height = `${item.offsetHeight}px`;
      feedHighlight.classList.add("is-visible");
    };

    const setActiveFeed = (idx) => {
      if (idx === activeFeedIdx) return;
      activeFeedIdx = idx;
      feedItems.forEach((item, i) => item.classList.toggle("is-active", i === idx));
      moveFeedHighlight(idx);
    };

    const setFeedBooked = (idx, booked, immediate = false) => {
      const item = feedItems[idx];
      if (!item) return;
      if (booked) bookedSet.add(idx);
      else bookedSet.delete(idx);

      const pill = item.querySelector(".ui-feed-pill");
      if (!pill) return;
      const targetText = booked
        ? item.getAttribute("data-booked-pill") || "Booked ✓"
        : item.getAttribute("data-default-pill") || "";
      pill.classList.toggle("is-booked", booked);
      rollText(pill, targetText, immediate);
    };

    setActiveFeed(0);
    window.addEventListener("resize", () => moveFeedHighlight(activeFeedIdx), { passive: true });

    feedItems.forEach((item, idx) => {
      item.addEventListener("pointerenter", () => {
        hoveredCards.mentorship = true;
        hideCursor("mentorship");
        setActiveFeed(idx);
      });
      item.addEventListener("focus", () => {
        holdCardBriefly("mentorship");
        setActiveFeed(idx);
      });
      item.addEventListener("click", () => {
        holdCardBriefly("mentorship");
        setActiveFeed(idx);
        setFeedBooked(idx, !bookedSet.has(idx), false);
      });
    });

    // Pause a card's scripted cursor only while hovered; resume looping immediately on pointerleave
    document.querySelectorAll("[data-d3-card]").forEach((cardEl) => {
      const key = cardEl.getAttribute("data-d3-card");
      if (!key) return;
      cardEl.addEventListener("pointerenter", () => {
        hoveredCards[key] = true;
        hideCursor(key);
      });
      cardEl.addEventListener("pointerleave", () => {
        hoveredCards[key] = false;
      });
      cardEl.addEventListener("pointerdown", () => {
        holdCardBriefly(key);
      });
    });

    // --- Unified 18-Second Continuous Loop (4 Staggered 6s Card Loops, +1.5s Phase Offset) ---
    // Every card repeats smoothly every 6s (Card 3 & 4 progress across 3 unique beats over 18s)
    const DURATION = 18;
    const CARD_CYCLE = 6;
    const FPS = 60;
    let isInView = false;
    let exporting = false;
    let paused = false;
    let originTime = null;
    let rafId = null;

    const evaluateTimeline = (rawSeconds, immediate = false) => {
      const nowMs = immediate ? Number.POSITIVE_INFINITY : performance.now();
      const t = ((rawSeconds % DURATION) + DURATION) % DURATION;

      // CARD 1 (Phase 0.0s, 6s continuous loop): Submit -> Unlock -> Certify -> Hold -> Reset
      if (!isCardPaused("assessments", nowMs)) {
        const lt = t % CARD_CYCLE;
        const stageEl = stages.assessments;
        const pSubmit = targetCenterInStage(stageEl, gateStep3Score);
        const pReview = targetCenterInStage(stageEl, gateStep5Score);
        const pStart = { x: pSubmit.x - 68, y: pSubmit.y + 38 };
        const pRest = { x: pReview.x + 52, y: pReview.y + 20 };

        if (lt < 0.65) {
          const p = smoothStep(lt / 0.65);
          const pos = quadCurve(pStart, { x: pStart.x + 12, y: pSubmit.y - 10 }, pSubmit, p);
          placeCursor("assessments", pos.x, pos.y, lt > 0.08, false);
          applyAssessmentStage(0, immediate);
          gateStep3Score?.classList.remove("is-pressed");
          gateStep5Score?.classList.remove("is-pressed");
        } else if (lt < 0.85) {
          placeCursor("assessments", pSubmit.x, pSubmit.y, true, true);
          gateStep3Score?.classList.add("is-pressed");
          applyAssessmentStage(0, immediate);
        } else if (lt < 1.65) {
          gateStep3Score?.classList.remove("is-pressed");
          applyAssessmentStage(1, immediate);
          const p = smoothStep((lt - 0.92) / 0.65);
          const pos = quadCurve(pSubmit, { x: pSubmit.x + 16, y: (pSubmit.y + pReview.y) * 0.5 }, pReview, p);
          placeCursor("assessments", pos.x, pos.y, true, false);
        } else if (lt < 1.88) {
          placeCursor("assessments", pReview.x, pReview.y, true, true);
          gateStep5Score?.classList.add("is-pressed");
          applyAssessmentStage(1, immediate);
        } else if (lt < 5.3) {
          gateStep5Score?.classList.remove("is-pressed");
          applyAssessmentStage(2, immediate);
          const p = easeOutCubic((lt - 1.92) / 0.55);
          const pos = {
            x: pReview.x + (pRest.x - pReview.x) * p,
            y: pReview.y + (pRest.y - pReview.y) * p
          };
          placeCursor("assessments", pos.x, pos.y, lt < 2.75, false);
        } else {
          hideCursor("assessments");
          gateStep3Score?.classList.remove("is-pressed");
          gateStep5Score?.classList.remove("is-pressed");
          applyAssessmentStage(0, immediate);
        }
      }

      // CARD 2 (Phase 1.5s, 6s continuous loop): Log Sunday -> Roll 15d / 1,350 XP / Sparkline Surge -> Reset
      if (!isCardPaused("streaks", nowMs)) {
        const lt = ((t - 1.5) % CARD_CYCLE + CARD_CYCLE) % CARD_CYCLE;
        const stageEl = stages.streaks;
        const pToday = targetCenterInStage(stageEl, todayPill);
        const pStart = { x: pToday.x - 82, y: pToday.y - 34 };
        const pRest = { x: pToday.x + 34, y: pToday.y + 24 };

        if (lt < 0.72) {
          const p = smoothStep(lt / 0.72);
          const pos = quadCurve(pStart, { x: pToday.x - 34, y: pToday.y - 44 }, pToday, p);
          placeCursor("streaks", pos.x, pos.y, lt > 0.08, false);
          todayPill?.classList.remove("is-pressing");
          applyStreakState(false, immediate);
        } else if (lt < 0.94) {
          placeCursor("streaks", pToday.x, pToday.y, true, true);
          todayPill?.classList.add("is-pressing");
          applyStreakState(false, immediate);
        } else if (lt < 5.25) {
          todayPill?.classList.remove("is-pressing");
          applyStreakState(true, immediate);
          const p = easeOutCubic((lt - 0.98) / 0.58);
          const pos = {
            x: pToday.x + (pRest.x - pToday.x) * p,
            y: pToday.y + (pRest.y - pToday.y) * p
          };
          placeCursor("streaks", pos.x, pos.y, lt < 2.0, false);
        } else {
          hideCursor("streaks");
          todayPill?.classList.remove("is-pressing");
          applyStreakState(false, immediate);
        }
      }

      // CARD 3 (Phase 3.0s, 3 x 6s endless forward 3-card fan carousel: Afrobeats -> Publishing -> Release Lab -> Afrobeats)
      if (!isCardPaused("bootcamps", nowMs)) {
        const shifted = ((t - 3.0) % DURATION + DURATION) % DURATION;
        const cycleIdx = Math.floor(shifted / CARD_CYCLE); // 0, 1, 2
        const lt = shifted % CARD_CYCLE;
        const stageEl = stages.bootcamps;
        const fanRect = targetCenterInStage(stageEl, bootcampFan, 94, -14);
        const pStart = { x: fanRect.x + 42, y: fanRect.y + 44 };
        const pRest = { x: fanRect.x + 36, y: fanRect.y + 52 };

        if (lt < 0.68) {
          const p = smoothStep(lt / 0.68);
          const pos = quadCurve(pStart, { x: fanRect.x + 28, y: fanRect.y - 18 }, fanRect, p);
          placeCursor("bootcamps", pos.x, pos.y, lt > 0.08, false);
          applyFanIndex(cycleIdx);
        } else if (lt < 0.90) {
          placeCursor("bootcamps", fanRect.x, fanRect.y, true, true);
          applyFanIndex(cycleIdx);
        } else {
          applyFanIndex(cycleIdx + 1);
          const p = easeOutCubic((lt - 0.94) / 0.55);
          const pos = {
            x: fanRect.x + (pRest.x - fanRect.x) * p,
            y: fanRect.y + (pRest.y - fanRect.y) * p
          };
          placeCursor("bootcamps", pos.x, pos.y, lt < 2.0, false);
        }
      }

      // CARD 4 (Phase 4.5s, 3 x 6s loop rotating across Mentorship & Job Board rows)
      if (!isCardPaused("mentorship", nowMs)) {
        const shifted = ((t - 4.5) % DURATION + DURATION) % DURATION;
        const cycleIdx = Math.floor(shifted / CARD_CYCLE); // 0, 1, 2
        const lt = shifted % CARD_CYCLE;
        const targetRows = [1, 0, 3]; // Royalties -> Mix Critique -> Alumni Job Board
        const rowIdx = targetRows[cycleIdx % targetRows.length];
        const prevRowIdx = targetRows[(cycleIdx + targetRows.length - 1) % targetRows.length];
        const stageEl = stages.mentorship;
        const targetItem = feedItems[rowIdx];
        const prevItem = feedItems[prevRowIdx];
        const targetPill = targetItem?.querySelector(".ui-feed-pill");
        const pFrom = targetCenterInStage(stageEl, prevItem || targetItem, 60, -8);
        const pTo = targetCenterInStage(stageEl, targetPill || targetItem);
        const pRest = { x: pTo.x + 36, y: pTo.y + 30 };

        // Clear other rows' pills so only the current beat's booking is highlighted cleanly
        feedItems.forEach((item, i) => {
          if (i !== rowIdx) {
            item.querySelector(".ui-feed-pill")?.classList.remove("is-pressed");
            if (bookedSet.has(i)) setFeedBooked(i, false, immediate);
          }
        });

        if (lt < 0.7) {
          const p = smoothStep(lt / 0.7);
          const pos = quadCurve({ x: pFrom.x - 32, y: pFrom.y - 18 }, pFrom, pTo, p);
          placeCursor("mentorship", pos.x, pos.y, lt > 0.08, false);
          setActiveFeed(p > 0.45 ? rowIdx : prevRowIdx);
          targetPill?.classList.remove("is-pressed");
          setFeedBooked(rowIdx, false, immediate);
        } else if (lt < 0.94) {
          placeCursor("mentorship", pTo.x, pTo.y, true, true);
          setActiveFeed(rowIdx);
          targetPill?.classList.add("is-pressed");
          setFeedBooked(rowIdx, false, immediate);
        } else if (lt < 5.25) {
          targetPill?.classList.remove("is-pressed");
          setActiveFeed(rowIdx);
          setFeedBooked(rowIdx, true, immediate);
          const p = easeOutCubic((lt - 0.98) / 0.58);
          const pos = {
            x: pTo.x + (pRest.x - pTo.x) * p,
            y: pTo.y + (pRest.y - pTo.y) * p
          };
          placeCursor("mentorship", pos.x, pos.y, lt < 2.1, false);
        } else {
          hideCursor("mentorship");
          targetPill?.classList.remove("is-pressed");
          setFeedBooked(rowIdx, false, immediate);
        }
      }
    };

    const tick = (now) => {
      rafId = null;
      if (exporting || paused || !isInView || prefersReduced) return;
      if (originTime === null) originTime = now;
      const elapsedSec = (now - originTime) / 1000;
      evaluateTimeline(elapsedSec, false);
      rafId = requestAnimationFrame(tick);
    };

    const startDemo = () => {
      if (prefersReduced || exporting || paused || !isInView || rafId) return;
      rafId = requestAnimationFrame(tick);
    };

    if ("IntersectionObserver" in window) {
      const featObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isInView = entry.isIntersecting;
            if (isInView) startDemo();
            else if (rafId) {
              cancelAnimationFrame(rafId);
              rafId = null;
            }
          });
        },
        { threshold: 0.08 }
      );
      featObs.observe(featureSection);
    } else {
      isInView = true;
      startDemo();
    }

    // D3Motion deterministic seek contract for freeze-testing & frame inspection
    window.d3Motion = {
      duration: DURATION,
      fps: FPS,
      ready: document.fonts ? document.fonts.ready : Promise.resolve(),
      renderAt(seconds) {
        exporting = true;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        Object.keys(hoveredCards).forEach((k) => {
          hoveredCards[k] = false;
          manualHoldUntil[k] = 0;
        });
        evaluateTimeline(seconds, true);
        return featureSection;
      },
      pause() {
        paused = true;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      resume() {
        exporting = false;
        paused = false;
        originTime = null;
        startDemo();
      }
    };
  })();

  // 7a. Meet the Tutors Showcase (Exact inspo.mp4 Vertical-Rail Progress: Scroll + Auto-Cycle + Click)
  (() => {
    const section = document.getElementById("tutors");
    const track = document.getElementById("tutorsScrollTrack");
    const stage = document.getElementById("tutorPortraitStage");
    const stageIndexEl = document.getElementById("tutorStageIndex");
    const stageNameEl = document.getElementById("tutorStageName");
    const stageRoleEl = document.getElementById("tutorStageRole");
    const steps = Array.from(document.querySelectorAll("[data-tutor-step]"));
    const slides = Array.from(document.querySelectorAll("[data-tutor-slide]"));

    if (!section || !track || !steps.length || !slides.length) return;

    const meta = [
      { name: "Sarz", role: "Music Artist" },
      { name: "Sekinat", role: "Legal Personnel" },
      { name: "Twitchpapiii", role: "Music Producer" }
    ];

    const AUTO_STEP_MS = 5500;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let activeIdx = -1;
    let currentProgress = 0;
    let isInView = false;
    let isHovered = false;
    let lastScrollTime = 0;
    let lastFrameTime = 0;
    let rafScroll = false;
    let rafAuto = null;

    const setActiveTutor = (idx, progress = 0) => {
      const clamped = ((idx % steps.length) + steps.length) % steps.length;
      currentProgress = Math.max(0, Math.min(1, progress));

      if (clamped !== activeIdx) {
        activeIdx = clamped;
        steps.forEach((step, i) => {
          const active = i === clamped;
          step.classList.toggle("is-active", active);
          if (!active) step.style.setProperty("--step-progress", "0");
          const btn = step.querySelector(".tutor-step-trigger");
          if (btn) btn.setAttribute("aria-selected", String(active));
        });
        slides.forEach((slide, i) => slide.classList.toggle("is-active", i === clamped));
        if (stage) stage.setAttribute("data-active-tutor", String(clamped));
        if (stageIndexEl) stageIndexEl.textContent = `0${clamped + 1} / 0${steps.length}`;
        if (stageNameEl) stageNameEl.textContent = meta[clamped].name;
        if (stageRoleEl) stageRoleEl.textContent = meta[clamped].role;
      }

      const activeStep = steps[clamped];
      if (activeStep) {
        activeStep.style.setProperty("--step-progress", currentProgress.toFixed(4));
      }
    };

    // Scroll-driven step switching + vertical rail progress while actively scrolling desktop track
    const syncFromScroll = () => {
      rafScroll = false;
      if (window.innerWidth <= 960) return;

      const rect = track.getBoundingClientRect();
      // Only let scroll drive the steps while user is scrolling inside the track runway
      if (rect.top > window.innerHeight * 0.45 || rect.bottom < window.innerHeight * 0.45) return;

      const scrollable = Math.max(1, rect.height - window.innerHeight * 0.78);
      const passed = -rect.top + window.innerHeight * 0.14;
      const overall = Math.max(0, Math.min(0.9999, passed / scrollable));
      const scaled = overall * steps.length;
      const idx = Math.floor(scaled);
      const localProgress = scaled - idx;

      setActiveTutor(idx, localProgress);
    };

    const onScroll = () => {
      lastScrollTime = performance.now();
      if (rafScroll) return;
      rafScroll = true;
      requestAnimationFrame(syncFromScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Smooth vertical rail fill & auto-advance when user pauses while viewing (exact inspo.mp4 behavior)
    const tickAuto = (now) => {
      rafAuto = null;
      if (!isInView || reduced) return;
      if (!lastFrameTime) lastFrameTime = now;
      const dt = Math.min(64, now - lastFrameTime);
      lastFrameTime = now;

      const scrollSettled = now - lastScrollTime > 700;
      if (!isHovered && scrollSettled) {
        currentProgress += dt / AUTO_STEP_MS;
        if (currentProgress >= 1) {
          setActiveTutor(activeIdx + 1, 0);
        } else {
          setActiveTutor(activeIdx, currentProgress);
        }
      }
      rafAuto = requestAnimationFrame(tickAuto);
    };

    const startAuto = () => {
      if (reduced || !isInView || rafAuto) return;
      lastFrameTime = 0;
      rafAuto = requestAnimationFrame(tickAuto);
    };

    section.addEventListener("pointerenter", () => { isHovered = true; });
    section.addEventListener("pointerleave", () => { isHovered = false; lastFrameTime = 0; });

    steps.forEach((step, idx) => {
      const btn = step.querySelector(".tutor-step-trigger");
      if (!btn) return;
      btn.addEventListener("click", () => {
        lastScrollTime = performance.now();
        setActiveTutor(idx, 0);
      });
    });

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isInView = entry.isIntersecting;
            if (isInView) startAuto();
            else if (rafAuto) {
              cancelAnimationFrame(rafAuto);
              rafAuto = null;
            }
          });
        },
        { threshold: 0.12 }
      );
      obs.observe(section);
    } else {
      isInView = true;
      startAuto();
    }

    setActiveTutor(0, 0.08);
  })();

  // 7b. Auto-Rotating Alumni Testimonial Stage + Manual Controls
  (() => {
    const stage = document.getElementById("alumniStage");
    const quoteBody = document.getElementById("alumniQuoteBody");
    const quoteEl = document.getElementById("alumniQuoteText");
    const attribEl = document.getElementById("alumniAttrib");
    const nameEl = document.getElementById("alumniName");
    const roleEl = document.getElementById("alumniRole");
    const portraitEl = document.getElementById("alumniPortrait");
    const counterEl = document.getElementById("alumniCounter");
    const prevBtn = document.getElementById("alumniPrevBtn");
    const nextBtn = document.getElementById("alumniNextBtn");
    const segs = Array.from(document.querySelectorAll("[data-alumni-idx]"));

    if (!stage || !quoteEl || !portraitEl) return;

    const testimonials = [
      {
        quote: "The Sarz Academy is one like no other. It is a full-on training. I learnt about the business of operation, the art of production and how we can protect our right.",
        name: "P.priime",
        role: "Music Producer, TSA Alumnus",
        img: "assets/brand/alumni-ppriime.jpg",
        alt: "P.priime, Music Producer and TSA Alumnus",
        pos: "center 32%"
      },
      {
        quote: "Learning alongside working producers and industry mentors changed how I approach releases, rights, and collaboration from day one.",
        name: "Tempoe",
        role: "Music Producer, TSA Alumnus",
        img: "assets/brand/alumni-mac-niniola.png",
        alt: "Tempoe, Music Producer and TSA Alumnus"
      },
      {
        quote: "TSA gave me structure around both my sound and the business behind every record. The mentorship and project reviews pushed my craft to a global level.",
        name: "Dunnie",
        role: "Producer & Artist, TSA Alumnus",
        img: "assets/brand/alumni-dunnie.png",
        alt: "Dunnie, Producer, Artist and TSA Alumnus"
      },
      {
        quote: "Every module ends with real work you can stand behind—assignments, final projects, and feedback from people actually shaping the music industry.",
        name: "STG",
        role: "Sound Engineer & Producer, TSA Alumnus",
        img: "assets/brand/alumni-jossie.png",
        alt: "STG, Sound Engineer, Producer and TSA Alumnus"
      }
    ];

    const AUTO_MS = 6500;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    stage.style.setProperty("--alumni-duration", `${AUTO_MS}ms`);

    let activeIdx = 0;
    let isHovered = false;
    let isFocused = false;
    let isInView = false;
    let timerId = null;
    let swapTimer = null;

    const clearAuto = () => {
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
    };

    const syncProgress = () => {
      segs.forEach((seg, i) => {
        const isCurrent = i === activeIdx;
        seg.classList.remove("is-active", "is-done");
        seg.setAttribute("aria-selected", String(isCurrent));
        if (i < activeIdx) seg.classList.add("is-done");
        if (isCurrent) {
          void seg.offsetWidth; // restart progress bar fill cleanly
          seg.classList.add("is-active");
        }
      });
    };

    const scheduleAuto = () => {
      clearAuto();
      const paused = reduced || isHovered || isFocused || !isInView;
      stage.classList.toggle("is-paused", paused);
      if (paused) return;
      timerId = setTimeout(() => showSlide(activeIdx + 1), AUTO_MS);
    };

    const showSlide = (nextIdx, immediate = false) => {
      const targetIdx = ((nextIdx % testimonials.length) + testimonials.length) % testimonials.length;
      const item = testimonials[targetIdx];
      activeIdx = targetIdx;

      if (swapTimer) {
        clearTimeout(swapTimer);
        swapTimer = null;
      }

      const applyContent = () => {
        quoteEl.textContent = item.quote;
        if (nameEl) nameEl.textContent = item.name;
        if (roleEl) roleEl.textContent = item.role;
        if (counterEl) counterEl.textContent = `0${targetIdx + 1} / 0${testimonials.length}`;
        portraitEl.src = item.img;
        portraitEl.alt = item.alt;
        portraitEl.style.objectPosition = item.pos || "center top";
      };

      if (immediate || reduced) {
        applyContent();
        quoteBody?.classList.remove("is-switching");
        attribEl?.classList.remove("is-switching");
        portraitEl.classList.remove("is-switching");
      } else {
        quoteBody?.classList.add("is-switching");
        attribEl?.classList.add("is-switching");
        portraitEl.classList.add("is-switching");
        swapTimer = setTimeout(() => {
          applyContent();
          requestAnimationFrame(() => {
            quoteBody?.classList.remove("is-switching");
            attribEl?.classList.remove("is-switching");
            portraitEl.classList.remove("is-switching");
          });
          swapTimer = null;
        }, 180);
      }

      syncProgress();
      scheduleAuto();
    };

    prevBtn?.addEventListener("click", () => showSlide(activeIdx - 1));
    nextBtn?.addEventListener("click", () => showSlide(activeIdx + 1));
    segs.forEach((seg) => {
      seg.addEventListener("click", () => {
        const idx = Number(seg.getAttribute("data-alumni-idx"));
        if (!Number.isNaN(idx)) showSlide(idx);
      });
    });

    stage.addEventListener("pointerenter", () => {
      isHovered = true;
      scheduleAuto();
    });
    stage.addEventListener("pointerleave", () => {
      isHovered = false;
      scheduleAuto();
    });
    stage.addEventListener("focusin", () => {
      isFocused = true;
      scheduleAuto();
    });
    stage.addEventListener("focusout", () => {
      isFocused = false;
      scheduleAuto();
    });

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isInView = entry.isIntersecting;
            if (isInView) syncProgress();
            scheduleAuto();
          });
        },
        { threshold: 0.2 }
      );
      obs.observe(stage);
    } else {
      isInView = true;
      syncProgress();
      scheduleAuto();
    }
  })();

  // 8. Subscription Currency Preview & Plan Selection
  const currencyMap = {
    USD: { std: "$35", merch: "$70", noteStd: "Billed annually in USD. Cancel anytime in settings.", noteMerch: "Billed annually in USD. Official TSA Merch Pack included." },
    NGN: { std: "₦56,000", merch: "₦112,000", noteStd: "Approx. NGN equivalent of $35/yr USD billing.", noteMerch: "Approx. NGN equivalent of $70/yr USD + TSA Merch." },
    GBP: { std: "£28", merch: "£56", noteStd: "Approx. GBP equivalent of $35/yr USD billing.", noteMerch: "Approx. GBP equivalent of $70/yr USD + TSA Merch." },
    EUR: { std: "€33", merch: "€65", noteStd: "Approx. EUR equivalent of $35/yr USD billing.", noteMerch: "Approx. EUR equivalent of $70/yr USD + TSA Merch." }
  };

  const priceStandard = document.getElementById("priceStandard");
  const priceMerch = document.getElementById("priceMerch");
  const noteStandard = document.getElementById("noteStandard");
  const noteMerch = document.getElementById("noteMerch");

  document.querySelectorAll(".curr-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-currency");
      const info = currencyMap[code];
      if (!info) return;
      document.querySelectorAll(".curr-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      if (priceStandard) priceStandard.textContent = info.std;
      if (priceMerch) priceMerch.textContent = info.merch;
      if (noteStandard) noteStandard.textContent = info.noteStd;
      if (noteMerch) noteMerch.textContent = info.noteMerch;
    });
  });

  document.querySelectorAll(".select-plan-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".select-plan-btn").forEach((b) => {
        const active = b === btn;
        b.setAttribute("aria-pressed", String(active));
        b.classList.toggle("is-reserved", active);
      });
    });
  });

  // 8b. Interactive FAQ Accordion (single-open smooth toggle with keyboard support)
  (() => {
    const accordion = document.querySelector("[data-faq-accordion]");
    if (!accordion) return;
    const items = Array.from(accordion.querySelectorAll(".faq-item"));

    items.forEach((item) => {
      const btn = item.querySelector(".faq-trigger");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const willOpen = !item.classList.contains("is-open");
        items.forEach((other) => {
          const open = other === item ? willOpen : false;
          other.classList.toggle("is-open", open);
          const otherBtn = other.querySelector(".faq-trigger");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", String(open));
        });
      });
    });
  })();

  // 9. Legal Pages Sticky Table of Contents Scroll-Spy
  (() => {
    const tocNav = document.querySelector("[data-legal-toc]");
    const sections = Array.from(document.querySelectorAll("[data-legal-section]"));
    if (!tocNav || !sections.length) return;

    const links = Array.from(tocNav.querySelectorAll(".legal-toc-link"));
    const setActive = (id) => {
      links.forEach((link) => {
        const active = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", active);
      });
    };

    links.forEach((link) => {
      link.addEventListener("click", () => {
        const hash = (link.getAttribute("href") || "").replace(/^#/, "");
        if (hash) setActive(hash);
      });
    });

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length) setActive(visible[0].target.id);
        },
        { rootMargin: "-110px 0px -65% 0px", threshold: 0.01 }
      );
      sections.forEach((sec) => obs.observe(sec));
    }
  })();
})();
