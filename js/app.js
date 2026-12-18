/* ==========================================================================
   Flowly — Commercial Landing Interactive Behavior (Zero-Dependency Vanilla JS)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Live Hero Multiempresa Datasets
     ------------------------------------------------------------------------ */
  const COMPANY_DATASETS = {
    andes: {
      location: 'Sucursal Centro · Almacén Principal',
      meta: 'Entorno VES',
      cxp: 'Bs 139,20',
      cxc: 'Bs 556,80',
      inventory: 'Bs 8.400,00',
      stockTag: 'Kardex',
      banks: 'Bs 25.280,80',
      banksTag: '2 bancos',
      orders: [
        { code: 'OV-0003', entity: 'Distribuidora Norte, C.A.', status: 'Facturada', state: 'done' },
        { code: 'OV-0002', entity: 'Inversiones Caribe, S.A.', status: 'Facturada', state: 'done' },
        { code: 'OC-0001', entity: 'Proveedor Alfa, C.A.', status: 'Pendiente', state: 'pending' }
      ],
      cashflow: [46, 68, 42, 84, 64, 94, 76]
    },
    norte: {
      location: 'Tienda Este · Almacén Norte',
      meta: 'Entorno USD',
      cxp: '$ 4.820,00',
      cxc: '$ 14.350,00',
      inventory: '$ 62.900,00',
      stockTag: '3 almacenes',
      banks: '$ 41.640,50',
      banksTag: '3 bancos',
      orders: [
        { code: 'OV-0118', entity: 'Comercializadora Litoral, C.A.', status: 'Facturada', state: 'done' },
        { code: 'OC-0049', entity: 'Importadora Pacífico, S.A.', status: 'Pendiente', state: 'pending' },
        { code: 'OV-0117', entity: 'Supermercados Valle, C.A.', status: 'Facturada', state: 'done' }
      ],
      cashflow: [58, 72, 65, 90, 78, 86, 95]
    },
    caribe: {
      location: 'Tienda Puerto · Almacén Central',
      meta: 'Entorno USD',
      cxp: '$ 2.150,00',
      cxc: '$ 9.780,00',
      inventory: '$ 28.450,00',
      stockTag: 'Al día',
      banks: '$ 33.910,00',
      banksTag: '2 bancos',
      orders: [
        { code: 'OV-0084', entity: 'Logística Oriental, S.A.', status: 'Facturada', state: 'done' },
        { code: 'OV-0083', entity: 'Servicios Marinos, C.A.', status: 'Facturada', state: 'done' },
        { code: 'OC-0022', entity: 'Suministros Delta, C.A.', status: 'Pendiente', state: 'pending' }
      ],
      cashflow: [40, 54, 74, 66, 88, 72, 82]
    }
  };

  /* ------------------------------------------------------------------------
     2. Interactive 8-Tab Treasury Explorer Datasets
     ------------------------------------------------------------------------ */
  const TREASURY_TABS = {
    ordenes: {
      kicker: 'Pestaña 1 · Modo Compra y Modo Venta',
      title: 'Órdenes de compra y venta conectadas al expediente',
      desc: 'Emita órdenes a proveedores o pedidos de clientes con validación de stock e IVA, y convierta a factura fiscal en 1 clic.',
      bullets: [
        'Vínculo directo con el expediente del proveedor o cliente',
        'Conversión a factura fiscal en 1 clic sin doble captura',
        'Control independiente por razón social y moneda base (VES / USD)'
      ],
      highlightsTitle: 'Capacidades clave',
      tags: ['Modo Compra', 'Modo Venta', 'Validación de stock', 'IVA automático', 'PDF en expediente']
    },
    cuentas: {
      kicker: 'Pestaña 2 · Cuentas por Pagar y Cobrar',
      title: 'Control de CxP / CxC con 8 métodos de pago y cobro',
      desc: 'Supervise facturas abiertas por proveedor o cliente y registre abonos afectando bancos, caja y presupuesto en tiempo real.',
      bullets: [
        'Seguimiento de saldos pendientes y facturas abiertas en vivo',
        'Validación de disponibilidad presupuestaria antes de pagar',
        'Asiento contable automático por cada pago o cobro'
      ],
      highlightsTitle: '8 métodos soportados',
      tags: ['Pago móvil', 'Transferencia', 'Efectivo', 'Binance', 'Zelle', 'Punto de venta', 'Tarjeta', 'Cheque']
    },
    presupuestos: {
      kicker: 'Pestaña 3 · Control Presupuestario',
      title: 'Presupuestos de pago por partida y razón social',
      desc: 'Defina techos presupuestarios por empresa y supervise en vivo lo asignado, ejecutado y disponible antes de autorizar egresos.',
      bullets: [
        'Partidas presupuestarias separadas por razón social',
        'Cálculo automático de porcentaje ejecutado y saldo libre',
        'Prevención de sobregiros antes de aprobar desembolsos'
      ],
      highlightsTitle: 'Control ejecutivo',
      tags: ['Asignado vs. Ejecutado', 'Control de techo', 'Por empresa', 'Trazabilidad total']
    },
    bancos: {
      kicker: 'Pestaña 4 · Bancos y Cajas',
      title: 'Tesorería bancaria sincronizada con el libro diario',
      desc: 'Administre cuentas bancarias y cajas en VES o USD por empresa con depósitos, retiros y transferencias interbancarias.',
      bullets: [
        'Saldos de bancos y cajas enlazados al plan de cuentas',
        'Depósitos, retiros y transferencias entre cuentas propias',
        'Aislamiento completo de tesorería por razón social'
      ],
      highlightsTitle: 'Operaciones bancarias',
      tags: ['Múltiples bancos', 'Cajas VES y USD', 'Transferencias', 'Conciliación inmediata']
    },
    inventario: {
      kicker: 'Pestaña 5 · Inventario y Kardex',
      title: 'Existencias, condición fiscal y kardex por almacén',
      desc: 'Gestione productos gravables o exentos clasificados por almacén con alertas de bajo stock, ajustes auditados y costo de ventas.',
      bullets: [
        'Clasificación por almacén, ubicación y categoría',
        'Condición fiscal gravable o exenta y alertas tempranas',
        'Kardex completo de entradas, salidas y ajustes'
      ],
      highlightsTitle: 'Control logístico',
      tags: ['Multi-almacén', 'Kardex completo', 'Gravable / Exento', 'Alertas de stock']
    },
    fiscal: {
      kicker: 'Pestaña 6 · Facturación Fiscal Dinámica',
      title: 'Plantilla fiscal configurable y emisión imprimible/PDF',
      desc: 'Configure RIF, dirección, serie de control, correlativos, IVA y campos dinámicos por empresa con archivo automático en el expediente.',
      bullets: [
        'Correlativo de factura y número de control automáticos',
        'Campos dinámicos configurables en la plantilla fiscal',
        'Vista imprimible/PDF archivada en el expediente único'
      ],
      highlightsTitle: 'Configuración fiscal',
      tags: ['Serie y control', 'Alícuota IVA', 'Campos dinámicos', 'Pie legal', 'Impresión y PDF']
    },
    entregas: {
      kicker: 'Pestaña 7 · Notas de Entrega',
      title: 'Despachos y recepciones con firma de conformidad',
      desc: 'Emita notas de entrega desde órdenes o facturas, decida el impacto sobre inventario y genere comprobantes con espacio de firma.',
      bullets: [
        'Carga automática de renglones desde órdenes o facturas',
        'Control configurable de afectación de stock por almacén',
        'Respaldo imprimible con espacio de firma y estado'
      ],
      highlightsTitle: 'Logística conectada',
      tags: ['Despachos de venta', 'Recepciones', 'Firma de conformidad', 'Impacto opcional']
    },
    contabilidad: {
      kicker: 'Pestaña 8 · Contabilidad Automática',
      title: 'Plan de cuentas, mapeo de 6 procesos y libro diario',
      desc: 'Cada razón social nace con su plan de cuentas y mapeo configurable para generar asientos cuadrados automáticamente.',
      bullets: [
        'Plan de cuentas con Debe, Haber y saldo al instante',
        'Mapeo para compra, pago, venta, costo, cobro y ajuste',
        'Libro diario automático con soporte para asientos manuales'
      ],
      highlightsTitle: '6 procesos mapeados',
      tags: ['Compra', 'Pago', 'Venta', 'Costo de venta', 'Cobro', 'Ajuste inventario']
    }
  };

  /* ------------------------------------------------------------------------
     3. Interactive AI Assistant Simulator Conversations
     ------------------------------------------------------------------------ */
  const AI_CONVERSATIONS = {
    venta: [
      { role: 'user', text: '¿Cómo hago una venta que rebaje inventario y archive la factura?' },
      {
        role: 'bot',
        heading: 'En Pagos y tesorería:',
        steps: [
          'Elija empresa y pase a Modo Venta.',
          'Valide stock por almacén y marque Facturar y rebajar inventario.',
          'El asiento y el PDF se guardan solos en el expediente.'
        ]
      }
    ],
    ocr: [
      { role: 'user', text: '¿Cómo cargo un RIF sin transcribir datos a mano?' },
      {
        role: 'bot',
        heading: 'Dentro del expediente:',
        steps: [
          'Abra la categoría documental y pulse Subir documento.',
          'Adjunte el PDF o imagen y haga clic en Leer cédula / RIF.',
          'Valide V-/J-, razón social y vigencia en su propio entorno privado.'
        ]
      }
    ],
    workflow: [
      { role: 'user', text: '¿Cómo evitamos aprobaciones duplicadas en el equipo?' },
      {
        role: 'bot',
        heading: 'En Flujos de aprobación y Bandeja:',
        steps: [
          'Asigne la etapa a un rol o grupo con plazo límite.',
          'Un integrante pulsa Tomar en bandeja para evitar duplicados.',
          'Las decisiones y comentarios en rechazos quedan auditados.'
        ]
      }
    ],
    auditoria: [
      { role: 'user', text: '¿Cómo comprobamos que nadie alteró el historial?' },
      {
        role: 'bot',
        heading: 'En Auditoría e historial:',
        steps: [
          'Filtre por usuario, expediente, documento o fechas.',
          'Pulse Verificar integridad para validar el registro completo.',
          'Exporte la evidencia filtrada en CSV para auditores.'
        ]
      }
    ]
  };

  /* ------------------------------------------------------------------------
     Helper: WAI-ARIA Keyboard Arrow Navigation for Tablists
     ------------------------------------------------------------------------ */
  function bindTablistKeyboard(containerSelector, tabSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    container.addEventListener('keydown', function (event) {
      const tabs = Array.prototype.slice.call(container.querySelectorAll(tabSelector));
      const currentIndex = tabs.indexOf(document.activeElement);
      if (currentIndex === -1) return;

      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        event.preventDefault();
        tabs[nextIndex].focus();
        tabs[nextIndex].click();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Sticky Header & Accessible Mobile Menu
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('siteHeader');
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    function handleScroll() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 14);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (!navToggle || !mobileMenu) return;

    function closeMobileMenu(restoreFocus) {
      if (!mobileMenu.classList.contains('is-open')) return;
      mobileMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
      mobileMenu.setAttribute('aria-hidden', 'true');
      if (restoreFocus) navToggle.focus();
    }

    navToggle.addEventListener('click', function () {
      const willOpen = !mobileMenu.classList.contains('is-open');
      mobileMenu.classList.toggle('is-open', willOpen);
      navToggle.setAttribute('aria-expanded', String(willOpen));
      navToggle.setAttribute('aria-label', willOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
      mobileMenu.setAttribute('aria-hidden', String(!willOpen));
    });

    mobileMenu.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('click', function () {
        closeMobileMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMobileMenu(true);
    });

    document.addEventListener('click', function (event) {
      if (
        mobileMenu.classList.contains('is-open') &&
        !mobileMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMobileMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Hero Multiempresa Switcher & Notification Bell
     ------------------------------------------------------------------------ */
  function initCompanySwitcher() {
    const pills = document.querySelectorAll('[data-company]');
    const kpiCxp = document.getElementById('kpiCxp');
    const kpiCxc = document.getElementById('kpiCxc');
    const kpiInventory = document.getElementById('kpiInventory');
    const kpiStockTag = document.getElementById('kpiStockTag');
    const kpiBanks = document.getElementById('kpiBanks');
    const kpiBanksTag = document.getElementById('kpiBanksTag');
    const meta = document.getElementById('activeCompanyMeta');
    const locationBadge = document.getElementById('activeLocationBadge');
    const ordersList = document.getElementById('ordersList');
    const chart = document.getElementById('cashflowChart');

    if (!pills.length) return;

    function renderCompany(key) {
      const data = COMPANY_DATASETS[key];
      if (!data) return;

      pills.forEach(function (btn) {
        const active = btn.getAttribute('data-company') === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      if (kpiCxp) kpiCxp.textContent = data.cxp;
      if (kpiCxc) kpiCxc.textContent = data.cxc;
      if (kpiInventory) kpiInventory.textContent = data.inventory;
      if (kpiStockTag) kpiStockTag.textContent = data.stockTag;
      if (kpiBanks) kpiBanks.textContent = data.banks;
      if (kpiBanksTag) kpiBanksTag.textContent = data.banksTag;
      if (meta) meta.textContent = data.meta;
      if (locationBadge) locationBadge.textContent = data.location;

      if (ordersList) {
        ordersList.textContent = '';
        data.orders.forEach(function (item) {
          const row = document.createElement('div');
          row.className = 'order-row';

          const code = document.createElement('span');
          code.className = 'order-row__code';
          code.textContent = item.code;

          const entity = document.createElement('span');
          entity.className = 'order-row__client';
          entity.textContent = item.entity;

          const status = document.createElement('span');
          status.className = 'status-pill ' + (item.state === 'done' ? 'status-pill--done' : 'status-pill--pending');
          status.textContent = item.status;

          row.appendChild(code);
          row.appendChild(entity);
          row.appendChild(status);
          ordersList.appendChild(row);
        });
      }

      if (chart) {
        const bars = chart.querySelectorAll('.chart-bar');
        bars.forEach(function (bar, index) {
          const scale = (data.cashflow[index] || 50) / 100;
          bar.style.setProperty('--bar-scale', String(scale));
        });
      }
    }

    pills.forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderCompany(btn.getAttribute('data-company'));
      });
    });

    bindTablistKeyboard('.company-switcher', '[data-company]');
  }

  function initNotificationBell() {
    const toggle = document.getElementById('notifBellToggle');
    const popover = document.getElementById('notifPopover');
    if (!toggle || !popover) return;

    function closePopover(restoreFocus) {
      if (!popover.classList.contains('is-open')) return;
      popover.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      if (restoreFocus) toggle.focus();
    }

    toggle.addEventListener('click', function (event) {
      event.stopPropagation();
      const willOpen = !popover.classList.contains('is-open');
      popover.classList.toggle('is-open', willOpen);
      toggle.setAttribute('aria-expanded', String(willOpen));
    });

    document.addEventListener('click', function (event) {
      if (!popover.contains(event.target) && !toggle.contains(event.target)) {
        closePopover(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closePopover(true);
    });
  }

  /* ------------------------------------------------------------------------
     Interactive 8-Tab Treasury Explorer
     ------------------------------------------------------------------------ */
  function initTreasuryExplorer() {
    const tabButtons = document.querySelectorAll('[data-treasury-tab]');
    const kickerEl = document.getElementById('treasuryKicker');
    const titleEl = document.getElementById('treasuryTitle');
    const descEl = document.getElementById('treasuryDesc');
    const bulletsEl = document.getElementById('treasuryBullets');
    const highlightsTitleEl = document.getElementById('treasuryHighlightsTitle');
    const tagsEl = document.getElementById('treasuryTags');

    if (!tabButtons.length) return;

    function renderTab(tabKey) {
      const data = TREASURY_TABS[tabKey];
      if (!data) return;

      tabButtons.forEach(function (btn) {
        const active = btn.getAttribute('data-treasury-tab') === tabKey;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      if (kickerEl) kickerEl.textContent = data.kicker;
      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.desc;
      if (highlightsTitleEl) highlightsTitleEl.textContent = data.highlightsTitle;

      if (bulletsEl) {
        bulletsEl.textContent = '';
        data.bullets.forEach(function (bulletText) {
          const li = document.createElement('li');
          const icon = document.createElement('span');
          icon.className = 'check-icon check-icon--yes';
          icon.setAttribute('aria-hidden', 'true');
          icon.textContent = '\u2713';

          const text = document.createElement('span');
          text.textContent = bulletText;

          li.appendChild(icon);
          li.appendChild(text);
          bulletsEl.appendChild(li);
        });
      }

      if (tagsEl) {
        tagsEl.textContent = '';
        data.tags.forEach(function (tagText) {
          const tag = document.createElement('span');
          tag.className = 'soft-tag';
          tag.textContent = tagText;
          tagsEl.appendChild(tag);
        });
      }
    }

    tabButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderTab(btn.getAttribute('data-treasury-tab'));
      });
    });

    bindTablistKeyboard('.treasury-tabs', '[data-treasury-tab]');
  }

  /* ------------------------------------------------------------------------
     18-Module Directory Filter Tabs
     ------------------------------------------------------------------------ */
  function initModuleFilters() {
    const filterButtons = document.querySelectorAll('[data-module-filter]');
    const moduleCards = document.querySelectorAll('#modulesGrid .module-card');

    if (!filterButtons.length || !moduleCards.length) return;

    function applyFilter(selected) {
      filterButtons.forEach(function (item) {
        const active = item.getAttribute('data-module-filter') === selected;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });

      moduleCards.forEach(function (card) {
        let visible = false;
        if (selected === 'all') visible = true;
        else if (selected === 'featured') visible = card.getAttribute('data-featured') === 'true';
        else visible = card.getAttribute('data-category') === selected;
        card.classList.toggle('is-hidden', !visible);
      });
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-module-filter'));
      });
    });

    bindTablistKeyboard('.module-filters', '[data-module-filter]');
  }

  /* ------------------------------------------------------------------------
     Interactive AI Assistant Simulator
     ------------------------------------------------------------------------ */
  function initAiAssistantDemo() {
    const promptButtons = document.querySelectorAll('[data-chat-topic]');
    const chatContainer = document.getElementById('chatMessages');

    if (!promptButtons.length || !chatContainer) return;

    function renderConversation(topicKey) {
      const messages = AI_CONVERSATIONS[topicKey];
      if (!messages) return;

      promptButtons.forEach(function (btn) {
        const active = btn.getAttribute('data-chat-topic') === topicKey;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      chatContainer.textContent = '';

      messages.forEach(function (msg) {
        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble ' + (msg.role === 'user' ? 'chat-bubble--user' : 'chat-bubble--bot');

        if (msg.heading && Array.isArray(msg.steps)) {
          const strong = document.createElement('strong');
          strong.textContent = msg.heading;
          bubble.appendChild(strong);

          const ol = document.createElement('ol');
          msg.steps.forEach(function (stepText) {
            const li = document.createElement('li');
            li.textContent = stepText;
            ol.appendChild(li);
          });
          bubble.appendChild(ol);
        } else {
          bubble.textContent = msg.text;
        }

        chatContainer.appendChild(bubble);
      });
    }

    promptButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderConversation(btn.getAttribute('data-chat-topic'));
      });
    });

    bindTablistKeyboard('.ai-prompts', '[data-chat-topic]');
  }

  /* ------------------------------------------------------------------------
     Trust Tabs (Comparison vs. Role Impact)
     ------------------------------------------------------------------------ */
  function initTrustTabs() {
    const tabButtons = document.querySelectorAll('[data-trust-tab]');
    if (!tabButtons.length) return;

    function activateTab(selectedBtn) {
      tabButtons.forEach(function (btn) {
        const active = btn === selectedBtn;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));

        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) panel.hidden = !active;
      });
    }

    tabButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activateTab(btn);
      });
    });

    bindTablistKeyboard('.trust-tabs', '[data-trust-tab]');
  }

  /* ------------------------------------------------------------------------
     WCAG 2.2 AA Accessible FAQ Accordion
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      const trigger = item.querySelector('.faq-trigger');
      const panelId = trigger ? trigger.getAttribute('aria-controls') : null;
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!trigger || !panel) return;

      trigger.addEventListener('click', function () {
        const willOpen = !item.classList.contains('is-open');

        items.forEach(function (other) {
          other.classList.remove('is-open');
          const otherBtn = other.querySelector('.faq-trigger');
          const otherPanelId = otherBtn ? otherBtn.getAttribute('aria-controls') : null;
          const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.hidden = true;
        });

        item.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
        panel.hidden = !willOpen;
      });
    });
  }

  /* ------------------------------------------------------------------------
     Accessible Demo Form (FormSubmit AJAX -> linarezluisj@gmail.com + Fallback)
     ------------------------------------------------------------------------ */
  function initDemoForm() {
    const DEMO_ENDPOINT = 'https://formsubmit.co/ajax/linarezluisj@gmail.com';
    const DEMO_RECIPIENT = 'linarezluisj@gmail.com';

    const form = document.getElementById('demoForm');
    const formWrapper = document.getElementById('demoFormWrapper');
    const successBox = document.getElementById('demoFormSuccess');
    const summaryBox = document.getElementById('demoSummary');
    const resetBtn = document.getElementById('resetDemoForm');
    const submitBtn = document.getElementById('demoSubmitBtn');
    const alertBox = document.getElementById('demoFormAlert');
    const alertText = document.getElementById('demoFormAlertText');
    const mailtoFallback = document.getElementById('demoMailtoFallback');
    const interestInput = document.getElementById('interest');
    const industrySelect = document.getElementById('industry');
    const deploymentSelect = document.getElementById('deployment');
    const demoSection = document.getElementById('solicitar-demo');

    function scrollToDemoForm() {
      if (demoSection) demoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const firstInput = document.getElementById('fullName');
      if (firstInput) {
        window.setTimeout(function () {
          firstInput.focus({ preventScroll: true });
        }, 360);
      }
    }

    document.querySelectorAll('[data-select-interest]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const value = btn.getAttribute('data-select-interest');
        if (interestInput && value) interestInput.value = value;
        scrollToDemoForm();
      });
    });

    document.querySelectorAll('[data-select-industry]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const value = btn.getAttribute('data-select-industry');
        if (industrySelect && value) industrySelect.value = value;
        if (interestInput && !interestInput.value) interestInput.value = 'Demo enfocada en ' + value;
        scrollToDemoForm();
      });
    });

    if (!form) return;

    function buildMailtoUrl(payload) {
      const subject = 'Nueva solicitud de demo Flowly — ' + payload.company;
      const bodyLines = [
        'Solicitud de demostración Flowly',
        '--------------------------------',
        'Nombre y apellido: ' + payload.fullName,
        'Empresa o grupo: ' + payload.company,
        'Correo corporativo: ' + payload.email,
        'Teléfono / WhatsApp: ' + payload.phone,
        'Industria: ' + payload.industry,
        'Despliegue preferido: ' + payload.deployment,
        'Módulo o prioridad: ' + payload.interest
      ];
      return (
        'mailto:' +
        DEMO_RECIPIENT +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(bodyLines.join('\n'))
      );
    }

    function hideAlert() {
      if (!alertBox) return;
      alertBox.hidden = true;
      alertBox.classList.remove('form-alert--warn', 'form-alert--error');
      if (alertText) alertText.textContent = '';
    }

    function showAlert(variant, message, payload) {
      if (!alertBox) return;
      alertBox.classList.remove('form-alert--warn', 'form-alert--error');
      alertBox.classList.add(variant === 'warn' ? 'form-alert--warn' : 'form-alert--error');
      if (alertText) alertText.textContent = message;
      if (mailtoFallback && payload) {
        mailtoFallback.setAttribute('href', buildMailtoUrl(payload));
      }
      alertBox.hidden = false;
    }

    function renderSuccessSummary(payload) {
      hideAlert();
      if (summaryBox) {
        summaryBox.textContent = '';
        const rows = [
          ['Contacto', payload.fullName],
          ['Empresa', payload.company],
          ['Industria', payload.industry],
          ['Despliegue', payload.deployment],
          ['Correo', payload.email],
          ['Teléfono / WhatsApp', payload.phone],
          ['Prioridad', payload.interest]
        ];
        rows.forEach(function (pair) {
          const line = document.createElement('div');
          line.style.marginBottom = '4px';
          const strong = document.createElement('strong');
          strong.textContent = pair[0] + ': ';
          line.appendChild(strong);
          line.appendChild(document.createTextNode(pair[1]));
          summaryBox.appendChild(line);
        });
      }
      if (formWrapper) formWrapper.style.display = 'none';
      if (successBox) {
        successBox.classList.add('is-visible');
        if (typeof successBox.scrollIntoView === 'function') {
          successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    }

    function setError(fieldName, message) {
      const errorEl = form.querySelector('[data-error-for="' + fieldName + '"]');
      const fieldEl = form.elements[fieldName];
      if (errorEl) errorEl.textContent = message;
      if (fieldEl) fieldEl.setAttribute('aria-invalid', 'true');
    }

    function clearErrors() {
      form.querySelectorAll('.form-error').forEach(function (el) {
        el.textContent = '';
      });
      form.querySelectorAll('input, select').forEach(function (el) {
        el.setAttribute('aria-invalid', 'false');
      });
      hideAlert();
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (form._honey && form._honey.value.trim() !== '') {
        return;
      }

      clearErrors();

      const payload = {
        fullName: form.fullName.value.trim(),
        company: form.company.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        industry: form.industry.value,
        deployment: deploymentSelect ? deploymentSelect.value : 'Por definir con asesor',
        interest: form.interest.value.trim() || 'Plataforma completa (18 módulos)'
      };

      let firstInvalid = null;

      if (payload.fullName.length < 2) {
        setError('fullName', 'Ingrese su nombre y apellido.');
        firstInvalid = firstInvalid || form.fullName;
      }
      if (payload.company.length < 2) {
        setError('company', 'Ingrese el nombre de su empresa.');
        firstInvalid = firstInvalid || form.company;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email)) {
        setError('email', 'Ingrese un correo corporativo válido.');
        firstInvalid = firstInvalid || form.email;
      }
      if (payload.phone.length < 7) {
        setError('phone', 'Ingrese un teléfono o WhatsApp válido.');
        firstInvalid = firstInvalid || form.phone;
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      if (window.location.protocol === 'file:') {
        showAlert(
          'warn',
          'Esta vista previa está abierta como archivo local (file://). Para envío automático abra la página desde un servidor web (HTTP/HTTPS) o envíe su solicitud con un clic aquí:',
          payload
        );
        return;
      }

      form.setAttribute('aria-busy', 'true');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Agendando su demostración...';
      }

      window
        .fetch(DEMO_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            Nombre: payload.fullName,
            Empresa: payload.company,
            Correo: payload.email,
            Telefono: payload.phone,
            Industria: payload.industry,
            Despliegue: payload.deployment,
            Prioridad: payload.interest,
            _replyto: payload.email,
            _subject: 'Nueva solicitud de demostración Flowly — ' + payload.company + ' (' + payload.fullName + ')',
            _template: 'table',
            _captcha: 'false',
            _honey: ''
          })
        })
        .then(function (response) {
          return response
            .json()
            .catch(function () {
              return {};
            })
            .then(function (data) {
              return { ok: response.ok, data: data };
            });
        })
        .then(function (result) {
          const isSuccess =
            result.ok &&
            (result.data.success === true || result.data.success === 'true');
          const needsActivation =
            result.data &&
            typeof result.data.message === 'string' &&
            /activat/i.test(result.data.message);

          if (isSuccess || needsActivation) {
            renderSuccessSummary(payload);
          } else {
            showAlert(
              'error',
              'Para brindarle atención inmediata sin demoras de conexión, confirme su solicitud directamente con nuestro asesor comercial en un clic:',
              payload
            );
          }
        })
        .catch(function () {
          showAlert(
            'error',
            'Para brindarle atención inmediata sin demoras de conexión, confirme su solicitud directamente con nuestro asesor comercial en un clic:',
            payload
          );
        })
        .finally(function () {
          form.removeAttribute('aria-busy');
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Agendar demostración personalizada';
          }
        });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        clearErrors();
        if (successBox) successBox.classList.remove('is-visible');
        if (formWrapper) formWrapper.style.display = '';
        if (form.fullName) form.fullName.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Accessible Advisor Modal
     ------------------------------------------------------------------------ */
  function initAdvisorModal() {
    const modal = document.getElementById('advisorModal');
    const closeBtn = document.getElementById('closeAdvisorModal');
    const modalGoDemo = document.getElementById('modalGoDemo');
    const modalGoOnPremise = document.getElementById('modalGoOnPremise');
    const interestInput = document.getElementById('interest');
    const deploymentSelect = document.getElementById('deployment');

    if (!modal) return;

    let lastTrigger = null;

    function openModal(trigger) {
      lastTrigger = trigger || document.activeElement;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeModal(restoreFocus) {
      if (!modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (restoreFocus && lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    document.querySelectorAll('[data-open-advisor]').forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        event.preventDefault();
        openModal(btn);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', function () { closeModal(true); });
    modal.addEventListener('click', function (event) { if (event.target === modal) closeModal(true); });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape') closeModal(true); });
    if (modalGoDemo) modalGoDemo.addEventListener('click', function () { closeModal(false); });
    if (modalGoOnPremise) {
      modalGoOnPremise.addEventListener('click', function () {
        if (deploymentSelect) deploymentSelect.value = 'En servidores propios';
        if (interestInput) interestInput.value = 'Evaluación de despliegue en servidores propios';
        closeModal(false);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal & Dynamic Year
     ------------------------------------------------------------------------ */
  function initRevealAnimations() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -16px 0px' }
    );

    elements.forEach(function (el) { observer.observe(el); });
  }

  function initCurrentYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initCompanySwitcher();
    initNotificationBell();
    initTreasuryExplorer();
    initModuleFilters();
    initAiAssistantDemo();
    initTrustTabs();
    initFaqAccordion();
    initDemoForm();
    initAdvisorModal();
    initRevealAnimations();
    initCurrentYear();
  });
})();
