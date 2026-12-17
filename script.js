/**
 * NEXORA STUDIO — Editable Site Configuration
 * ------------------------------------------------------------
 * Update availability status, team portraits/descriptions,
 * MC Cola video files, Besso Sneakers project files, and
 * contact channels here without modifying application code.
 */
window.NEXORA_CONFIG = {
  availability: {
    available: true,
    statusText: "Available for select Q1/Q2 2027 collaborations",
  },

  team: {
    bassem: {
      name: "Bassem Shalby",
      label: "Founder 01",
      role: "Co-Founder — Creative & Technology",
      image: "assets/team/bassem.jpg",
      initials: "BS",
      description:
        "Co-founder working collaboratively across NEXORA STUDIO's software development, digital design, AI solutions, advertising, and media production.",
    },
    taha: {
      name: "Taha",
      label: "Founder 02",
      role: "Co-Founder — Creative & Technology",
      image: "assets/team/taha.jpg",
      initials: "T",
      description:
        "Co-founder working collaboratively across NEXORA STUDIO's software development, digital design, AI solutions, advertising, and media production.",
    },
  },

  projects: {
    mcCola: {
      /**
       * Place your original MC Cola video files in:
       * assets/projects/mc-cola/
       * and update the file paths below.
       */
      videos: [
        {
          id: "mc-cola-01",
          title: "MC Cola — Campaign Cut 01",
          subtitle: "Commercial Advertising / AI Video Production",
          src: "assets/projects/mc-cola/mc-cola-01.mp4",
          poster: "assets/projects/mc-cola/mc-cola-01-poster.jpg",
          durationLabel: "Commercial Spot",
        },
        {
          id: "mc-cola-02",
          title: "MC Cola — Campaign Cut 02",
          subtitle: "Cinematic Scenes & Visual Storytelling",
          src: "assets/projects/mc-cola/mc-cola-02.mp4",
          poster: "assets/projects/mc-cola/mc-cola-02-poster.jpg",
          durationLabel: "Brand Film",
        },
        {
          id: "mc-cola-03",
          title: "MC Cola — Campaign Cut 03",
          subtitle: "AI-Assisted Product Motion",
          src: "assets/projects/mc-cola/mc-cola-03.mp4",
          poster: "assets/projects/mc-cola/mc-cola-03-poster.jpg",
          durationLabel: "Product Cut",
        },
      ],
    },

    bissoSneakers: {
      /**
       * Place your original Besso Sneakers project files in:
       * assets/projects/besso-sneakers/
       * Only reference files actually present in that folder.
       */
      previewImage: "assets/projects/besso-sneakers/preview.jpg",
      projectUrl: "", // Optional: e.g. "assets/projects/besso-sneakers/index.html"
      mediaGallery: [
        {
          title: "Collection Showcase View",
          src: "assets/projects/besso-sneakers/screen-01.jpg",
          caption: "Organized sneaker collection presentation.",
        },
        {
          title: "Digital Shopping Experience",
          src: "assets/projects/besso-sneakers/screen-02.jpg",
          caption: "Modern e-commerce layout and product display.",
        },
      ],
    },
  },

  contact: {
    email: "hello@nexorastudio.com",
    location: "Remote / International",
    socials: [
      { label: "LinkedIn", href: "#" },
      { label: "Behance", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "GitHub", href: "#" },
    ],
  },
};


/**
 * NEXORA STUDIO — 3D Perspective Particle & Constellation Canvas
 * Subtle spatial depth with mouse parallax and theme awareness.
 */
(function () {
  var canvas = document.getElementById("hero-canvas");
  if (!canvas) return;

  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var width = 0;
  var height = 0;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var particles = [];
  var mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  var animId = null;
  var isHeroVisible = true;

  function getPalette() {
    var isLight =
      document.documentElement.getAttribute("data-theme") === "light";
    return isLight
      ? {
          node: "29, 99, 230",
          secondary: "15, 23, 42",
          lineAlpha: 0.14,
          nodeAlpha: 0.55,
        }
      : {
          node: "77, 163, 255",
          secondary: "245, 247, 251",
          lineAlpha: 0.16,
          nodeAlpha: 0.68,
        };
  }

  function createParticles() {
    var count = width < 640 ? 34 : width < 1024 ? 52 : 72;
    particles = [];
    for (var i = 0; i < count; i++) {
      particles.push({
        x: (Math.random() - 0.5) * 2.2,
        y: (Math.random() - 0.5) * 1.6,
        z: Math.random() * 1.6 + 0.35,
        vx: (Math.random() - 0.5) * 0.0009,
        vy: (Math.random() - 0.5) * 0.0009,
        vz: (Math.random() - 0.5) * 0.0006,
        size: Math.random() * 1.9 + 0.9,
        accent: i % 3 !== 0,
      });
    }
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    width = rect.width || window.innerWidth;
    height = rect.height || window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles();
    if (prefersReducedMotion) renderFrame(false);
  }

  function project(p) {
    var perspective = 1.25;
    var depth = p.z + 0.45;
    var scale = perspective / depth;
    var px = width * 0.5 + (p.x + mouse.x * 0.14) * width * 0.48 * scale;
    var py = height * 0.5 + (p.y + mouse.y * 0.14) * height * 0.52 * scale;
    return { x: px, y: py, scale: scale };
  }

  function renderFrame(animate) {
    ctx.clearRect(0, 0, width, height);
    var palette = getPalette();

    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;

    var projected = [];
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      if (animate) {
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        if (p.x > 1.2 || p.x < -1.2) p.vx *= -1;
        if (p.y > 0.95 || p.y < -0.95) p.vy *= -1;
        if (p.z > 1.95 || p.z < 0.3) p.vz *= -1;
      }

      var pt = project(p);
      projected.push({ pt: pt, p: p });
    }

    var maxDist = width < 640 ? 115 : 155;
    for (var a = 0; a < projected.length; a++) {
      for (var b = a + 1; b < projected.length; b++) {
        var dx = projected[a].pt.x - projected[b].pt.x;
        var dy = projected[a].pt.y - projected[b].pt.y;
        var dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          var alpha = (1 - dist / maxDist) * palette.lineAlpha;
          ctx.strokeStyle = "rgba(" + palette.node + ", " + alpha.toFixed(3) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(projected[a].pt.x, projected[a].pt.y);
          ctx.lineTo(projected[b].pt.x, projected[b].pt.y);
          ctx.stroke();
        }
      }
    }

    for (var k = 0; k < projected.length; k++) {
      var item = projected[k];
      var radius = Math.max(0.8, item.p.size * item.pt.scale * 0.85);
      var colorRgb = item.p.accent ? palette.node : palette.secondary;
      var nodeAlpha = Math.min(0.9, palette.nodeAlpha * item.pt.scale * 0.75);
      ctx.fillStyle = "rgba(" + colorRgb + ", " + nodeAlpha.toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(item.pt.x, item.pt.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop() {
    if (!isHeroVisible || prefersReducedMotion) {
      animId = null;
      return;
    }
    renderFrame(true);
    animId = window.requestAnimationFrame(loop);
  }

  window.addEventListener("pointermove", function (e) {
    if (prefersReducedMotion) return;
    mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(
      function (entries) {
        isHeroVisible = entries[0].isIntersecting;
        if (isHeroVisible && !animId && !prefersReducedMotion) {
          loop();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(canvas);
  }

  window.addEventListener("resize", resize);
  resize();
  if (!prefersReducedMotion) loop();
})();


/**
 * NEXORA STUDIO — Main Interactive Controller
 */
(function () {
  var config = window.NEXORA_CONFIG || {};
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     1. Theme System (Dark / Light with persistence & system detection)
     ------------------------------------------------------------------ */
  var themeToggle = document.getElementById("theme-toggle");
  var themeLabel = document.getElementById("theme-label");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeLabel) {
      themeLabel.textContent = theme === "dark" ? "Dark" : "Light";
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#050608" : "#f8f9fc");
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
    if (persist) {
      try {
        localStorage.setItem("nexora-theme", theme);
      } catch (e) {
        /* ignore storage errors */
      }
    }
  }

  applyTheme(document.documentElement.getAttribute("data-theme") || "dark", false);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  if (window.matchMedia) {
    var colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    var handleSystemTheme = function (e) {
      try {
        if (!localStorage.getItem("nexora-theme")) {
          applyTheme(e.matches ? "dark" : "light", false);
        }
      } catch (err) {
        applyTheme(e.matches ? "dark" : "light", false);
      }
    };
    if (colorSchemeQuery.addEventListener) {
      colorSchemeQuery.addEventListener("change", handleSystemTheme);
    }
  }

  /* ------------------------------------------------------------------
     2. Adaptive Mobile Navigation & Active Section Highlighting
     ------------------------------------------------------------------ */
  var mobileMenuBtn = document.getElementById("mobile-menu-btn");
  var mobileDrawer = document.getElementById("mobile-drawer");
  var mobileLinks = document.querySelectorAll(".mobile-nav-link");

  function setDrawerOpen(open) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    mobileMenuBtn.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu"
    );
    mobileDrawer.hidden = !open;
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", function () {
      var isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    });

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setDrawerOpen(false);
    });
  }

  var navLinks = document.querySelectorAll(".desktop-nav .nav-link");
  var sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && navLinks.length && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
              link.classList.toggle(
                "is-active",
                link.getAttribute("href") === "#" + id
              );
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  /* ------------------------------------------------------------------
     3. Scroll Reveal Observer (with instant reveal on anchor jumps)
     ------------------------------------------------------------------ */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal-up"));

  function revealInOrAboveViewport() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    for (var i = revealEls.length - 1; i >= 0; i--) {
      var el = revealEls[i];
      if (el.classList.contains("is-visible")) {
        revealEls.splice(i, 1);
        continue;
      }
      var rect = el.getBoundingClientRect();
      if (rect.top <= vh + 80) {
        el.classList.add("is-visible");
        revealEls.splice(i, 1);
      }
    }
  }

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var revealObs = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
    );
    revealEls.forEach(function (el) {
      revealObs.observe(el);
    });
    var scrollRaf = null;
    window.addEventListener(
      "scroll",
      function () {
        if (scrollRaf || !revealEls.length) return;
        scrollRaf = window.requestAnimationFrame(function () {
          scrollRaf = null;
          revealInOrAboveViewport();
        });
      },
      { passive: true }
    );
    window.addEventListener("hashchange", function () {
      setTimeout(revealInOrAboveViewport, 60);
    });
    revealInOrAboveViewport();
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ------------------------------------------------------------------
     4. Spotlight Hover & Subtle 3D Tilt Interactions
     ------------------------------------------------------------------ */
  document.querySelectorAll(".spotlight-card").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", e.clientX - rect.left + "px");
      card.style.setProperty("--mouse-y", e.clientY - rect.top + "px");
    });
  });

  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    var prismStage = document.getElementById("hero-prism-stage");
    var prismCore = prismStage ? prismStage.querySelector(".prism-core") : null;
    if (prismStage && prismCore) {
      prismStage.addEventListener("pointermove", function (e) {
        var r = prismStage.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        prismCore.style.transform =
          "rotateY(" + (x * 14).toFixed(2) + "deg) rotateX(" + (-y * 14).toFixed(2) + "deg)";
      });
      prismStage.addEventListener("pointerleave", function () {
        prismCore.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }

    document.querySelectorAll(".tilt-card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          "perspective(900px) rotateY(" +
          (x * 5).toFixed(2) +
          "deg) rotateX(" +
          (-y * 5).toFixed(2) +
          "deg) translateY(-3px)";
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------
     5. Hydrate Editable Configuration (Availability, Team, Contact)
     ------------------------------------------------------------------ */
  if (config.availability) {
    var availPill = document.getElementById("availability-pill");
    var availText = document.getElementById("availability-text");
    if (availPill) {
      availPill.setAttribute(
        "data-available",
        String(config.availability.available !== false)
      );
    }
    if (availText && config.availability.statusText) {
      availText.textContent = config.availability.statusText;
    }
  }

  function hydrateFounder(key) {
    var founder = config.team && config.team[key];
    if (!founder) return;

    document.querySelectorAll('[data-founder-desc="' + key + '"]').forEach(function (el) {
      if (founder.description) el.textContent = founder.description;
    });
    document.querySelectorAll('[data-founder-role="' + key + '"]').forEach(function (el) {
      if (founder.role) el.textContent = founder.role;
    });

    if (founder.image) {
      document.querySelectorAll('[data-avatar="' + key + '"]').forEach(function (frame) {
        var img = frame.querySelector(".avatar-img");
        var monogram = frame.querySelector(".avatar-monogram");
        if (!img) return;
        img.addEventListener("load", function () {
          img.hidden = false;
          if (monogram) monogram.hidden = true;
        });
        img.addEventListener("error", function () {
          img.hidden = true;
          if (monogram) monogram.hidden = false;
        });
        img.src = founder.image;
      });
    }
  }

  hydrateFounder("bassem");
  hydrateFounder("taha");

  if (config.contact) {
    var emailLink = document.getElementById("contact-email-link");
    var copyBtn = document.getElementById("copy-email-btn");
    var socialsContainer = document.getElementById("contact-socials");

    if (emailLink && config.contact.email) {
      emailLink.textContent = config.contact.email;
      emailLink.href = "mailto:" + config.contact.email;
    }

    if (copyBtn && config.contact.email) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(config.contact.email).then(function () {
            copyBtn.textContent = "Copied";
            setTimeout(function () {
              copyBtn.textContent = "Copy";
            }, 1800);
          });
        }
      });
    }

    if (socialsContainer && Array.isArray(config.contact.socials)) {
      socialsContainer.innerHTML = "";
      config.contact.socials.forEach(function (item) {
        var a = document.createElement("a");
        a.className = "social-chip";
        a.href = item.href || "#";
        a.textContent = item.label;
        if (item.href && item.href !== "#") {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        socialsContainer.appendChild(a);
      });
    }
  }

  var footerYear = document.getElementById("footer-year");
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------
     6. Project 01 — MC Cola Custom Multi-Video Player
     ------------------------------------------------------------------ */
  var videoStage = document.getElementById("mc-video-stage");
  var videoEl = document.getElementById("mc-video");
  var fallbackBox = document.getElementById("mc-video-fallback");
  var fallbackTitle = document.getElementById("mc-fallback-title");
  var playlistEl = document.getElementById("mc-video-playlist");

  var playBtn = document.getElementById("mc-play-btn");
  var stagePlayBtn = document.getElementById("mc-stage-play");
  var muteBtn = document.getElementById("mc-mute-btn");
  var volumeSlider = document.getElementById("mc-volume");
  var progressWrap = document.getElementById("mc-progress-wrap");
  var progressFill = document.getElementById("mc-progress-fill");
  var progressBuffer = document.getElementById("mc-progress-buffer");
  var timeReadout = document.getElementById("mc-time-readout");
  var speedBtn = document.getElementById("mc-speed-btn");
  var fullscreenBtn = document.getElementById("mc-fullscreen-btn");
  var localInputA = document.getElementById("mc-local-video-input");
  var localInputB = document.getElementById("mc-local-video-add");

  var mcVideos =
    (config.projects &&
      config.projects.mcCola &&
      Array.isArray(config.projects.mcCola.videos) &&
      config.projects.mcCola.videos.slice()) ||
    [];
  var activeVideoIndex = 0;
  var speeds = [1, 1.25, 1.5, 0.75];
  var speedIdx = 0;

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return "00:00";
    var mins = Math.floor(sec / 60);
    var secs = Math.floor(sec % 60);
    return (
      String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0")
    );
  }

  function syncPlayState() {
    if (!videoEl || !videoStage || !playBtn) return;
    var playing = !videoEl.paused && !videoEl.ended;
    videoStage.classList.toggle("is-playing", playing);
    var iconPlay = playBtn.querySelector(".icon-play");
    var iconPause = playBtn.querySelector(".icon-pause");
    if (iconPlay) iconPlay.hidden = playing;
    if (iconPause) iconPause.hidden = !playing;
    playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
  }

  function syncMuteState() {
    if (!videoEl || !muteBtn) return;
    var muted = videoEl.muted || videoEl.volume === 0;
    var iconVol = muteBtn.querySelector(".icon-vol");
    var iconMuted = muteBtn.querySelector(".icon-muted");
    if (iconVol) iconVol.hidden = muted;
    if (iconMuted) iconMuted.hidden = !muted;
  }

  function showFallback(show, title) {
    if (!fallbackBox || !videoStage) return;
    fallbackBox.hidden = !show;
    videoStage.classList.toggle("has-fallback", show);
    if (fallbackTitle && title) fallbackTitle.textContent = title;
  }

  function renderPlaylist() {
    if (!playlistEl) return;
    playlistEl.innerHTML = "";
    mcVideos.forEach(function (item, index) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "playlist-item" + (index === activeVideoIndex ? " is-active" : "");
      btn.setAttribute("role", "listitem");

      var top = document.createElement("div");
      top.className = "playlist-item-top";
      top.innerHTML =
        "<span>Cut " +
        String(index + 1).padStart(2, "0") +
        "</span><span>" +
        (item.durationLabel || "Video") +
        "</span>";

      var title = document.createElement("strong");
      title.className = "playlist-item-title";
      title.textContent = item.title;

      var sub = document.createElement("span");
      sub.className = "playlist-item-sub";
      sub.textContent = item.subtitle || "MC Cola campaign reel";

      btn.appendChild(top);
      btn.appendChild(title);
      btn.appendChild(sub);

      btn.addEventListener("click", function () {
        loadVideo(index, true);
      });
      playlistEl.appendChild(btn);
    });
  }

  function loadVideo(index, autoplay) {
    if (!videoEl || !mcVideos[index]) return;
    activeVideoIndex = index;
    var item = mcVideos[index];

    if (progressFill) progressFill.style.width = "0%";
    if (progressBuffer) progressBuffer.style.width = "0%";
    if (timeReadout) timeReadout.textContent = "00:00 / 00:00";

    showFallback(false, item.title);
    videoEl.src = item.src;
    if (item.poster) {
      videoEl.poster = item.poster;
    } else {
      videoEl.removeAttribute("poster");
    }
    videoEl.load();
    renderPlaylist();

    if (autoplay) {
      var playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () {
          /* autoplay may be blocked if not user-ready */
        });
      }
    }
    syncPlayState();
  }

  function togglePlay() {
    if (!videoEl || !videoStage || videoStage.classList.contains("has-fallback")) return;
    if (videoEl.paused || videoEl.ended) {
      videoEl.play().catch(function () {});
    } else {
      videoEl.pause();
    }
  }

  if (videoEl) {
    videoEl.addEventListener("error", function () {
      var item = mcVideos[activeVideoIndex];
      showFallback(true, item ? item.title : "MC Cola Video");
      syncPlayState();
    });

    videoEl.addEventListener("loadedmetadata", function () {
      showFallback(false);
      if (timeReadout) {
        timeReadout.textContent = "00:00 / " + formatTime(videoEl.duration);
      }
    });

    videoEl.addEventListener("timeupdate", function () {
      if (!videoEl.duration) return;
      var pct = (videoEl.currentTime / videoEl.duration) * 100;
      if (progressFill) progressFill.style.width = pct.toFixed(2) + "%";
      if (progressWrap) progressWrap.setAttribute("aria-valuenow", String(Math.round(pct)));
      if (timeReadout) {
        timeReadout.textContent =
          formatTime(videoEl.currentTime) + " / " + formatTime(videoEl.duration);
      }
    });

    videoEl.addEventListener("progress", function () {
      if (!videoEl.duration || !videoEl.buffered.length || !progressBuffer) return;
      var bufferedEnd = videoEl.buffered.end(videoEl.buffered.length - 1);
      var pct = Math.min(100, (bufferedEnd / videoEl.duration) * 100);
      progressBuffer.style.width = pct.toFixed(2) + "%";
    });

    videoEl.addEventListener("play", syncPlayState);
    videoEl.addEventListener("pause", syncPlayState);
    videoEl.addEventListener("ended", syncPlayState);
    videoEl.addEventListener("click", togglePlay);
  }

  if (playBtn) playBtn.addEventListener("click", togglePlay);
  if (stagePlayBtn) stagePlayBtn.addEventListener("click", togglePlay);

  if (muteBtn && videoEl) {
    muteBtn.addEventListener("click", function () {
      videoEl.muted = !videoEl.muted;
      syncMuteState();
    });
  }

  if (volumeSlider && videoEl) {
    volumeSlider.addEventListener("input", function () {
      videoEl.volume = Number(volumeSlider.value);
      videoEl.muted = videoEl.volume === 0;
      syncMuteState();
    });
  }

  if (progressWrap && videoEl) {
    var seekTo = function (clientX) {
      if (!videoEl.duration) return;
      var rect = progressWrap.getBoundingClientRect();
      var ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      videoEl.currentTime = ratio * videoEl.duration;
    };
    progressWrap.addEventListener("click", function (e) {
      seekTo(e.clientX);
    });
    progressWrap.addEventListener("keydown", function (e) {
      if (!videoEl.duration) return;
      if (e.key === "ArrowRight") videoEl.currentTime = Math.min(videoEl.duration, videoEl.currentTime + 5);
      if (e.key === "ArrowLeft") videoEl.currentTime = Math.max(0, videoEl.currentTime - 5);
    });
  }

  if (speedBtn && videoEl) {
    speedBtn.addEventListener("click", function () {
      speedIdx = (speedIdx + 1) % speeds.length;
      videoEl.playbackRate = speeds[speedIdx];
      speedBtn.textContent = speeds[speedIdx] + "x";
    });
  }

  if (fullscreenBtn && videoStage) {
    fullscreenBtn.addEventListener("click", function () {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else if (videoStage.requestFullscreen) {
        videoStage.requestFullscreen();
      }
    });
  }

  function handleLocalFiles(files) {
    if (!files || !files.length) return;
    var addedStartIndex = mcVideos.length;
    for (var i = 0; i < files.length; i++) {
      var file = files[i];
      var objectUrl = URL.createObjectURL(file);
      mcVideos.push({
        id: "local-" + Date.now() + "-" + i,
        title: file.name.replace(/\.[^/.]+$/, ""),
        subtitle: "Local Preview File",
        src: objectUrl,
        durationLabel: "Local Video",
      });
    }
    loadVideo(addedStartIndex, true);
  }

  if (localInputA) {
    localInputA.addEventListener("change", function (e) {
      handleLocalFiles(e.target.files);
    });
  }
  if (localInputB) {
    localInputB.addEventListener("change", function (e) {
      handleLocalFiles(e.target.files);
    });
  }

  if (mcVideos.length) {
    loadVideo(0, false);
  }

  /* ------------------------------------------------------------------
     7. Project 02 — Besso Sneakers Expandable Details & Asset Loader
     ------------------------------------------------------------------ */
  var bissoExpandBtn = document.getElementById("bisso-expand-btn");
  var bissoDetailsPanel = document.getElementById("bisso-details-panel");
  var bissoLiveLink = document.getElementById("bisso-live-link");
  var bissoPreviewImg = document.getElementById("bisso-preview-img");
  var bissoPlaceholder = document.getElementById("bisso-preview-placeholder");
  var bissoGallery = document.getElementById("bisso-gallery");

  var bissoCfg = config.projects && config.projects.bissoSneakers;
  if (bissoCfg) {
    if (bissoCfg.projectUrl && bissoLiveLink) {
      bissoLiveLink.href = bissoCfg.projectUrl;
      bissoLiveLink.hidden = false;
    }

    if (bissoCfg.previewImage && bissoPreviewImg && bissoPlaceholder) {
      bissoPreviewImg.addEventListener("load", function () {
        bissoPreviewImg.hidden = false;
        bissoPlaceholder.hidden = true;
      });
      bissoPreviewImg.addEventListener("error", function () {
        bissoPreviewImg.hidden = true;
        bissoPlaceholder.hidden = false;
      });
      bissoPreviewImg.src = bissoCfg.previewImage;
    }

    if (bissoGallery && Array.isArray(bissoCfg.mediaGallery)) {
      bissoGallery.innerHTML = "";
      bissoCfg.mediaGallery.forEach(function (entry) {
        var card = document.createElement("figure");
        card.className = "bisso-gallery-card";
        card.style.margin = "0";

        var media = document.createElement("div");
        media.className = "bisso-gallery-media";

        var img = document.createElement("img");
        img.alt = entry.title || "Besso Sneakers preview";
        img.hidden = true;

        var emptyLabel = document.createElement("span");
        emptyLabel.innerHTML =
          "Drop image at <code>" + (entry.src || "assets/projects/besso-sneakers/") + "</code>";

        img.addEventListener("load", function () {
          img.hidden = false;
          emptyLabel.hidden = true;
        });
        img.addEventListener("error", function () {
          img.hidden = true;
          emptyLabel.hidden = false;
        });

        if (entry.src) img.src = entry.src;

        media.appendChild(img);
        media.appendChild(emptyLabel);

        var caption = document.createElement("figcaption");
        caption.className = "bisso-gallery-caption";
        caption.innerHTML =
          "<strong>" +
          (entry.title || "Project Screen") +
          "</strong><span>" +
          (entry.caption || "") +
          "</span>";

        card.appendChild(media);
        card.appendChild(caption);
        bissoGallery.appendChild(card);
      });
    }
  }

  if (bissoExpandBtn && bissoDetailsPanel) {
    bissoExpandBtn.addEventListener("click", function () {
      var expanded = bissoExpandBtn.getAttribute("aria-expanded") === "true";
      bissoExpandBtn.setAttribute("aria-expanded", String(!expanded));
      bissoDetailsPanel.hidden = expanded;
      var labelSpan = bissoExpandBtn.querySelector("span");
      if (labelSpan) {
        labelSpan.textContent = expanded ? "View Project Details" : "Hide Project Details";
      }
    });
  }

  /* ------------------------------------------------------------------
     8. Contact Form Validation & Submission Feedback
     ------------------------------------------------------------------ */
  var contactForm = document.getElementById("contact-form");
  var formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("contact-name").value.trim();
      var email = document.getElementById("contact-email").value.trim();
      var service = document.getElementById("contact-service").value;
      var message = document.getElementById("contact-message").value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "Please complete all required fields.";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        return;
      }

      var targetEmail =
        (config.contact && config.contact.email) || "hello@nexorastudio.com";
      var subject = encodeURIComponent(
        "[NEXORA STUDIO] Inquiry from " + name + " — " + service
      );
      var body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\nFocus: " + service + "\n\n" + message
      );

      formStatus.textContent =
        "Inquiry prepared for " + targetEmail + ". Opening your mail client...";
      window.location.href = "mailto:" + targetEmail + "?subject=" + subject + "&body=" + body;
    });
  }
})();
