(() => {
  'use strict';

  /* ==========================================================================
     1. DADOS REAIS DO FAQ | G.R.E.S. UNIÃO DE SEPETIBA
     ========================================================================== */
  const FAQ_ITEMS = [
    {
      q: 'Como faço para desfilar pela União de Sepetiba?',
      a: 'Fale com a nossa secretaria pelo Instagram oficial ou compareça a um de nossos eventos. Nossa equipe orienta você sobre as vagas, as alas disponíveis e os próximos passos para entrar na avenida conosco.'
    },
    {
      q: 'Como posso me tornar sócio da escola?',
      a: 'Preencha o formulário de pré-cadastro aqui no site para gerar seu código único de associado. Depois, você tem até 10 dias úteis para comparecer à secretaria da escola com o comprovante, validar seu cadastro e realizar o pagamento da inscrição. Passado esse prazo, o código é inativado automaticamente.'
    },
    {
      q: 'A União de Sepetiba possui quadra própria?',
      a: 'Ainda não. Hoje, realizamos nossos ensaios e eventos no Clube Recôncavo de Sepetiba, um grande parceiro da nossa agremiação.'
    },
    {
      q: 'Quando acontecem os ensaios?',
      a: 'Como somos uma escola independente e nossos eventos são viabilizados com recursos próprios, ainda não temos um calendário fixo. Todas as datas de ensaios e encontros são divulgadas com antecedência no nosso Instagram oficial e aqui no site.'
    },
    {
      q: 'Os ensaios são gratuitos?',
      a: 'Sim. Todos os ensaios da União de Sepetiba são gratuitos e, quando divulgados como abertos ao público, qualquer pessoa pode participar ou vir prestigiar.'
    },
    {
      q: 'Posso desfilar mesmo sem experiência em Carnaval?',
      a: 'Com certeza! Não é preciso ter experiência anterior. A União de Sepetiba recebe de braços abertos novos componentes e acompanha de perto quem vai viver a emoção da avenida pela primeira vez.'
    },
    {
      q: 'A escola aceita crianças e adolescentes?',
      a: 'Sim. Crianças e adolescentes podem participar dos ensaios e eventos internos, desde que estejam acompanhados pelos pais ou responsáveis legais. No momento, por determinação judicial aplicável às escolas dos grupos inferiores, a União de Sepetiba não leva crianças para os desfiles oficiais.'
    },
    {
      q: 'Como faço para comprar uma fantasia?',
      a: 'No momento, a União de Sepetiba não vende fantasias diretamente. Se você quiser desfilar, fale com a secretaria da escola para receber todas as orientações sobre a ala desejada e a disponibilidade de fantasias.'
    },
    {
      q: 'Como contratar a União de Sepetiba para eventos?',
      a: 'Nossa escola pode ser contratada para shows e apresentações culturais. Para saber mais sobre datas, valores e formatos, peça o contato da presidência pelo nosso Instagram oficial.'
    },
    {
      q: 'A União de Sepetiba realiza eventos durante o ano?',
      a: 'Sim. Além da preparação para o Carnaval, promovemos eventos ao longo do ano de acordo com o planejamento e as possibilidades da escola. Toda a programação é anunciada nos nossos canais oficiais.'
    },
    {
      q: 'A escola desenvolve projetos sociais?',
      a: 'Sim. A União de Sepetiba também atua em parceria com o Instituto Ubuntu de Direitos Humanos, Cidadania e Justiça Social, apoiando iniciativas nas áreas social, cultural, educacional e de promoção da cidadania.'
    },
    {
      q: 'Como posso apoiar a União de Sepetiba?',
      a: 'Você pode fortalecer a nossa escola tornando-se sócio, participando dos eventos, divulgando o nosso trabalho ou firmando parcerias e patrocínios. Se quiser colaborar, chama a gente no Instagram oficial.'
    },
    {
      q: 'Preciso morar em Sepetiba para participar da escola?',
      a: 'Não precisa. A União de Sepetiba acolhe componentes, sócios e apoiadores de qualquer bairro ou cidade. O que conta mesmo é o carinho pelo Carnaval e a vontade de fazer parte da nossa comunidade.'
    },
    {
      q: 'Onde acompanho as novidades da escola?',
      a: 'Todas as novidades, datas de ensaios, eventos, enredos e comunicados oficiais saem aqui no site e no nosso perfil oficial no Instagram.'
    },
    {
      q: 'Como entro em contato com a União de Sepetiba?',
      a: 'Hoje, o nosso principal canal de atendimento é o Instagram oficial. Por lá, nossa equipe tira dúvidas, passa informações e orienta quem quer se aproximar da escola.'
    },
    {
      q: 'Onde encontro informações sobre os enredos e desfiles da União de Sepetiba?',
      a: 'Todo o histórico da escola, além de enredos, sambas, notícias e comunicados oficiais, está reunido aqui no site, sempre atualizado com as novidades da agremiação.'
    }
  ];

  /* ==========================================================================
     2. HEADER & MENU MOBILE ACESSÍVEL
     ========================================================================== */
  const header = document.querySelector('[data-header]');
  const headerCta = document.querySelector('[data-header-cta]');
  const heroSection = document.querySelector('[data-hero]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');

  function syncHeaderScroll() {
    if (!header) return;
    const hasBackdrop = window.scrollY > 12;
    const threshold = heroSection ? Math.max(120, heroSection.offsetHeight * 0.55) : 160;
    const pastHero = window.scrollY > threshold;
    header.classList.toggle('has-backdrop', hasBackdrop);
    header.classList.toggle('is-scrolled', pastHero);
    if (headerCta) {
      headerCta.setAttribute('aria-hidden', String(!pastHero));
      headerCta.tabIndex = pastHero ? 0 : -1;
    }
  }
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });
  window.addEventListener('resize', syncHeaderScroll, { passive: true });
  syncHeaderScroll();

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    mobileDrawer.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const next = menuToggle.getAttribute('aria-expanded') !== 'true';
      setDrawerOpen(next);
    });

    mobileDrawer.querySelectorAll('[data-drawer-link]').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('click', (e) => {
      if (
        menuToggle.getAttribute('aria-expanded') === 'true' &&
        header &&
        !header.contains(e.target)
      ) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ==========================================================================
     3. CONTROLADOR ÚNICO DE MOVIMENTO DO HERO (VÍDEO + PARALLAX + PARTÍCULAS)
     ========================================================================== */
  const hero = document.querySelector('[data-hero]');
  const canvas = document.querySelector('[data-particles]');
  const heroVideo = document.querySelector('[data-hero-video]');
  const parallaxLayers = Array.from(document.querySelectorAll('[data-parallax]'));
  const motionToggle = document.querySelector('[data-motion-toggle]');
  const motionLabel = document.querySelector('[data-motion-label]');

  const params = new URLSearchParams(window.location.search);
  const forcedReduce = params.get('reduce') === '1';
  const reduceMedia = window.matchMedia('(prefers-reduced-motion: reduce)');

  const motionState = {
    osReduced: forcedReduce || reduceMedia.matches,
    userPaused: false,
    heroVisible: true,
    tabHidden: document.hidden,
    rafId: null,
    pointerX: 0,
    pointerY: 0,
    smoothX: 0,
    smoothY: 0
  };

  function shouldAnimate() {
    return !motionState.osReduced && !motionState.userPaused && motionState.heroVisible && !motionState.tabHidden;
  }

  // Vídeo: exibir imediatamente quando já estiver pronto/tocando; manter poster como fallback
  if (heroVideo) {
    const markVideoReady = () => {
      if (heroVideo.readyState >= 2) {
        heroVideo.classList.add('is-playing');
      }
    };
    heroVideo.addEventListener('loadeddata', markVideoReady);
    heroVideo.addEventListener('canplay', markVideoReady);
    heroVideo.addEventListener('playing', markVideoReady);
    heroVideo.addEventListener('error', () => {
      heroVideo.classList.remove('is-playing');
    });
    markVideoReady();
  }

  // Partículas em Canvas 2D: chuva de prata e luzes de avenida em branco e turquesa do escudo
  let ctx = null;
  let width = 0;
  let height = 0;
  let particles = [];
  const COLORS = [
    'rgba(255, 255, 255, 0.82)',
    'rgba(210, 220, 242, 0.65)',
    'rgba(40, 194, 209, 0.72)',
    'rgba(91, 224, 236, 0.58)'
  ];

  function createSeededRandom(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function resizeCanvas() {
    if (!canvas || !hero) return;
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const count = width < 640 ? 40 : 84;
    const rand = createSeededRandom(20240202);
    particles = Array.from({ length: count }, () => ({
      x: rand() * width,
      y: rand() * height,
      r: 1.0 + rand() * 3.2,
      vx: (rand() - 0.5) * 0.35,
      vy: -0.18 - rand() * 0.42,
      color: COLORS[Math.floor(rand() * COLORS.length)],
      phase: rand() * Math.PI * 2,
      sparkle: rand() > 0.65
    }));
  }

  function drawParticles(stepTime, advance) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (advance) {
        p.x += p.vx + Math.sin(stepTime * 0.0012 + p.phase) * 0.2;
        p.y += p.vy;
        if (p.y < -16) {
          p.y = height + 16;
          p.x = (p.x + width) % width;
        }
        if (p.x < -16) p.x = width + 16;
        if (p.x > width + 16) p.x = -16;
      }

      const pulse = p.sparkle ? 0.6 + 0.4 * Math.sin(stepTime * 0.003 + p.phase) : 1;
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      if (p.sparkle && p.r > 2) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(40, 194, 209, 0.14)';
        ctx.fill();
      }
      ctx.restore();
    }

    // Conexões sutis entre partículas próximas (mesma estética da referência MA TEAM)
    const linkDist = width < 640 ? 90 : 125;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < linkDist) {
          const alpha = (1 - dist / linkDist) * 0.14;
          ctx.strokeStyle = `rgba(40, 194, 209, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function applyParallax(reset) {
    if (reset) {
      parallaxLayers.forEach((el) => {
        el.style.transform = 'none';
      });
      return;
    }

    const scrollY = Math.min(window.scrollY, height || 900);
    motionState.smoothX += (motionState.pointerX - motionState.smoothX) * 0.06;
    motionState.smoothY += (motionState.pointerY - motionState.smoothY) * 0.06;

    parallaxLayers.forEach((el) => {
      const factor = parseFloat(el.dataset.parallax || '0.15');
      const offsetY = scrollY * factor + motionState.smoothY * factor * 24;
      const offsetX = motionState.smoothX * factor * 28;
      el.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0)`;
    });
  }

  function tick(now) {
    if (!shouldAnimate()) {
      motionState.rafId = null;
      return;
    }
    drawParticles(now, true);
    applyParallax(false);
    motionState.rafId = window.requestAnimationFrame(tick);
  }

  function syncMotionEngine() {
    const active = shouldAnimate();
    if (hero) {
      hero.classList.toggle('motion-paused', !active);
    }

    if (heroVideo) {
      if (active) {
        heroVideo.play().catch(() => {});
      } else {
        heroVideo.pause();
      }
    }

    if (motionToggle && motionLabel) {
      const paused = motionState.userPaused || motionState.osReduced;
      motionToggle.setAttribute('aria-pressed', String(paused));
      motionLabel.textContent = paused ? 'Retomar fundo animado' : 'Pausar fundo animado';
      const iconPause = motionToggle.querySelector('.icon-pause');
      const iconPlay = motionToggle.querySelector('.icon-play');
      if (iconPause && iconPlay) {
        iconPause.hidden = paused;
        iconPlay.hidden = !paused;
      }
    }

    if (active) {
      if (motionState.rafId === null) {
        motionState.rafId = window.requestAnimationFrame(tick);
      }
    } else {
      if (motionState.rafId !== null) {
        window.cancelAnimationFrame(motionState.rafId);
        motionState.rafId = null;
      }
      applyParallax(true);
      drawParticles(0, false); // 1 frame estático legível
    }
  }

  if (hero) {
    resizeCanvas();
    window.addEventListener('resize', () => {
      resizeCanvas();
      drawParticles(0, false);
    });

    hero.addEventListener('pointermove', (e) => {
      if (!shouldAnimate()) return;
      const rect = hero.getBoundingClientRect();
      motionState.pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      motionState.pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        motionState.heroVisible = entry.isIntersecting;
        syncMotionEngine();
      }).observe(hero);
    }

    document.addEventListener('visibilitychange', () => {
      motionState.tabHidden = document.hidden;
      syncMotionEngine();
    });

    reduceMedia.addEventListener('change', (e) => {
      motionState.osReduced = forcedReduce || e.matches;
      syncMotionEngine();
    });

    if (motionToggle) {
      motionToggle.addEventListener('click', () => {
        if (motionState.osReduced) {
          motionState.osReduced = false;
          motionState.userPaused = false;
        } else {
          motionState.userPaused = !motionState.userPaused;
        }
        syncMotionEngine();
      });
    }

    drawParticles(0, false);
    syncMotionEngine();
  }

  /* ==========================================================================
     4. CARROSSEL DA CORTE REAL (ROLAGEM AUTOMÁTICA CONTÍNUA + BOTÕES + TECLADO)
     ========================================================================== */
  const track = document.querySelector('[data-carousel-track]');
  const btnPrev = document.querySelector('[data-carousel-prev]');
  const btnNext = document.querySelector('[data-carousel-next]');
  const btnCarouselPause = document.querySelector('[data-carousel-pause]');

  if (track && btnPrev && btnNext) {
    // Clonar os 5 cartões originais uma vez para permitir loop infinito contínuo sem salto
    const originals = Array.from(track.children);
    originals.forEach((card) => {
      const clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });

    const carouselState = {
      userPaused: false,
      hovered: false,
      focused: false,
      visible: false,
      rafId: null,
      lastTime: 0
    };

    const halfWidth = () => track.scrollWidth / 2;
    const cardStep = () => 292; // 272px card + 20px gap

    const canAutoScroll = () =>
      !motionState.osReduced &&
      !carouselState.userPaused &&
      !carouselState.hovered &&
      !carouselState.focused &&
      carouselState.visible &&
      !document.hidden;

    function syncCarouselBtn() {
      if (!btnCarouselPause) return;
      const paused = carouselState.userPaused || motionState.osReduced;
      btnCarouselPause.setAttribute('aria-pressed', String(paused));
      btnCarouselPause.setAttribute('aria-label', paused ? 'Retomar rolagem automática' : 'Pausar rolagem automática');
      const iconPause = btnCarouselPause.querySelector('.icon-pause');
      const iconPlay = btnCarouselPause.querySelector('.icon-play');
      if (iconPause && iconPlay) {
        iconPause.hidden = paused;
        iconPlay.hidden = !paused;
      }
    }

    function carouselTick(now) {
      if (!canAutoScroll()) {
        carouselState.rafId = null;
        carouselState.lastTime = 0;
        return;
      }
      if (carouselState.lastTime) {
        const dt = Math.min(now - carouselState.lastTime, 50);
        track.scrollLeft += dt * 0.045; // ~45px/s suave
        const loopPoint = halfWidth();
        if (loopPoint > 0 && track.scrollLeft >= loopPoint) {
          track.scrollLeft -= loopPoint;
        }
      }
      carouselState.lastTime = now;
      carouselState.rafId = window.requestAnimationFrame(carouselTick);
    }

    function syncCarouselEngine() {
      syncCarouselBtn();
      if (canAutoScroll()) {
        if (carouselState.rafId === null) {
          carouselState.lastTime = 0;
          carouselState.rafId = window.requestAnimationFrame(carouselTick);
        }
      } else if (carouselState.rafId !== null) {
        window.cancelAnimationFrame(carouselState.rafId);
        carouselState.rafId = null;
        carouselState.lastTime = 0;
      }
    }

    function nudge(direction) {
      const loopPoint = halfWidth();
      if (direction < 0 && track.scrollLeft <= 10 && loopPoint > 0) {
        track.scrollLeft += loopPoint;
      }
      track.scrollBy({ left: direction * cardStep(), behavior: motionState.osReduced ? 'auto' : 'smooth' });
    }

    btnPrev.addEventListener('click', () => nudge(-1));
    btnNext.addEventListener('click', () => nudge(1));

    if (btnCarouselPause) {
      btnCarouselPause.addEventListener('click', () => {
        carouselState.userPaused = !carouselState.userPaused;
        syncCarouselEngine();
      });
    }

    track.addEventListener('mouseenter', () => {
      carouselState.hovered = true;
      syncCarouselEngine();
    });
    track.addEventListener('mouseleave', () => {
      carouselState.hovered = false;
      syncCarouselEngine();
    });
    track.addEventListener('focusin', () => {
      carouselState.focused = true;
      syncCarouselEngine();
    });
    track.addEventListener('focusout', () => {
      carouselState.focused = false;
      syncCarouselEngine();
    });

    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        nudge(1);
      } else if (e.key === 'ArrowLeft') {
        nudge(-1);
      }
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        carouselState.visible = entry.isIntersecting;
        syncCarouselEngine();
      }, { threshold: 0.15 }).observe(track);
    } else {
      carouselState.visible = true;
    }

    document.addEventListener('visibilitychange', syncCarouselEngine);
    reduceMedia.addEventListener('change', syncCarouselEngine);
    syncCarouselEngine();
  }

  /* ==========================================================================
     4B. CARROSSEL AUTOMÁTICO DE APOIOS E PATROCINADORES
     ========================================================================== */
  const sponsorsTrack = document.querySelector('[data-sponsors-track]');
  const sponsorsList = sponsorsTrack?.querySelector('.sponsors-track-list');
  const btnSponsorsPause = document.querySelector('[data-sponsors-pause]');

  if (sponsorsTrack && sponsorsList) {
    const baseItems = Array.from(sponsorsList.children);
    // Clonar 2x para preencher confortavelmente telas largas sem salto no loop
    for (let copy = 0; copy < 2; copy++) {
      baseItems.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        sponsorsList.appendChild(clone);
      });
    }

    const spState = {
      userPaused: false,
      hovered: false,
      focused: false,
      visible: false,
      rafId: null,
      lastTime: 0
    };

    const setWidth = () => sponsorsList.scrollWidth / 3;
    const canRun = () =>
      !motionState.osReduced &&
      !spState.userPaused &&
      !spState.hovered &&
      !spState.focused &&
      spState.visible &&
      !document.hidden;

    function syncSponsorsBtn() {
      if (!btnSponsorsPause) return;
      const paused = spState.userPaused || motionState.osReduced;
      btnSponsorsPause.setAttribute('aria-pressed', String(paused));
      btnSponsorsPause.setAttribute('aria-label', paused ? 'Retomar carrossel de patrocinadores' : 'Pausar carrossel de patrocinadores');
      const pIcon = btnSponsorsPause.querySelector('.icon-pause');
      const playIcon = btnSponsorsPause.querySelector('.icon-play');
      if (pIcon && playIcon) {
        pIcon.hidden = paused;
        playIcon.hidden = !paused;
      }
    }

    function sponsorsTick(now) {
      if (!canRun()) {
        spState.rafId = null;
        spState.lastTime = 0;
        return;
      }
      if (spState.lastTime) {
        const dt = Math.min(now - spState.lastTime, 50);
        sponsorsTrack.scrollLeft += dt * 0.04;
        const loopPoint = setWidth();
        if (loopPoint > 0 && sponsorsTrack.scrollLeft >= loopPoint) {
          sponsorsTrack.scrollLeft -= loopPoint;
        }
      }
      spState.lastTime = now;
      spState.rafId = window.requestAnimationFrame(sponsorsTick);
    }

    function syncSponsorsEngine() {
      syncSponsorsBtn();
      if (canRun()) {
        if (spState.rafId === null) {
          spState.lastTime = 0;
          spState.rafId = window.requestAnimationFrame(sponsorsTick);
        }
      } else if (spState.rafId !== null) {
        window.cancelAnimationFrame(spState.rafId);
        spState.rafId = null;
        spState.lastTime = 0;
      }
    }

    if (btnSponsorsPause) {
      btnSponsorsPause.addEventListener('click', () => {
        spState.userPaused = !spState.userPaused;
        syncSponsorsEngine();
      });
    }

    sponsorsTrack.addEventListener('mouseenter', () => { spState.hovered = true; syncSponsorsEngine(); });
    sponsorsTrack.addEventListener('mouseleave', () => { spState.hovered = false; syncSponsorsEngine(); });
    sponsorsTrack.addEventListener('focusin', () => { spState.focused = true; syncSponsorsEngine(); });
    sponsorsTrack.addEventListener('focusout', () => { spState.focused = false; syncSponsorsEngine(); });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        spState.visible = entry.isIntersecting;
        syncSponsorsEngine();
      }, { threshold: 0.15 }).observe(sponsorsTrack);
    } else {
      spState.visible = true;
    }

    document.addEventListener('visibilitychange', syncSponsorsEngine);
    reduceMedia.addEventListener('change', syncSponsorsEngine);
    syncSponsorsEngine();
  }

  /* ==========================================================================
     5. PLAYER DE ÁUDIO DA BATERIA PEGADA DE MARUJO
     ========================================================================== */
  const audio = document.querySelector('[data-samba-audio]');
  const audioToggle = document.querySelector('[data-audio-toggle]');
  const audioMute = document.querySelector('[data-audio-mute]');
  const audioSeek = document.querySelector('[data-audio-seek]');
  const audioCurrent = document.querySelector('[data-audio-current]');
  const audioDuration = document.querySelector('[data-audio-duration]');
  const audioStatus = document.querySelector('[data-audio-status]');

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  if (audio && audioToggle) {
    const syncAudioUI = () => {
      const playing = !audio.paused && !audio.ended;
      audioToggle.setAttribute('aria-pressed', String(playing));
      audioToggle.setAttribute('aria-label', playing ? 'Pausar samba-enredo' : 'Tocar samba-enredo');
      const playIcon = audioToggle.querySelector('.icon-play');
      const pauseIcon = audioToggle.querySelector('.icon-pause');
      if (playIcon && pauseIcon) {
        playIcon.hidden = playing;
        pauseIcon.hidden = !playing;
      }
    };

    audioToggle.addEventListener('click', async () => {
      if (audio.paused) {
        try {
          if (audioStatus) audioStatus.textContent = 'Carregando o samba-enredo...';
          await audio.play();
          if (audioStatus) audioStatus.textContent = 'Tocando agora: samba-enredo da Bateria Pegada de Marujo.';
        } catch {
          if (audioStatus) {
            audioStatus.textContent = 'Não foi possível reproduzir o áudio agora. Confira sua conexão e tente novamente.';
          }
        }
      } else {
        audio.pause();
        if (audioStatus) audioStatus.textContent = 'Áudio pausado.';
      }
      syncAudioUI();
    });

    const syncSeekAria = () => {
      if (!audioSeek) return;
      const curText = formatTime(audio.currentTime);
      const durText = Number.isFinite(audio.duration) && audio.duration > 0 ? formatTime(audio.duration) : '0:00';
      audioSeek.setAttribute('aria-valuetext', `${curText} de ${durText}`);
    };

    audio.addEventListener('loadedmetadata', () => {
      if (audioDuration) audioDuration.textContent = formatTime(audio.duration);
      syncSeekAria();
    });

    audio.addEventListener('timeupdate', () => {
      if (audioCurrent) audioCurrent.textContent = formatTime(audio.currentTime);
      if (audioSeek && Number.isFinite(audio.duration) && audio.duration > 0) {
        audioSeek.value = String((audio.currentTime / audio.duration) * 100);
      }
      syncSeekAria();
    });

    audio.addEventListener('ended', () => {
      syncAudioUI();
      if (audioStatus) audioStatus.textContent = 'Reprodução concluída.';
    });

    audio.addEventListener('error', () => {
      if (audioStatus) {
        audioStatus.textContent = 'O áudio está indisponível no momento. Tente novamente em instantes.';
      }
    });

    if (audioSeek) {
      syncSeekAria();
      audioSeek.addEventListener('input', () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          audio.currentTime = (parseFloat(audioSeek.value) / 100) * audio.duration;
          syncSeekAria();
        }
      });
    }

    if (audioMute) {
      audioMute.addEventListener('click', () => {
        audio.muted = !audio.muted;
        audioMute.setAttribute('aria-pressed', String(audio.muted));
        audioMute.setAttribute('aria-label', audio.muted ? 'Ativar som' : 'Silenciar áudio');
      });
    }
  }

  /* ==========================================================================
     6. FORMULÁRIO DE PRÉ-CADASTRO (VALIDAÇÃO ACESSÍVEL + CÓDIGO LOCAL)
     ========================================================================== */
  const socioForm = document.querySelector('[data-socio-form]');
  const formFeedback = document.querySelector('[data-form-feedback]');

  if (socioForm && formFeedback) {
    const fields = {
      nome: socioForm.querySelector('#socio-nome'),
      email: socioForm.querySelector('#socio-email'),
      segmento: socioForm.querySelector('#socio-segmento')
    };

    const setFieldError = (input, msg) => {
      const errorEl = socioForm.querySelector(`#${input.getAttribute('aria-describedby')}`);
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (errorEl) errorEl.textContent = msg;
    };

    const validateSingleHomeField = (key) => {
      if (key === 'nome') {
        const nomeVal = fields.nome.value.trim();
        if (nomeVal.length < 3 || !/[A-Za-zÀ-ÖØ-öø-ÿ]{2,}/.test(nomeVal)) {
          setFieldError(fields.nome, 'Digite seu nome completo com pelo menos 3 letras.');
          return false;
        }
        setFieldError(fields.nome, '');
        return true;
      }

      if (key === 'email') {
        const emailVal = fields.email.value.trim();
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
        if (!emailOk) {
          setFieldError(fields.email, 'Informe um e-mail válido para continuar.');
          return false;
        }
        setFieldError(fields.email, '');
        return true;
      }

      if (key === 'segmento') {
        if (!fields.segmento.value) {
          setFieldError(fields.segmento, 'Escolha como você gostaria de participar da escola.');
          return false;
        }
        setFieldError(fields.segmento, '');
        return true;
      }

      return true;
    };

    const validateForm = () => {
      let firstInvalid = null;
      ['nome', 'email', 'segmento'].forEach((key) => {
        if (!validateSingleHomeField(key)) {
          firstInvalid = firstInvalid || fields[key];
        }
      });
      return firstInvalid;
    };

    Object.entries(fields).forEach(([key, input]) => {
      input.addEventListener('blur', () => validateSingleHomeField(key));
    });

    socioForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const firstInvalid = validateForm();
      if (firstInvalid) {
        formFeedback.hidden = true;
        firstInvalid.focus();
        return;
      }

      const code = `US-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
      const nome = fields.nome.value.trim();
      const email = fields.email.value.trim();
      const segmento = fields.segmento.value;
      const obsInput = socioForm.querySelector('#socio-mensagem');
      const obs = obsInput ? obsInput.value.trim() : '';

      const resumoTexto = [
        `Pré-cadastro União de Sepetiba (${code})`,
        `Nome: ${nome}`,
        `E-mail: ${email}`,
        `Interesse: ${segmento}`,
        obs ? `Observação: ${obs}` : ''
      ].filter(Boolean).join('\n');

      formFeedback.innerHTML = '';
      const p1 = document.createElement('p');
      p1.style.margin = '0 0 6px';
      const strong = document.createElement('strong');
      strong.textContent = `Pré-cadastro gerado localmente: ${code}`;
      p1.appendChild(strong);

      const p2 = document.createElement('p');
      p2.style.margin = '0 0 12px';
      p2.textContent = `${nome}, este formulário não envia dados a nenhum servidor. Copie o resumo abaixo e envie pelo Instagram oficial @gresuniaodesepetiba ou apresente na secretaria em até 10 dias úteis.`;

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn-ghost btn-sm';
      copyBtn.textContent = 'Copiar resumo do pré-cadastro';
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(resumoTexto);
          copyBtn.textContent = 'Resumo copiado!';
        } catch {
          copyBtn.textContent = 'Copie manualmente o código acima';
        }
      });

      formFeedback.append(p1, p2, copyBtn);
      formFeedback.hidden = false;
      socioForm.reset();
      Object.values(fields).forEach((input) => input.setAttribute('aria-invalid', 'false'));
    });
  }

  /* ==========================================================================
     7. FAQ COM FILTRO EM TEMPO REAL + ACCORDION ACESSÍVEL
     ========================================================================== */
  const faqList = document.querySelector('[data-faq-list]');
  const faqSearch = document.querySelector('[data-faq-search]');
  const faqEmpty = document.querySelector('[data-faq-empty]');
  const faqReset = document.querySelector('[data-faq-reset]');

  const normalizeText = (str) =>
    String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

  function renderFaq(query = '') {
    if (!faqList) return;
    const norm = normalizeText(query.trim());
    const filtered = FAQ_ITEMS.filter(
      (item) => normalizeText(item.q).includes(norm) || normalizeText(item.a).includes(norm)
    );

    faqList.innerHTML = '';
    if (faqEmpty) faqEmpty.hidden = filtered.length > 0;

    filtered.forEach((item, idx) => {
      const article = document.createElement('article');
      article.className = 'faq-item';

      const panelId = `faq-panel-${idx}`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'faq-trigger';
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', panelId);

      const label = document.createElement('span');
      label.textContent = item.q;

      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('width', '20');
      svg.setAttribute('height', '20');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('aria-hidden', 'true');
      const poly = document.createElementNS(svgNS, 'polyline');
      poly.setAttribute('points', '6 9 12 15 18 9');
      svg.appendChild(poly);

      btn.append(label, svg);

      const panel = document.createElement('div');
      panel.id = panelId;
      panel.className = 'faq-panel';
      panel.hidden = true;

      const p = document.createElement('p');
      p.textContent = item.a;
      panel.appendChild(p);

      btn.addEventListener('click', () => {
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!isOpen));
        panel.hidden = isOpen;
      });

      article.append(btn, panel);
      faqList.appendChild(article);
    });
  }

  if (faqList) {
    renderFaq('');
    if (faqSearch) {
      faqSearch.addEventListener('input', (e) => renderFaq(e.target.value));
    }
    if (faqReset && faqSearch) {
      faqReset.addEventListener('click', () => {
        faqSearch.value = '';
        renderFaq('');
        faqSearch.focus();
      });
    }
  }

  /* ==========================================================================
     8. PÁGINA DE SÓCIOS (PLANOS, ACCORDION, FORMULÁRIO COMPLETO E COMPROVANTE)
     ========================================================================== */
  const planosSection = document.querySelector('[data-socio-planos]');
  const fullFormSection = document.querySelector('[data-socio-full-section]');
  const confirmationSection = document.querySelector('[data-socio-confirmacao]');
  const fullForm = document.querySelector('[data-socio-full-form]');

  if (planosSection && fullFormSection && confirmationSection && fullForm) {
    const PLANOS = {
      torcedor: { nome: 'Sócio-Torcedor', valor: '50,00' },
      contribuinte: { nome: 'Contribuinte', valor: '150,00' },
      patrimonial: { nome: 'Patrimonial', valor: '500,00' }
    };

    let planoSelecionado = 'torcedor';
    let ultimoResumoTexto = '';
    const planoBadge = document.querySelector('[data-plano-badge]');
    const btnVoltarPlanos = document.querySelector('[data-voltar-planos]');
    const btnImprimir = document.querySelector('[data-imprimir-comprovante]');
    const btnCopiarResumo = document.querySelector('[data-copiar-resumo]');
    const copiarStatus = document.querySelector('[data-copiar-status]');
    const btnNovaInscricao = document.querySelector('[data-nova-inscricao]');

    const clearFullFormErrors = () => {
      fullForm.querySelectorAll('input, select, textarea').forEach((el) => {
        el.setAttribute('aria-invalid', 'false');
      });
      fullForm.querySelectorAll('.field-error').forEach((el) => {
        el.textContent = '';
      });
    };

    const abrirFormularioPlano = (planoKey) => {
      const plano = PLANOS[planoKey] || PLANOS.torcedor;
      planoSelecionado = planoKey in PLANOS ? planoKey : 'torcedor';
      clearFullFormErrors();
      if (planoBadge) {
        planoBadge.textContent = `Plano selecionado: ${plano.nome} (R$ ${plano.valor}/mês)`;
      }
      planosSection.hidden = true;
      confirmationSection.hidden = true;
      fullFormSection.hidden = false;
      fullFormSection.scrollIntoView({ behavior: motionState.osReduced ? 'auto' : 'smooth', block: 'start' });
      const firstInput = fullForm.querySelector('#socio-full-nome');
      if (firstInput) firstInput.focus({ preventScroll: true });
    };

    document.querySelectorAll('[data-escolher-plano]').forEach((btn) => {
      btn.addEventListener('click', () => {
        abrirFormularioPlano(btn.dataset.escolherPlano);
      });
    });

    if (btnVoltarPlanos) {
      btnVoltarPlanos.addEventListener('click', () => {
        clearFullFormErrors();
        fullFormSection.hidden = true;
        confirmationSection.hidden = true;
        planosSection.hidden = false;
        planosSection.scrollIntoView({ behavior: motionState.osReduced ? 'auto' : 'smooth', block: 'start' });
      });
    }

    if (btnNovaInscricao) {
      btnNovaInscricao.addEventListener('click', () => {
        fullForm.reset();
        clearFullFormErrors();
        if (copiarStatus) copiarStatus.textContent = '';
        confirmationSection.hidden = true;
        fullFormSection.hidden = true;
        planosSection.hidden = false;
        planosSection.scrollIntoView({ behavior: motionState.osReduced ? 'auto' : 'smooth', block: 'start' });
      });
    }

    const cpfInput = fullForm.querySelector('#socio-full-cpf');
    const telInput = fullForm.querySelector('#socio-full-telefone');
    const cepInput = fullForm.querySelector('#socio-full-cep');

    if (cpfInput) {
      cpfInput.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '').slice(0, 11);
        if (v.length > 9) v = v.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, '$1.$2.$3-$4');
        else if (v.length > 6) v = v.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3');
        else if (v.length > 3) v = v.replace(/(\d{3})(\d{1,3})/, '$1.$2');
        e.target.value = v;
      });
    }

    if (telInput) {
      telInput.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '').slice(0, 11);
        if (v.length > 10) v = v.replace(/(\d{2})(\d)(\d{4})(\d{4})/, '($1) $2.$3-$4');
        else if (v.length > 6) v = v.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
        else if (v.length > 2) v = v.replace(/(\d{2})(\d+)/, '($1) $2');
        e.target.value = v;
      });
    }

    if (cepInput) {
      cepInput.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '').slice(0, 8);
        if (v.length > 5) v = v.replace(/(\d{5})(\d{1,3})/, '$1-$2');
        e.target.value = v;
      });

      cepInput.addEventListener('blur', async () => {
        const cep = cepInput.value.replace(/\D/g, '');
        if (cep.length !== 8) return;
        try {
          const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
          const data = await res.json();
          if (!data.erro) {
            const ruaEl = fullForm.querySelector('#socio-full-rua');
            const bairroEl = fullForm.querySelector('#socio-full-bairro');
            const cidadeEl = fullForm.querySelector('#socio-full-cidade');
            const estadoEl = fullForm.querySelector('#socio-full-estado');
            const numEl = fullForm.querySelector('#socio-full-numero');
            if (ruaEl && data.logradouro) ruaEl.value = data.logradouro;
            if (bairroEl && data.bairro) bairroEl.value = data.bairro;
            if (cidadeEl && data.localidade) cidadeEl.value = data.localidade;
            if (estadoEl && data.uf) estadoEl.value = data.uf;
            if (numEl) numEl.focus();
          }
        } catch {
          // Mantém preenchimento manual caso o serviço de CEP esteja indisponível.
        }
      });
    }

    const validarCPF = (cpfRaw) => {
      const cpf = cpfRaw.replace(/\D/g, '');
      if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
      let soma = 0;
      for (let i = 0; i < 9; i++) soma += parseInt(cpf[i], 10) * (10 - i);
      let r = (soma * 10) % 11;
      if (r === 10 || r === 11) r = 0;
      if (r !== parseInt(cpf[9], 10)) return false;
      soma = 0;
      for (let i = 0; i < 10; i++) soma += parseInt(cpf[i], 10) * (11 - i);
      r = (soma * 10) % 11;
      if (r === 10 || r === 11) r = 0;
      return r === parseInt(cpf[10], 10);
    };

    const gerarCodigoSocio = () => {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      const timestamp = Date.now().toString(36).toUpperCase().slice(-3);
      let parte = '';
      for (let i = 0; i < 4; i++) {
        parte += chars[Math.floor(Math.random() * chars.length)];
      }
      return `UDS-${timestamp}${parte}`;
    };

    const setErr = (el, msg) => {
      if (!el) return;
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      const errId = el.getAttribute('aria-describedby');
      const errEl = errId ? fullForm.querySelector(`#${errId}`) : null;
      if (errEl) errEl.textContent = msg;
    };

    const VALID_UFS = new Set([
      'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO',
      'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI',
      'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
    ]);

    fullForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstInvalid = null;
      const markInvalid = (el, msg) => {
        setErr(el, msg);
        firstInvalid = firstInvalid || el;
      };

      const requiredIds = [
        'socio-full-nome',
        'socio-full-nascimento',
        'socio-full-cpf',
        'socio-full-rg',
        'socio-full-telefone',
        'socio-full-email',
        'socio-full-cep',
        'socio-full-bairro',
        'socio-full-rua',
        'socio-full-numero',
        'socio-full-cidade',
        'socio-full-estado',
        'socio-full-camisa',
        'socio-full-calcado'
      ];

      requiredIds.forEach((id) => {
        const el = fullForm.querySelector(`#${id}`);
        if (!el) return;
        if (!el.value.trim()) {
          markInvalid(el, 'Preencha este campo para continuar.');
        } else {
          setErr(el, '');
        }
      });

      const nomeEl = fullForm.querySelector('#socio-full-nome');
      if (nomeEl && nomeEl.value.trim()) {
        const words = nomeEl.value.trim().split(/\s+/).filter((w) => /[A-Za-zÀ-ÖØ-öø-ÿ]{2,}/.test(w));
        if (nomeEl.value.trim().length < 5 || words.length < 2) {
          markInvalid(nomeEl, 'Informe seu nome e sobrenome completos.');
        }
      }

      const nascEl = fullForm.querySelector('#socio-full-nascimento');
      if (nascEl && nascEl.value.trim()) {
        const nasc = new Date(`${nascEl.value}T00:00:00`);
        const hoje = new Date();
        if (Number.isNaN(nasc.getTime()) || nasc > hoje) {
          markInvalid(nascEl, 'Informe uma data de nascimento válida.');
        } else {
          let idade = hoje.getFullYear() - nasc.getFullYear();
          const mes = hoje.getMonth() - nasc.getMonth();
          if (mes < 0 || (mes === 0 && hoje.getDate() < nasc.getDate())) idade--;
          if (idade < 21 || idade > 100) {
            markInvalid(nascEl, 'Para concluir a inscrição de sócio, é preciso ter entre 21 e 100 anos.');
          }
        }
      }

      if (cpfInput && cpfInput.value.trim() && !validarCPF(cpfInput.value)) {
        markInvalid(cpfInput, 'Confira o CPF digitado, pois ele não parece válido.');
      }

      const rgEl = fullForm.querySelector('#socio-full-rg');
      if (rgEl && rgEl.value.trim()) {
        const rgClean = rgEl.value.replace(/[^A-Za-z0-9]/g, '');
        if (rgClean.length < 5) {
          markInvalid(rgEl, 'Informe um número de RG válido (mínimo de 5 caracteres).');
        }
      }

      if (telInput && telInput.value.trim()) {
        const telDigits = telInput.value.replace(/\D/g, '');
        if (telDigits.length < 10 || telDigits.length > 11) {
          markInvalid(telInput, 'Informe um telefone ou WhatsApp válido com DDD (10 ou 11 dígitos).');
        }
      }

      const emailEl = fullForm.querySelector('#socio-full-email');
      if (emailEl && emailEl.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
        markInvalid(emailEl, 'Informe um endereço de e-mail válido.');
      }

      if (cepInput && cepInput.value.trim()) {
        const cepDigits = cepInput.value.replace(/\D/g, '');
        if (cepDigits.length !== 8) {
          markInvalid(cepInput, 'Informe um CEP válido com 8 dígitos.');
        }
      }

      ['socio-full-bairro', 'socio-full-rua', 'socio-full-cidade'].forEach((id) => {
        const el = fullForm.querySelector(`#${id}`);
        if (el && el.value.trim() && (el.value.trim().length < 2 || !/[A-Za-zÀ-ÖØ-öø-ÿ]{2,}/.test(el.value))) {
          markInvalid(el, 'Informe um texto válido neste campo.');
        }
      });

      const numeroEl = fullForm.querySelector('#socio-full-numero');
      if (numeroEl && numeroEl.value.trim()) {
        const numVal = numeroEl.value.trim().toUpperCase();
        if (!(/\d/.test(numVal) || numVal === 'S/N' || numVal === 'SN')) {
          markInvalid(numeroEl, 'Informe o número do imóvel ou S/N.');
        }
      }

      const estadoEl = fullForm.querySelector('#socio-full-estado');
      if (estadoEl && estadoEl.value.trim()) {
        const uf = estadoEl.value.trim().toUpperCase();
        estadoEl.value = uf;
        if (!VALID_UFS.has(uf)) {
          markInvalid(estadoEl, 'Informe uma sigla de estado brasileiro válida (ex.: RJ).');
        }
      }

      const aceiteEl = fullForm.querySelector('#socio-full-aceite');
      if (aceiteEl) {
        if (!aceiteEl.checked) {
          markInvalid(aceiteEl, 'Marque a caixa de ciência da Política de Privacidade e dos Termos de Uso.');
        } else {
          setErr(aceiteEl, '');
        }
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const codigo = gerarCodigoSocio();
      const plano = PLANOS[planoSelecionado] || PLANOS.torcedor;
      const nomeCompleto = nomeEl.value.trim();
      const primeiroNome = nomeCompleto.split(/\s+/)[0] || 'sócio';
      const telefoneVal = telInput ? telInput.value.trim() : '';
      const emailVal = emailEl ? emailEl.value.trim() : '';
      const camisaVal = fullForm.querySelector('#socio-full-camisa')?.value || '';
      const calcadoVal = fullForm.querySelector('#socio-full-calcado')?.value || '';

      const nomeOut = document.querySelector('[data-confirmacao-nome]');
      const codigoOut = document.querySelector('[data-confirmacao-codigo]');
      const planoOut = document.querySelector('[data-confirmacao-plano]');
      const resumoOut = document.querySelector('[data-confirmacao-resumo]');
      if (nomeOut) nomeOut.textContent = primeiroNome;
      if (codigoOut) codigoOut.textContent = codigo;
      if (planoOut) planoOut.textContent = `${plano.nome} (R$ ${plano.valor}/mês)`;

      ultimoResumoTexto = [
        `Pré-cadastro de Sócio | G.R.E.S. União de Sepetiba`,
        `Código: ${codigo}`,
        `Plano: ${plano.nome} (R$ ${plano.valor}/mês)`,
        `Nome: ${nomeCompleto}`,
        `Telefone/WhatsApp: ${telefoneVal}`,
        `E-mail: ${emailVal}`,
        `Camisa: ${camisaVal} | Calçado: ${calcadoVal}`
      ].join('\n');

      if (resumoOut) {
        resumoOut.innerHTML = '';
        [
          ['Nome completo', nomeCompleto],
          ['Plano escolhido', `${plano.nome} (R$ ${plano.valor}/mês)`],
          ['Telefone / WhatsApp', telefoneVal],
          ['E-mail', emailVal],
          ['Preferências', `Camisa ${camisaVal} · Calçado ${calcadoVal}`]
        ].forEach(([label, value]) => {
          const p = document.createElement('p');
          const strong = document.createElement('strong');
          strong.textContent = `${label}: `;
          p.append(strong, document.createTextNode(value));
          resumoOut.appendChild(p);
        });
      }
      if (copiarStatus) copiarStatus.textContent = '';

      fullFormSection.hidden = true;
      confirmationSection.hidden = false;
      confirmationSection.scrollIntoView({ behavior: motionState.osReduced ? 'auto' : 'smooth', block: 'start' });
    });

    if (btnImprimir) {
      btnImprimir.addEventListener('click', () => window.print());
    }

    if (btnCopiarResumo) {
      btnCopiarResumo.addEventListener('click', async () => {
        if (!ultimoResumoTexto) return;
        try {
          await navigator.clipboard.writeText(ultimoResumoTexto);
          if (copiarStatus) copiarStatus.textContent = 'Resumo copiado! Você já pode colar no Instagram oficial @gresuniaodesepetiba.';
        } catch {
          if (copiarStatus) copiarStatus.textContent = 'Não foi possível copiar automaticamente. Use "Imprimir ou salvar comprovante".';
        }
      });
    }
  }

  /* ==========================================================================
     9. TOGGLE ACESSÍVEL DA LETRA DO SAMBA (CARNAVAL 2027)
     ========================================================================== */
  const lyricsToggle = document.querySelector('[data-lyrics-toggle]');
  const lyricsPanel = document.querySelector('[data-lyrics-panel]');
  if (lyricsToggle && lyricsPanel) {
    lyricsToggle.addEventListener('click', () => {
      const expanded = lyricsToggle.getAttribute('aria-expanded') === 'true';
      lyricsToggle.setAttribute('aria-expanded', String(!expanded));
      lyricsPanel.hidden = expanded;
    });
  }

  window.__ready = true;
})();
