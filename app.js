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

  // 3. Interactive Product UI Mockups (Assessments, Streaks & Fanned Bootcamps)
  const assessMockup = document.getElementById("assessMockup");
  const gateStep3 = document.getElementById("gateStep3");
  const gateStep5 = document.getElementById("gateStep5");
  const gateStep3Score = document.getElementById("gateStep3Score");
  const gateStep5Score = document.getElementById("gateStep5Score");
  const gateProgressLabel = document.getElementById("gateProgressLabel");
  const wbBadgeCount = document.getElementById("wbBadgeCount");
  let gateStage = 0;

  const advanceAssessment = () => {
    gateStage = (gateStage + 1) % 3;
    if (gateStage === 1) {
      if (gateStep3) {
        gateStep3.classList.remove("is-focus");
        gateStep3.classList.add("is-done");
      }
      if (gateStep3Score) {
        gateStep3Score.textContent = "96%";
        gateStep3Score.className = "ui-row-val";
      }
      if (gateStep5) {
        gateStep5.classList.remove("is-faded");
        gateStep5.classList.add("is-focus");
      }
      if (gateStep5Score) {
        gateStep5Score.textContent = "Review";
        gateStep5Score.className = "ui-row-badge";
      }
      if (gateProgressLabel) gateProgressLabel.textContent = "4 / 5 passed";
    } else if (gateStage === 2) {
      if (gateStep5) {
        gateStep5.classList.remove("is-focus");
        gateStep5.classList.add("is-done");
      }
      if (gateStep5Score) {
        gateStep5Score.textContent = "Certified ✓";
        gateStep5Score.className = "ui-row-val";
      }
      if (gateProgressLabel) gateProgressLabel.textContent = "5 / 5 certified";
      if (wbBadgeCount) wbBadgeCount.textContent = "4 / 4";
    } else {
      if (gateStep3) {
        gateStep3.classList.remove("is-done");
        gateStep3.classList.add("is-focus");
      }
      if (gateStep3Score) {
        gateStep3Score.textContent = "Submit";
        gateStep3Score.className = "ui-row-badge";
      }
      if (gateStep5) {
        gateStep5.classList.remove("is-done", "is-focus");
        gateStep5.classList.add("is-faded");
      }
      if (gateStep5Score) {
        gateStep5Score.textContent = "Locked";
        gateStep5Score.className = "ui-row-val";
      }
      if (gateProgressLabel) gateProgressLabel.textContent = "2 / 5 passed";
      if (wbBadgeCount) wbBadgeCount.textContent = "3 / 4";
    }
  };

  if (assessMockup) {
    assessMockup.addEventListener("click", advanceAssessment);
    assessMockup.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); advanceAssessment(); }
    });
  }

  // Interactive Peeking Mobile Streak Screen
  const streakMockup = document.getElementById("streakMockup");
  const wbStreakDays = document.getElementById("wbStreakDays");
  const wbXpPoints = document.getElementById("wbXpPoints");
  const todayPill = document.getElementById("todayPill");
  let streakLogged = false;

  const toggleStreakLog = () => {
    streakLogged = !streakLogged;
    if (wbStreakDays) wbStreakDays.textContent = streakLogged ? "15" : "14";
    if (wbXpPoints) wbXpPoints.textContent = streakLogged ? "1,350" : "1,250";
    if (todayPill) todayPill.classList.toggle("is-hit", streakLogged);
  };

  if (streakMockup) {
    streakMockup.addEventListener("click", toggleStreakLog);
    streakMockup.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleStreakLog(); }
    });
  }

  // Interactive Fanned Bootcamp Cards
  const bootcampFan = document.getElementById("bootcampFan");
  const fanFrontTag = document.getElementById("fanFrontTag");
  const fanFrontSub = document.getElementById("fanFrontSub");
  const fanFrontTitle = document.getElementById("fanFrontTitle");
  const fanFrontFoot = document.getElementById("fanFrontFoot");
  const fanModes = [
    { tag: "TSA COHORT", sub: "Production & Mix", title: "Afrobeats", foot: "Online & partner cohorts" },
    { tag: "WORKSHOP", sub: "Music Business", title: "Publishing", foot: "Contracts & split sheets" },
    { tag: "INTENSIVE", sub: "Artist Rollout", title: "Release Lab", foot: "Demo to global launch" }
  ];
  let fanIdx = 0;
  const cycleBootcampFan = () => {
    fanIdx = (fanIdx + 1) % fanModes.length;
    const m = fanModes[fanIdx];
    if (fanFrontTag) fanFrontTag.textContent = m.tag;
    if (fanFrontSub) fanFrontSub.textContent = m.sub;
    if (fanFrontTitle) fanFrontTitle.textContent = m.title;
    if (fanFrontFoot) fanFrontFoot.textContent = m.foot;
  };
  if (bootcampFan) {
    bootcampFan.addEventListener("click", cycleBootcampFan);
    bootcampFan.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cycleBootcampFan(); }
    });
  }

  // 8. Subscription Currency Preview & Plan Checkout Selection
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

  const enrollHeadline = document.getElementById("enrollHeadline");
  const enrollForm = document.getElementById("enrollForm");
  const enrollTrackSelect = document.getElementById("enrollTrack");
  const enrollEmail = document.getElementById("enrollEmail");
  const enrollFeedback = document.getElementById("enrollFeedback");
  let chosenPlan = "TSA Platform Access ($35/yr)";

  document.querySelectorAll(".select-plan-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      chosenPlan = btn.getAttribute("data-select-plan") || chosenPlan;
      if (enrollHeadline) enrollHeadline.textContent = `Start with ${chosenPlan}`;
      document.getElementById("enrollmentPanel")?.scrollIntoView({ behavior: "smooth", block: "center" });
      enrollEmail?.focus();
    });
  });

  if (enrollForm && enrollEmail && enrollFeedback) {
    enrollForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = enrollEmail.value.trim();
      const track = enrollTrackSelect ? enrollTrackSelect.value : "Music Production & Sound Engineering";
      if (!email || !email.includes("@")) {
        enrollFeedback.textContent = "Enter a valid email address to continue to TSA checkout.";
        return;
      }
      enrollFeedback.textContent = `Ready for ${email}: ${chosenPlan} starting with ${track}. (Demo checkout — connect your payment endpoint to activate live billing.)`;
      enrollEmail.value = "";
    });
  }
})();
