/* ==========================================================================
   Flowly — Full-System Commercial Landing Interactive Behavior
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Live Hero Multiempresa, Multi-Sucursal & Multi-Warehouse Datasets
     ------------------------------------------------------------------------ */
  const COMPANY_DATASETS = {
    andes: {
      currency: 'VES',
      location: 'Sucursal Centro · ALM-01',
      meta: 'Aislamiento total · VES',
      cxp: 'Bs 139,20',
      cxc: 'Bs 556,80',
      inventory: 'Bs 8.400,00',
      stockTag: 'Kardex al día',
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
      currency: 'USD',
      location: 'Tienda Este · ALM-NORTE',
      meta: 'Aislamiento total · USD',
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
      currency: 'USD',
      location: 'Punto de Venta Puerto · ALM-02',
      meta: 'Aislamiento total · USD',
      cxp: '$ 2.150,00',
      cxc: '$ 9.780,00',
      inventory: '$ 28.450,00',
      stockTag: 'Stock al día',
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
     2. Connected Finance 6-Step Explorer Data
     ------------------------------------------------------------------------ */
  const PIPELINE_DETAILS = {
    1: {
      label: 'Paso 1 · Origen trazable',
      text: 'Cada orden de compra o venta nace vinculada al expediente único del proveedor o cliente, evitando duplicidad de datos y asegurando trazabilidad desde el inicio.',
      impact: 'Cero doble digitación'
    },
    2: {
      label: 'Paso 2 · Facturación fiscal dinámica',
      text: 'Correlativo, serie de control, alícuota de IVA, pie legal y campos dinámicos personalizados calculados automáticamente según la plantilla de cada razón social.',
      impact: 'Cumplimiento fiscal automático'
    },
    3: {
      label: 'Paso 3 · Inventario multi-almacén y kardex',
      text: 'En Modo Compra se incrementa el stock en el almacén seleccionado; en Modo Venta se valida disponibilidad, se rebajan existencias y se calcula el costo de ventas.',
      impact: 'Kardex y alertas de stock'
    },
    4: {
      label: 'Paso 4 · Contabilidad automatizada',
      text: 'Flowly genera el asiento en el libro diario siguiendo los 6 procesos contables configurables (compra, pago, venta, costo de venta, cobro y ajuste de inventario).',
      impact: 'Libro diario al instante'
    },
    5: {
      label: 'Paso 5 · Pagos y cobros en 8 métodos',
      text: 'Registre pagos o cobros por Pago móvil, Transferencia, Efectivo, Binance, Zelle, Punto de venta, Tarjeta o Cheque, impactando bancos, cajas y presupuestos.',
      impact: 'Visibilidad real de caja'
    },
    6: {
      label: 'Paso 6 · Archivo automático con SHA-256',
      text: 'El PDF de la factura y la nota de entrega se archivan automáticamente en la categoría del expediente único, protegidos con huella SHA-256 y bitácora inmutable.',
      impact: 'Listo para auditar 24/7'
    }
  };

  /* ------------------------------------------------------------------------
     3. Interactive 8-Tab Treasury Explorer (Real PaymentsPage.tsx Tabs)
     ------------------------------------------------------------------------ */
  const TREASURY_TABS = {
    ordenes: {
      kicker: 'Pestaña 1 · Modo Compra y Modo Venta',
      title: 'Órdenes de compra y venta conectadas al expediente',
      desc: 'Emita órdenes a proveedores o pedidos de clientes seleccionando productos del catálogo con validación de stock e IVA. Facture al instante o en etapas sin volver a capturar líneas.',
      bullets: [
        'Vínculo directo con el expediente del proveedor o cliente en Casos',
        'Facturación inmediata o conversión de órdenes pendientes en 1 clic',
        'Control por razón social y moneda base (VES / USD)'
      ],
      highlightsTitle: 'Capacidades incluidas',
      tags: ['Modo Compra', 'Modo Venta', 'Validación de stock', 'IVA automático', 'Archivo PDF en expediente']
    },
    cuentas: {
      kicker: 'Pestaña 2 · Cuentas por Pagar y Cuentas por Cobrar',
      title: 'Control de CxP / CxC con 8 métodos de pago y cobro',
      desc: 'Supervise facturas abiertas por proveedor o cliente y registre abonos o liquidaciones afectando directamente la cuenta bancaria, caja y partida presupuestaria.',
      bullets: [
        'Seguimiento de saldos pendientes y facturas abiertas en tiempo real',
        'Validación de disponibilidad presupuestaria antes de emitir pagos',
        'Generación automática del asiento contable de pago o cobro'
      ],
      highlightsTitle: '8 métodos soportados',
      tags: ['Pago móvil', 'Transferencia', 'Efectivo', 'Binance', 'Zelle', 'Punto de venta', 'Tarjeta', 'Cheque']
    },
    presupuestos: {
      kicker: 'Pestaña 3 · Control Presupuestario',
      title: 'Presupuestos de pago por partida y razón social',
      desc: 'Asigne techos presupuestarios por empresa y monitoree en vivo el monto asignado, ejecutado y disponible cada vez que se registra un pago a proveedor.',
      bullets: [
        'Partidas presupuestarias independientes por cada razón social',
        'Cálculo automático de porcentaje de ejecución y saldo disponible',
        'Prevención de sobregiros antes de aprobar egresos'
      ],
      highlightsTitle: 'Control ejecutivo',
      tags: ['Asignado vs. Ejecutado', 'Control de techo', 'Por razón social', 'Trazabilidad en pagos']
    },
    bancos: {
      kicker: 'Pestaña 4 · Bancos y Cajas',
      title: 'Tesorería bancaria sincronizada con el plan de cuentas',
      desc: 'Administre múltiples cuentas bancarias y cajas en VES o USD por empresa, registrando depósitos, retiros y transferencias interbancarias con conciliación inmediata.',
      bullets: [
        'Saldos de bancos y cajas sincronizados automáticamente con contabilidad',
        'Registro de depósitos, retiros y transferencias entre cuentas propias',
        'Separación completa de tesorería por razón social'
      ],
      highlightsTitle: 'Operaciones bancarias',
      tags: ['Múltiples bancos', 'Cajas VES y USD', 'Transferencias', 'Depósitos y retiros', 'Sincronizado al diario']
    },
    inventario: {
      kicker: 'Pestaña 5 · Inventario y Kardex Multi-Almacén',
      title: 'Existencias, condición fiscal y kardex por almacén',
      desc: 'Administre productos gravables o exentos clasificados por almacén físico o lógico, con alertas de stock bajo, ajustes de entrada/salida y trazabilidad completa de movimientos.',
      bullets: [
        'Clasificación de productos por almacén (ALM-01, ALM-02) y categoría',
        'Condición fiscal por producto (gravable o exento) y alertas de bajo stock',
        'Kardex detallado de entradas, salidas, ajustes y costo de ventas'
      ],
      highlightsTitle: 'Control logístico',
      tags: ['Kardex completo', 'Multi-almacén', 'Gravable / Exento', 'Alertas bajo stock', 'Ajustes auditados']
    },
    fiscal: {
      kicker: 'Pestaña 6 · Facturación Fiscal Dinámica',
      title: 'Constructor de plantilla fiscal y emisión imprimible/PDF',
      desc: 'Configure la identidad fiscal de cada razón social (RIF, dirección, prefijo, serie de control, correlativos, IVA y pie legal) y agregue campos dinámicos personalizados en sus facturas.',
      bullets: [
        'Correlativo de factura y número de control gestionados automáticamente',
        'Campos dinámicos configurables (texto, número o fecha) en la plantilla',
        'Vista imprimible/PDF lista para entrega y archivo automático en expediente'
      ],
      highlightsTitle: 'Configuración fiscal',
      tags: ['Serie y control', 'Alícuota IVA', 'Campos dinámicos', 'Pie legal', 'Impresión y PDF']
    },
    entregas: {
      kicker: 'Pestaña 7 · Notas de Entrega',
      title: 'Despachos de venta y recepciones con firma de conformidad',
      desc: 'Emita notas de entrega desde órdenes o facturas, decida si el comprobante afecta inventario y genere un documento imprimible con espacio de firma y confirmación de entrega.',
      bullets: [
        'Carga automática de ítems desde órdenes o facturas emitidas/recibidas',
        'Control configurable de impacto en inventario al despachar o recibir',
        'Comprobante imprimible con espacio de firma y seguimiento de estado'
      ],
      highlightsTitle: 'Logística conectada',
      tags: ['Despachos de venta', 'Recepciones de compra', 'Firma de conformidad', 'Impacto opcional en stock']
    },
    contabilidad: {
      kicker: 'Pestaña 8 · Contabilidad y Mapeo por Proceso',
      title: 'Plan de cuentas, mapeo de 6 procesos y libro diario automático',
      desc: 'Cada razón social nace con su plan de cuentas (Activo, Pasivo, Patrimonio, Ingreso, Gasto) y mapeo contable configurable para generar asientos cuadrados automáticamente.',
      bullets: [
        'Plan de cuentas con totales de Debe, Haber y saldo en tiempo real',
        'Mapeo configurable para 6 procesos: compra, pago, venta, costo, cobro y ajuste',
        'Libro diario automático con soporte para asientos manuales auditados'
      ],
      highlightsTitle: '6 procesos mapeados',
      tags: ['Compra', 'Pago a proveedor', 'Venta', 'Costo de venta', 'Cobro a cliente', 'Ajuste inventario']
    }
  };

  /* ------------------------------------------------------------------------
     4. Interactive Asistente Flowly Conversations (6 Real System Topics)
     ------------------------------------------------------------------------ */
  const AI_CONVERSATIONS = {
    venta: [
      {
        role: 'user',
        text: '¿Cómo hago una venta que rebaje el inventario?'
      },
      {
        role: 'bot',
        heading: 'En Pagos y tesorería:',
        steps: [
          'Seleccione la empresa activa y cambie a Modo Venta.',
          'Pulse Nueva venta y elija los productos (Flowly valida el stock por almacén).',
          'Marque Facturar y rebajar inventario para emitir la factura fiscal y generar el asiento contable.'
        ]
      },
      {
        role: 'user',
        text: '¿Y la factura queda en el expediente?'
      },
      {
        role: 'bot',
        text: 'Sí. Al vincular el expediente del cliente o proveedor, el PDF se archiva automáticamente en su categoría configurada con huella SHA-256.'
      }
    ],
    ocr: [
      {
        role: 'user',
        text: '¿Cómo cargo un RIF o cédula sin transcribir datos manualmente?'
      },
      {
        role: 'bot',
        heading: 'Dentro del detalle del expediente:',
        steps: [
          'Seleccione la categoría documental y pulse Subir documento.',
          'Adjunte la imagen o PDF del SENIAT y haga clic en Leer cédula / RIF con OCR.',
          'Verifique el número (V-/J-), razón social, fecha de vencimiento y nivel de confianza antes de guardar.'
        ]
      },
      {
        role: 'user',
        text: '¿El documento sale hacia algún servidor externo?'
      },
      {
        role: 'bot',
        text: 'No. El procesamiento se ejecuta localmente con Tesseract en su propia instancia; el archivo nunca sale de su servidor.'
      }
    ],
    workflow: [
      {
        role: 'user',
        text: '¿Cómo funcionan las aprobaciones con SLA y colas de rol?'
      },
      {
        role: 'bot',
        heading: 'En Workflows y Tareas y bandeja:',
        steps: [
          'Diseñe el flujo multi-paso en Workflows definiendo responsables, SLA en horas y acciones (Aprobar, Rechazar o Devolver).',
          'Inicie el workflow desde un documento o expediente.',
          'Cualquier miembro del rol asignado pulsa Tomar en su bandeja para evitar trabajo duplicado y registra su decisión.'
        ]
      },
      {
        role: 'user',
        text: '¿Qué ocurre si editamos el workflow mientras hay procesos activos?'
      },
      {
        role: 'bot',
        text: 'Los procesos en curso conservan una copia de su versión original y continúan sin interrupciones.'
      }
    ],
    estructura: [
      {
        role: 'user',
        text: '¿Qué crea Flowly al registrar una nueva empresa con sucursales y almacenes?'
      },
      {
        role: 'bot',
        heading: 'En Configuración → Empresas, Sucursales y Almacenes:',
        steps: [
          'Al crear una empresa, Flowly inicializa automáticamente su plan de cuentas, mapeo contable, plantilla fiscal y cajas iniciales.',
          'En Sucursales / Tiendas registre sedes (Sucursal, Tienda o Punto de venta) y asígnelas al perfil de sus usuarios.',
          'En Almacenes cree ubicaciones (ej. ALM-01) para clasificar y filtrar el inventario por compañía.'
        ]
      },
      {
        role: 'user',
        text: '¿Se pueden mezclar datos entre razones sociales?'
      },
      {
        role: 'bot',
        text: 'No. Cada razón social mantiene su propia contabilidad, bancos, inventario, sucursales y almacenes completamente aislados.'
      }
    ],
    reportes: [
      {
        role: 'user',
        text: '¿Puedo crear un reporte que cruce datos de tesorería y exportarlo a Excel o PDF?'
      },
      {
        role: 'bot',
        heading: 'En Reportes y dashboards → Constructor de reportes:',
        steps: [
          'Elija la fuente documental (Expedientes, Documentos, Tareas) o financiera (Órdenes, CxP/CxC, Pagos, Inventario, Bancos o Notas de entrega).',
          'Seleccione columnas, filtros tipados y agrupaciones (conteo, suma, promedio, mínimo o máximo).',
          'Guarde la definición para reutilizarla y exporte en CSV, Excel (.xlsx) o PDF.'
        ]
      },
      {
        role: 'user',
        text: '¿Queda registro de quién exportó el reporte?'
      },
      {
        role: 'bot',
        text: 'Sí. Toda exportación se registra en Auditoría con usuario, fecha, hora e IP.'
      }
    ],
    auditoria: [
      {
        role: 'user',
        text: '¿Cómo comprobamos que nadie alteró el historial de auditoría?'
      },
      {
        role: 'bot',
        heading: 'En Análisis y control → Auditoría:',
        steps: [
          'Filtre por actor, acción, expediente, documento o rango de fechas.',
          'Pulse el botón de verificación criptográfica para recorrer la cadena de hashes SHA-256 de su organización.',
          'Exporte la evidencia filtrada en CSV para auditores internos o externos.'
        ]
      },
      {
        role: 'user',
        text: '¿Es posible editar o borrar un evento desde la base de datos?'
      },
      {
        role: 'bot',
        text: 'No. Un trigger de PostgreSQL bloquea UPDATE, DELETE y TRUNCATE sobre la bitácora, garantizando inmutabilidad real.'
      }
    ]
  };

  /* ------------------------------------------------------------------------
     Sticky Header & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('siteHeader');
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    function handleScroll() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (navToggle && mobileMenu) {
      navToggle.addEventListener('click', function () {
        const isOpen = mobileMenu.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
        mobileMenu.setAttribute('aria-hidden', String(!isOpen));
      });

      mobileMenu.querySelectorAll('a, button').forEach(function (el) {
        el.addEventListener('click', function () {
          mobileMenu.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
          mobileMenu.setAttribute('aria-hidden', 'true');
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Hero Multiempresa Switcher & Live Notification Bell Preview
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
          const height = data.cashflow[index] || 50;
          bar.style.height = height + '%';
        });
      }
    }

    pills.forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderCompany(btn.getAttribute('data-company'));
      });
    });
  }

  function initNotificationBell() {
    const toggle = document.getElementById('notifBellToggle');
    const popover = document.getElementById('notifPopover');
    if (!toggle || !popover) return;

    function closePopover() {
      popover.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function (event) {
      event.stopPropagation();
      const willOpen = !popover.classList.contains('is-open');
      popover.classList.toggle('is-open', willOpen);
      toggle.setAttribute('aria-expanded', String(willOpen));
    });

    document.addEventListener('click', function (event) {
      if (!popover.contains(event.target) && event.target !== toggle) {
        closePopover();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closePopover();
      }
    });
  }

  /* ------------------------------------------------------------------------
     18-Module Suite Category Filter Tabs
     ------------------------------------------------------------------------ */
  function initModuleFilters() {
    const filterButtons = document.querySelectorAll('[data-module-filter]');
    const moduleCards = document.querySelectorAll('#modulesGrid .module-card');

    if (!filterButtons.length || !moduleCards.length) return;

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const selected = btn.getAttribute('data-module-filter');

        filterButtons.forEach(function (item) {
          const active = item === btn;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-selected', String(active));
        });

        moduleCards.forEach(function (card) {
          const cat = card.getAttribute('data-category');
          const visible = selected === 'all' || cat === selected;
          card.classList.toggle('is-hidden', !visible);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Connected Finance 6-Step Interactive Pipeline
     ------------------------------------------------------------------------ */
  function initPipelineExplorer() {
    const stepButtons = document.querySelectorAll('[data-step]');
    const labelEl = document.getElementById('pipelineDetailLabel');
    const textEl = document.getElementById('pipelineDetailText');
    const impactEl = document.getElementById('pipelineDetailImpact');

    if (!stepButtons.length) return;

    stepButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const stepId = btn.getAttribute('data-step');
        const info = PIPELINE_DETAILS[stepId];
        if (!info) return;

        stepButtons.forEach(function (item) {
          const active = item === btn;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-selected', String(active));
        });

        if (labelEl) labelEl.textContent = info.label;
        if (textEl) textEl.textContent = info.text;
        if (impactEl) impactEl.textContent = info.impact;
      });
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
          icon.className = 'check-list__icon check-list__icon--yes';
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
  }

  /* ------------------------------------------------------------------------
     Interactive Asistente Flowly Simulator (6 Topics)
     ------------------------------------------------------------------------ */
  function initAiAssistantDemo() {
    const promptButtons = document.querySelectorAll('[data-chat-topic]');
    const chatContainer = document.getElementById('chatMessages');

    if (!promptButtons.length || !chatContainer) return;

    function renderConversation(topicKey) {
      const messages = AI_CONVERSATIONS[topicKey];
      if (!messages) return;

      promptButtons.forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-chat-topic') === topicKey);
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

      chatContainer.scrollTop = 0;
    }

    promptButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderConversation(btn.getAttribute('data-chat-topic'));
      });
    });
  }

  /* ------------------------------------------------------------------------
     FAQ Accordion
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(function (item) {
      const trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', function () {
        const willOpen = !item.classList.contains('is-open');
        items.forEach(function (other) {
          other.classList.remove('is-open');
          const otherBtn = other.querySelector('.faq-trigger');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });
        item.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
      });
    });
  }

  /* ------------------------------------------------------------------------
     Contextual Demo Pre-Fill + Form Validation
     ------------------------------------------------------------------------ */
  function initDemoForm() {
    const form = document.getElementById('demoForm');
    const formWrapper = document.getElementById('demoFormWrapper');
    const successBox = document.getElementById('demoFormSuccess');
    const summaryBox = document.getElementById('demoSummary');
    const resetBtn = document.getElementById('resetDemoForm');
    const interestInput = document.getElementById('interest');
    const industrySelect = document.getElementById('industry');
    const deploymentSelect = document.getElementById('deployment');
    const demoSection = document.getElementById('solicitar-demo');

    function scrollToDemoForm() {
      if (demoSection) {
        demoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      const firstInput = document.getElementById('fullName');
      if (firstInput) {
        window.setTimeout(function () {
          firstInput.focus({ preventScroll: true });
        }, 450);
      }
    }

    document.querySelectorAll('[data-select-interest]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const value = btn.getAttribute('data-select-interest');
        if (interestInput && value) {
          interestInput.value = value;
        }
        scrollToDemoForm();
      });
    });

    document.querySelectorAll('[data-select-industry]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const value = btn.getAttribute('data-select-industry');
        if (industrySelect && value) {
          industrySelect.value = value;
        }
        if (interestInput && !interestInput.value) {
          interestInput.value = 'Demo enfocada en ' + value;
        }
        scrollToDemoForm();
      });
    });

    if (!form) return;

    function setError(fieldName, message) {
      const errorEl = form.querySelector('[data-error-for="' + fieldName + '"]');
      if (errorEl) errorEl.textContent = message;
    }

    function clearErrors() {
      form.querySelectorAll('.form-error').forEach(function (el) {
        el.textContent = '';
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearErrors();

      const fullName = form.fullName.value.trim();
      const company = form.company.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const industry = form.industry.value;
      const companiesCount = form.companiesCount.value;
      const deployment = deploymentSelect ? deploymentSelect.value : 'Por definir con asesor';
      const interest = form.interest.value.trim() || 'Plataforma completa (18 módulos)';

      let isValid = true;

      if (fullName.length < 2) {
        setError('fullName', 'Ingrese su nombre y apellido.');
        isValid = false;
      }

      if (company.length < 2) {
        setError('company', 'Ingrese el nombre de su empresa.');
        isValid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailPattern.test(email)) {
        setError('email', 'Ingrese un correo corporativo válido.');
        isValid = false;
      }

      if (phone.length < 7) {
        setError('phone', 'Ingrese un teléfono o WhatsApp de contacto.');
        isValid = false;
      }

      if (!isValid) return;

      if (summaryBox) {
        summaryBox.textContent = '';
        const rows = [
          ['Contacto', fullName],
          ['Empresa', company + ' (' + companiesCount + ')'],
          ['Industria', industry],
          ['Despliegue', deployment],
          ['Correo', email],
          ['Prioridad', interest]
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
      if (successBox) successBox.classList.add('is-visible');
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        clearErrors();
        if (successBox) successBox.classList.remove('is-visible');
        if (formWrapper) formWrapper.style.display = '';
      });
    }
  }

  /* ------------------------------------------------------------------------
     Advisor Modal
     ------------------------------------------------------------------------ */
  function initAdvisorModal() {
    const modal = document.getElementById('advisorModal');
    const closeBtn = document.getElementById('closeAdvisorModal');
    const modalGoDemo = document.getElementById('modalGoDemo');
    const modalGoOnPremise = document.getElementById('modalGoOnPremise');
    const interestInput = document.getElementById('interest');
    const deploymentSelect = document.getElementById('deployment');

    if (!modal) return;

    function openModal() {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-open-advisor]').forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        event.preventDefault();
        openModal();
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeModal();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });

    if (modalGoDemo) {
      modalGoDemo.addEventListener('click', function () {
        closeModal();
      });
    }

    if (modalGoOnPremise) {
      modalGoOnPremise.addEventListener('click', function () {
        if (deploymentSelect) {
          deploymentSelect.value = 'On-Premise (Docker / MinIO)';
        }
        if (interestInput) {
          interestInput.value = 'Evaluación de despliegue On-Premise (Docker / MinIO / Offline)';
        }
        closeModal();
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
      elements.forEach(function (el) {
        el.classList.add('is-visible');
      });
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
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initCurrentYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initCompanySwitcher();
    initNotificationBell();
    initModuleFilters();
    initPipelineExplorer();
    initTreasuryExplorer();
    initAiAssistantDemo();
    initFaqAccordion();
    initDemoForm();
    initAdvisorModal();
    initRevealAnimations();
    initCurrentYear();
  });
})();
