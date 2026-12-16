(() => {
    'use strict';

    const WHATSAPP_NUMBER = '595983456253';
    const html = document.documentElement;
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    // ============================================
    // 1. TEMA OSCURO / CLARO
    // ============================================
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'dark';

    function applyTheme(mode) {
        const isDark = mode === 'dark';
        html.classList.toggle('dark', isDark);
        if (themeMeta) {
            themeMeta.setAttribute('content', isDark ? '#0b0c0e' : '#f4f4f5');
        }
    }

    applyTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const next = html.classList.contains('dark') ? 'light' : 'dark';
            applyTheme(next);
            localStorage.setItem('theme', next);
        });
    }

    // ============================================
    // 2. HEADER STICKY + MENÚ MÓVIL + SCROLLSPY
    // ============================================
    const header = document.getElementById('siteHeader');
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.querySelectorAll('.main-nav a');
    const sections = document.querySelectorAll('main section[id]');

    function setMobileMenu(open) {
        if (!menuToggle || !mobileMenu) return;
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        mobileMenu.hidden = !open;
    }

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
            setMobileMenu(!isOpen);
        });

        mobileMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setMobileMenu(false));
        });
    }

    function onScroll() {
        const y = window.scrollY;
        if (header) header.classList.toggle('scrolled', y > 24);

        let currentId = '';
        sections.forEach((sec) => {
            if (y >= sec.offsetTop - 160) {
                currentId = sec.id;
            }
        });

        navLinks.forEach((link) => {
            const active = link.getAttribute('href') === `#${currentId}`;
            link.classList.toggle('active', active);
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ============================================
    // 3. SCROLL REVEAL
    // ============================================
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
        );
        revealEls.forEach((el) => observer.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('revealed'));
    }

    // ============================================
    // 4. EFECTO SPOTLIGHT EN TARJETAS
    // ============================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
        document.querySelectorAll('.spotlight-card').forEach((card) => {
            card.addEventListener('pointermove', (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
            });
        });
    }

    // ============================================
    // 5. TOAST DE NOTIFICACIÓN
    // ============================================
    const toastEl = document.getElementById('toast');
    let toastTimer = null;

    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add('visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove('visible');
        }, 2800);
    }

    // ============================================
    // 6. DIAGNÓSTICO INTERACTIVO + "OTRO" + WHATSAPP
    // ============================================
    const NEEDS_CONFIG = {
        erp: {
            label: 'Controlar stock, ventas y facturación',
            title: 'Sistema de gestión a medida para tu comercio o distribuidora',
            summary: 'Unificamos compras, ventas, stock por depósito, cuentas corrientes, cajas y facturación con IVA (PYG/USD) en un solo lugar.',
            modules: ['Stock por depósito', 'Ventas y Facturación', 'Cuentas Corrientes', 'Cajas y Auditoría']
        },
        gastro: {
            label: 'Agilizar pedidos en restaurante / cocina',
            title: 'Sistema de pedidos en salón, pantalla de cocina y caja',
            summary: 'Conectamos mozos, cocina y caja en tiempo real para atender más rápido, eliminar errores de papel y cerrar mesas al instante.',
            modules: ['Pedidos desde celular', 'Pantalla en cocina', 'Caja y precuentas', 'Menú editable']
        },
        legacy: {
            label: 'Modernizar un sistema viejo',
            title: 'Renovación de tu sistema actual para usarlo desde cualquier lugar',
            summary: 'Pasamos tu sistema antiguo a una plataforma rápida, fácil de usar y accesible desde PC o celular sin perder tu información.',
            modules: ['Migración sin pérdida', 'Acceso desde celular y PC', 'Reportes PDF y Excel', 'Respaldo seguro']
        },
        finanzas: {
            label: 'Ordenar finanzas y cobros pendientes',
            title: 'Control financiero y seguimiento de cobros en vivo',
            summary: 'Mirá con claridad qué entra, qué sale, quién falta pagar y descargá reportes listos para Excel o comprobantes para clientes.',
            modules: ['Ingresos y egresos', 'Cobros pendientes', 'Gráficos mensuales', 'Descarga a Excel']
        },
        web: {
            label: 'Tener web profesional o catálogo de pedidos',
            title: 'Sitio web profesional y canal directo de pedidos',
            summary: 'Proyectá confianza desde el primer segundo con una web rápida en celulares, catálogo ordenado y pedidos directos sin fricción.',
            modules: ['Imagen profesional', 'Catálogo actualizado', 'Pedidos rápidos', 'Listo para celulares']
        },
        custom: {
            label: 'Automatizar tareas repetitivas',
            title: 'Herramienta a medida para ahorrar tiempo a tu equipo',
            summary: 'Reemplazamos planillas repetitivas y procesos manuales por un sistema simple adaptado exactamente a cómo trabaja tu negocio.',
            modules: ['Flujos a medida', 'Control por roles', 'Alertas automáticas', 'Menos errores manuales']
        },
        otro: {
            label: 'Necesidad personalizada',
            title: 'Solución personalizada pensada para tu caso',
            summary: 'Analizamos tu necesidad puntual por WhatsApp y diseñamos una solución práctica adaptada exactamente a tu negocio.',
            modules: ['A medida', 'Simple de usar', 'Acompañamiento directo']
        }
    };

    const selectedNeeds = new Set();
    const diagChips = document.querySelectorAll('#diagnosticChips .diag-chip');
    const diagCustomWrap = document.getElementById('diagCustomWrap');
    const diagCustomInput = document.getElementById('diagCustomInput');
    const diagBadge = document.getElementById('diagBadge');
    const diagTitle = document.getElementById('diagTitle');
    const diagText = document.getElementById('diagText');
    const diagModules = document.getElementById('diagModules');
    const diagWaLink = document.getElementById('diagWaLink');
    const diagCopyBtn = document.getElementById('diagCopyBtn');

    function buildConsultationText() {
        const keys = Array.from(selectedNeeds);
        const customDetail = diagCustomInput ? diagCustomInput.value.trim() : '';

        if (keys.length === 0) {
            return 'Hola Michel, vi tu portafolio y me gustaría conversar sobre cómo mejorar mi negocio.';
        }

        const standardItems = keys
            .filter((k) => k !== 'otro')
            .map((k) => `- ${NEEDS_CONFIG[k].label}`);

        if (selectedNeeds.has('otro')) {
            standardItems.push(customDetail ? `- Otro: ${customDetail}` : '- Otra necesidad personalizada');
        }

        return `Hola Michel, vi tu portafolio y me gustaría mejorar mi negocio en esto:\n${standardItems.join('\n')}\n\n¿Podemos coordinar para verlo?`;
    }

    function updateDiagnosticUI() {
        const keys = Array.from(selectedNeeds);
        const customDetail = diagCustomInput ? diagCustomInput.value.trim() : '';

        if (diagCustomWrap) {
            diagCustomWrap.hidden = !selectedNeeds.has('otro');
        }

        if (keys.length === 0) {
            diagBadge.textContent = 'Tu plan sugerido';
            diagTitle.textContent = 'Marcá una o más opciones arriba';
            diagText.textContent = 'Armamos el mensaje listo para enviarme directo por WhatsApp.';
            diagModules.innerHTML = '';
        } else if (keys.length === 1) {
            const cfg = NEEDS_CONFIG[keys[0]];
            diagBadge.textContent = 'Solución recomendada';
            diagTitle.textContent = cfg.title;
            diagText.textContent = keys[0] === 'otro' && customDetail
                ? `Tu necesidad: "${customDetail}". Lo vemos directo por WhatsApp y armamos la mejor solución.`
                : cfg.summary;
            diagModules.innerHTML = cfg.modules.map((m) => `<span>${m}</span>`).join('');
        } else {
            const uniqueModules = [];
            keys.forEach((k) => {
                NEEDS_CONFIG[k].modules.slice(0, 2).forEach((m) => {
                    if (!uniqueModules.includes(m)) uniqueModules.push(m);
                });
            });
            diagBadge.textContent = `Plan integral (${keys.length} prioridades)`;
            diagTitle.textContent = 'Solución integral por fases para tu negocio';
            diagText.textContent = 'Empezamos por lo que te genere resultado más rápido e integramos el resto paso a paso.';
            diagModules.innerHTML = uniqueModules.map((m) => `<span>${m}</span>`).join('');
        }

        const waMessage = buildConsultationText();
        if (diagWaLink) {
            diagWaLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;
        }
    }

    diagChips.forEach((chip) => {
        chip.addEventListener('click', () => {
            const key = chip.dataset.need;
            if (!NEEDS_CONFIG[key]) return;
            const willSelect = !selectedNeeds.has(key);

            if (willSelect) {
                selectedNeeds.add(key);
                chip.classList.add('selected');
                chip.setAttribute('aria-pressed', 'true');
            } else {
                selectedNeeds.delete(key);
                chip.classList.remove('selected');
                chip.setAttribute('aria-pressed', 'false');
            }

            updateDiagnosticUI();

            if (key === 'otro' && willSelect && diagCustomInput) {
                diagCustomInput.focus();
            }
        });
    });

    if (diagCustomInput) {
        diagCustomInput.addEventListener('input', updateDiagnosticUI);
    }

    if (diagCopyBtn) {
        diagCopyBtn.addEventListener('click', async () => {
            const text = buildConsultationText();
            try {
                await navigator.clipboard.writeText(text);
                showToast('Resumen copiado — listo para pegar en WhatsApp.');
            } catch {
                showToast('No se pudo copiar automáticamente. Usá el botón de WhatsApp.');
            }
        });
    }

    // ============================================
    // 7. CINTA DESLIZABLE AUTOMÁTICA + ARRASTRE CON MOUSE
    // ============================================
    const marqueeWrap = document.querySelector('.marquee-wrap');
    const marqueeTrack = document.querySelector('.marquee-track');

    if (marqueeWrap && marqueeTrack) {
        let offset = 0;
        let isDragging = false;
        let startX = 0;
        let lastX = 0;
        let velocity = 0;
        let halfWidth = 0;
        let lastTime = 0;
        const speedPxPerSec = -46; // deslizamiento continuo y suave hacia la izquierda

        function measureTrack() {
            const gap = parseFloat(getComputedStyle(marqueeTrack).columnGap || getComputedStyle(marqueeTrack).gap) || 0;
            halfWidth = (marqueeTrack.scrollWidth + gap) / 2;
        }

        function normalizeOffset() {
            if (halfWidth <= 0) return;
            while (offset <= -halfWidth) offset += halfWidth;
            while (offset > 0) offset -= halfWidth;
        }

        measureTrack();
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(measureTrack);
        }
        window.addEventListener('resize', measureTrack, { passive: true });

        function tickMarquee(now) {
            if (!lastTime) lastTime = now;
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;

            if (!isDragging) {
                if (Math.abs(velocity) > 0.12) {
                    offset += velocity;
                    velocity *= 0.92;
                } else {
                    velocity = 0;
                    offset += speedPxPerSec * dt;
                }
                normalizeOffset();
                marqueeTrack.style.transform = `translate3d(${offset}px, 0, 0)`;
            }
            requestAnimationFrame(tickMarquee);
        }

        requestAnimationFrame(tickMarquee);

        marqueeWrap.addEventListener('pointerdown', (e) => {
            if (e.button !== 0 && e.pointerType === 'mouse') return;
            isDragging = true;
            startX = e.clientX;
            lastX = e.clientX;
            velocity = 0;
            marqueeWrap.classList.add('is-dragging');
            marqueeWrap.setPointerCapture(e.pointerId);
        });

        marqueeWrap.addEventListener('pointermove', (e) => {
            if (!isDragging) return;
            const dx = e.clientX - lastX;
            lastX = e.clientX;
            offset += dx;
            velocity = dx * 0.85;
            normalizeOffset();
            marqueeTrack.style.transform = `translate3d(${offset}px, 0, 0)`;
        });

        function endDrag(e) {
            if (!isDragging) return;
            isDragging = false;
            marqueeWrap.classList.remove('is-dragging');
            if (e && e.pointerId !== undefined && marqueeWrap.hasPointerCapture(e.pointerId)) {
                marqueeWrap.releasePointerCapture(e.pointerId);
            }
            // Si apenas se movió sin soltar velocidad, retoma suave
            if (Math.abs(lastX - startX) < 3) velocity = 0;
        }

        marqueeWrap.addEventListener('pointerup', endDrag);
        marqueeWrap.addEventListener('pointercancel', endDrag);

        marqueeWrap.addEventListener('wheel', (e) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
                e.preventDefault();
                offset -= e.deltaX;
                normalizeOffset();
                marqueeTrack.style.transform = `translate3d(${offset}px, 0, 0)`;
            }
        }, { passive: false });
    }

    // ============================================
    // 8. FILTRO FLUIDO DE CASOS REALES (FLIP)
    // ============================================
    const filterPills = document.querySelectorAll('#projectFilters .filter-pill');
    const projectCards = Array.from(document.querySelectorAll('#projectsGrid .project-card'));
    let activeFilter = 'all';
    let filterTimer = null;
    let cleanupTimer = null;

    function cardMatches(card, filter) {
        if (filter === 'all') return true;
        return (card.dataset.category || '').split(/\s+/).includes(filter);
    }

    function resetInlineMotion(card) {
        card.style.transition = '';
        card.style.transform = '';
        card.style.opacity = '';
        card.classList.remove('is-leaving', 'is-entering', 'is-moving');
    }

    filterPills.forEach((pill) => {
        pill.addEventListener('click', () => {
            const nextFilter = pill.dataset.filter;
            if (nextFilter === activeFilter) return;
            activeFilter = nextFilter;

            filterPills.forEach((btn) => {
                const isActive = btn === pill;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-selected', String(isActive));
            });

            clearTimeout(filterTimer);
            clearTimeout(cleanupTimer);

            // Limpia estados previos interrumpidos
            projectCards.forEach((card) => {
                card.classList.remove('is-entering', 'is-moving');
                card.style.transition = '';
                card.style.transform = '';
                card.style.opacity = '';
            });

            const leavingCards = [];
            const stayingCards = [];
            const enteringCards = [];

            projectCards.forEach((card) => {
                const wasVisible = !card.classList.contains('is-hidden');
                const willBeVisible = cardMatches(card, nextFilter);
                if (wasVisible && !willBeVisible) leavingCards.push(card);
                else if (wasVisible && willBeVisible) stayingCards.push(card);
                else if (!wasVisible && willBeVisible) enteringCards.push(card);
            });

            // 1) Desvanecer tarjetas que salen
            leavingCards.forEach((card) => card.classList.add('is-leaving'));

            const exitDelay = leavingCards.length > 0 ? 190 : 0;

            filterTimer = setTimeout(() => {
                // 2) FIRST: medir posición actual de las tarjetas que permanecen
                const firstRects = new Map();
                stayingCards.forEach((card) => {
                    firstRects.set(card, card.getBoundingClientRect());
                });

                // 3) Actualizar DOM: ocultar salientes y mostrar entrantes
                leavingCards.forEach((card) => {
                    card.classList.remove('is-leaving');
                    card.classList.add('is-hidden');
                });

                enteringCards.forEach((card) => {
                    card.classList.remove('is-hidden');
                    card.classList.add('revealed', 'is-entering');
                });

                // 4) LAST + INVERT: colocar tarjetas que se quedan en su posición anterior
                stayingCards.forEach((card) => {
                    const first = firstRects.get(card);
                    const last = card.getBoundingClientRect();
                    const dx = first.left - last.left;
                    const dy = first.top - last.top;
                    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
                        card.style.transition = 'none';
                        card.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
                    }
                });

                // Forzar reflow para que el navegador registre el estado inicial
                void document.body.offsetHeight;

                // 5) PLAY: animar suavemente hacia arriba a su nueva posición
                requestAnimationFrame(() => {
                    stayingCards.forEach((card) => {
                        card.classList.add('is-moving');
                        card.style.transition = '';
                        card.style.transform = 'translate3d(0, 0, 0)';
                    });

                    enteringCards.forEach((card, idx) => {
                        card.classList.add('is-moving');
                        card.style.transitionDelay = `${idx * 45}ms`;
                        card.classList.remove('is-entering');
                    });

                    cleanupTimer = setTimeout(() => {
                        projectCards.forEach((card) => {
                            card.style.transitionDelay = '';
                            if (!card.classList.contains('is-hidden')) {
                                resetInlineMotion(card);
                            }
                        });
                    }, 480);
                });
            }, exitDelay);
        });
    });

    // ============================================
    // 8. MODALES DE DETALLES
    // ============================================
    let activeModal = null;

    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        activeModal = modal;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeActiveModal() {
        if (!activeModal) return;
        activeModal.classList.remove('active');
        activeModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        activeModal = null;
    }

    document.querySelectorAll('[data-modal-open]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            openModal(trigger.dataset.modalOpen);
        });
    });

    document.querySelectorAll('[data-modal-close]').forEach((closer) => {
        closer.addEventListener('click', closeActiveModal);
    });

    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeActiveModal();
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (activeModal) closeActiveModal();
            if (menuToggle && menuToggle.getAttribute('aria-expanded') === 'true') {
                setMobileMenu(false);
            }
        }
    });

    // ============================================
    // 9. COPIAR EMAIL CON 1 CLIC
    // ============================================
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async () => {
            const email = copyEmailBtn.dataset.copy;
            try {
                await navigator.clipboard.writeText(email);
                const prev = copyEmailBtn.textContent;
                copyEmailBtn.textContent = '¡Copiado!';
                showToast(`Correo copiado: ${email}`);
                setTimeout(() => {
                    copyEmailBtn.textContent = prev;
                }, 2000);
            } catch {
                showToast(`Correo: ${email}`);
            }
        });
    }

    // ============================================
    // 10. EXPERIENCIA DINÁMICA
    // ============================================
    const currentYear = new Date().getFullYear();
    const expEl = document.getElementById('expYears');
    if (expEl) {
        const startYear = 2024;
        expEl.textContent = String(Math.max(1, currentYear - startYear));
    }
})();
