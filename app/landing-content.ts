// Contenido principal de la landing.
export const landingMarkup = `<div class="cursor-glow" aria-hidden="true"></div>

<!-- ================= HEADER ================= -->
<header>
  <nav>
    <div class="logo">
      <img class="brand-logo" src="/assets/argos-logo.png" alt="ARGOS Centinela">
    </div>
    <div class="nav-links">
      <a href="#problema">Por qué</a>
      <a href="#funciona">Cómo funciona</a>
      <a href="#modulos">Módulos</a>
      <a href="#servicios">Servicios</a>
      <a href="#faq">Preguntas</a>
    </div>
    <button class="nav-toggle" aria-label="Abrir menú" aria-expanded="false">☰</button>
    <a href="#demo" class="nav-cta">Solicitar demo</a>
  </nav>
</header>

<!-- ================= HERO ================= -->
<section class="hero">
  <div class="scan-beam"></div>
  <div class="hero-tech-label">ARGOS / CONTROL NODE 01</div>
  <div class="wrap hero-grid">
    <div>
      <div class="eyebrow"><span class="dot"></span> SOFTWARE DE CONTROL DE CONTRATISTAS</div>
      <h1>El acceso de tus contratistas, <span class="accent">siempre verificado.</span></h1>
      <p class="lead">RGOS Centinela valida documentación, controla accesos y 
monitorea el cumplimiento normativo (SCTR, CAMO, 
capacitaciones) de cada persona que entra a tus 
instalaciones — en tiempo real y sin hojas de cálculo.asdasdas</p>
      <div class="hero-actions">
        <a href="#demo" class="btn btn-primary">Solicitar una demo →</a>
        <a href="#funciona" class="btn btn-ghost">Ver cómo funciona</a>
      </div>
      <div class="hero-stats">
        <div class="hero-stat">
          <div class="num"><span>+1,000</span></div>
          <div class="label">personas habilitadas</div>
        </div>
        <div class="hero-stat">
          <div class="num"><span>4</span> empresas</div>
          <div class="label">líderes ya confían en ARGOS</div>
        </div>
        <div class="hero-stat">
          <div class="num"><span>100%</span></div>
          <div class="label">trazabilidad documentada</div>
        </div>
      </div>
    </div>

    <div class="badge-wrap" data-reveal="right">
      <div class="badge" aria-label="Credencial ARGOS de Pedro López Cruz, contratista habilitado">
        <div class="badge-top">
          <img class="badge-logo-img" src="/assets/argos-logo.png" alt="ARGOS">
          <div class="badge-chip" aria-hidden="true"></div>
        </div>
        <div class="badge-photo">
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>
        </div>
        <div class="badge-name">Pedro López Cruz</div>
        <div class="badge-role">Contratista · Mantenimiento</div>
        <div class="badge-row">
          <span>ID 00231-PE</span>
          <span class="status-pill"><span class="dot"></span> HABILITADO</span>
        </div>
      </div>
      <div class="badge-float f1"><span class="ic">✓</span> SCTR vigente</div>
      <div class="badge-float f2"><span class="ic warn">!</span> Capacitación vence en 3 días</div>
    </div>
  </div>
</section>

<section class="system-ribbon" aria-label="Capacidades del sistema">
  <div class="track">
    <div class="item">Control documental en tiempo real</div>
    <div class="item">SCTR · CAMO · Capacitaciones</div>
    <div class="item">Acceso QR / biométrico</div>
    <div class="item">Alertas de vencimiento</div>
    <div class="item">Trazabilidad para auditorías</div>
    <div class="item">Validación con IA + revisión humana</div>
    <div class="item">Control documental en tiempo real</div>
    <div class="item">SCTR · CAMO · Capacitaciones</div>
    <div class="item">Acceso QR / biométrico</div>
    <div class="item">Alertas de vencimiento</div>
    <div class="item">Trazabilidad para auditorías</div>
    <div class="item">Validación con IA + revisión humana</div>
  </div>
</section>

<!-- ================= PROBLEMA ================= -->
<section class="problem" id="problema">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <div class="eyebrow-line">El riesgo de no controlar</div>
      <h2>Cada contratista sin validar es una exposición</h2>
      <p>El control manual con Excel y carpetas físicas no escala — y cualquier vacío de documentación se traduce en riesgo legal, operativo y reputacional.</p>
    </div>
    <div class="problem-grid">
      <div class="problem-card" data-reveal>
        <div class="pic"><img src="/assets/risk-multas.png" alt="Alerta de incumplimiento y multas"></div>
        <h3>Multas por incumplimiento SST</h3>
        <p>SUNAFIL sanciona a empresas que permiten el ingreso de personal sin SCTR, certificados médicos o capacitaciones vigentes — incluso si el contratista es responsable directo.</p>
      </div>
      <div class="problem-card" data-reveal>
        <div class="pic"><img src="/assets/risk-accidente-terceros.png" alt="Accidente laboral de personal tercero"></div>
        <h3>Accidentes con terceros</h3>
        <p>El personal externo representa una alta proporción de accidentes laborales — muchas veces por desconocimiento de protocolos internos de seguridad.</p>
      </div>
      <div class="problem-card" data-reveal>
        <div class="pic"><img src="/assets/risk-reporte.png" alt="Auditoría y revisión de reportes"></div>
        <h3>Auditorías que toman semanas</h3>
        <p>Reunir certificados, vencimientos y evidencias de capacitación a mano consume horas de tu equipo de SST en cada auditoría o visita de cliente.</p>
      </div>
    </div>
  </div>
</section>

<!-- ================= CÓMO FUNCIONA ================= -->
<section class="flow" id="funciona">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <div class="eyebrow-line">Cómo funciona</div>
      <h2>De la documentación al acceso, en automático</h2>
      <p>ARGOS conecta cada paso del ciclo de vida de un contratista — desde su registro hasta su salida — en un solo flujo controlado.</p>
    </div>
    <div class="flow-steps">
      <div class="flow-step" data-reveal>
        <div class="step-num">01 · REGISTRO</div>
        <h3>El contratista se da de alta</h3>
        <p>Carga sus datos y documentación (SCTR, CAMO, certificados, capacitaciones) directamente en la plataforma.</p>
        <div class="arrow">→</div>
      </div>
      <div class="flow-step" data-reveal>
        <div class="step-num">02 · VALIDACIÓN</div>
        <h3>ARGOS revisa el cumplimiento</h3>
        <p>El sistema —y nuestro equipo de validación— verifica vigencia, requisitos legales y alerta sobre documentos incompletos.</p>
        <div class="arrow">→</div>
      </div>
      <div class="flow-step" data-reveal>
        <div class="step-num">03 · HABILITACIÓN</div>
        <h3>Acceso biométrico o QR</h3>
        <p>Solo el personal habilitado puede ingresar a tus instalaciones. El acceso se otorga o bloquea automáticamente.</p>
        <div class="arrow">→</div>
      </div>
      <div class="flow-step" data-reveal>
        <div class="step-num">04 · MONITOREO</div>
        <h3>Control continuo</h3>
        <p>Dashboards, alertas de vencimiento y reportes listos para auditoría — sin que tu equipo tenga que perseguir papeles.</p>
      </div>
    </div>
    <div class="product-showcase" data-reveal>
      <div class="product-screens">
        <img class="screen-mobile" src="/assets/argos-vista-cel.png" alt="Vista móvil de homologación en ARGOS">
        <img class="screen-desktop" src="/assets/argos-vista-escritorio.png" alt="Dashboard de ARGOS en computadora">
      </div>
    </div>
  </div>
</section>

<!-- ================= MÓDULOS ================= -->
<section class="modules" id="modulos">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <div class="eyebrow-line">Módulos de ARGOS Centinela</div>
      <h2>Una plataforma, personalizable a tu operación</h2>
      <p>Activa los módulos que tu empresa necesita. Todos trabajan en conjunto sobre la misma base de datos de contratistas.</p>
    </div>
    <div class="modules-grid">

      <div class="module-card" data-reveal>
        <div class="module-icon"><img src="/assets/module-documental.png" alt="Gestión documental"></div>
        <h3>Gestión documental inteligente</h3>
        <p>Centraliza SCTR, CAMO, certificados médicos y capacitaciones, con alertas automáticas antes de cada vencimiento.</p>
        <span class="module-tag">Cumplimiento</span>
      </div>

      <div class="module-card" data-reveal>
        <div class="module-icon"><img src="/assets/module-vetados.png" alt="Gestión de vetados"></div>
        <h3>Gestión de vetados</h3>
        <p>Bloquea automáticamente el reingreso de personal sancionado o no apto, en todas tus sedes a la vez.</p>
        <span class="module-tag">Seguridad</span>
      </div>

      <div class="module-card" data-reveal>
        <div class="module-icon"><img src="/assets/module-reporteria.png" alt="Reportería personalizada"></div>
        <h3>Reportería personalizada</h3>
        <p>Genera reportes a la medida de tu auditor, cliente o gerencia — sin armar tablas a mano.</p>
        <span class="module-tag">Visibilidad</span>
      </div>

      <div class="module-card" data-reveal>
        <div class="module-icon"><img src="/assets/module-monitoreo.png" alt="Monitoreo de capacitación"></div>
        <h3>Monitoreo de capacitación con reconocimiento</h3>
        <p>Verifica asistencia real a las inducciones de seguridad mediante reconocimiento facial.</p>
        <span class="module-tag">Capacitación</span>
      </div>

      <div class="module-card" data-reveal>
        <div class="module-icon"><img src="/assets/module-notificacion.png" alt="Alertas y notificaciones"></div>
        <h3>Alertas y notificaciones</h3>
        <p>Avisos automáticos a contratistas y supervisores sobre documentos por vencer o bloqueos de acceso.</p>
        <span class="module-tag">Automatización</span>
      </div>

      <div class="module-card" data-reveal>
        <div class="module-icon"><img src="/assets/module-asistencia.png" alt="Control de asistencia"></div>
        <h3>Control de asistencia y horas hombre</h3>
        <p>Registro automático de horas trabajadas por contratista, listo para reportes de planilla y SST.</p>
        <span class="module-tag">Operación</span>
      </div>

      <div class="module-card" data-reveal>
        <div class="module-icon"><img src="/assets/module-kpi.png" alt="Indicadores KPI"></div>
        <h3>KPI's y dashboard personalizado</h3>
        <p>Visualiza en un solo panel cuántas personas están habilitadas, vencidas o pendientes de revisión.</p>
        <span class="module-tag">Cumplimiento</span>
      </div>

      <div class="module-card" data-reveal>
        <div class="module-icon"><img src="/assets/module-sanciones.png" alt="Gestión de sanciones"></div>
        <h3>Gestión de sanciones y reincidencias</h3>
        <p>Historial completo de incidencias por persona y por empresa contratista, con trazabilidad total.</p>
        <span class="module-tag">Seguridad</span>
      </div>

      <div class="module-card" data-reveal>
        <div class="module-icon"><img src="/assets/module-biometrico-qr.png" alt="Acceso biométrico y QR"></div>
        <h3>Control de acceso biométrico QR</h3>
        <p>Validación de identidad y habilitación en segundos, en garita, sin papeleo ni colas.</p>
        <span class="module-tag">Acceso</span>
      </div>

    </div>
  </div>
</section>

<!-- ================= DIFERENCIADORES / SERVICIOS ================= -->
<section class="diff" id="servicios">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <div class="eyebrow-line">Más que un software</div>
      <h2>Un equipo detrás de cada validación</h2>
      <p>ARGOS no solo automatiza: nuestro equipo OIS Global se encarga de la revisión documental y del soporte directo a tus contratistas.</p>
    </div>

    <div class="diff-block">
      <div class="diff-content" data-reveal="left">
        <div class="diff-eyebrow">Equipo de validación</div>
        <h3>Revisamos cada documento por ti</h3>
        <p class="desc">Nuestro equipo especializado valida y administra los documentos de tus contratistas (SCTR, certificados médicos, capacitaciones, seguros), para que tu equipo de SST se enfoque en lo que importa: la prevención en campo.</p>
        <ul class="diff-benefits">
          <li><span class="check">✓</span> Menor carga administrativa para tu personal interno.</li>
          <li><span class="check">✓</span> Cumplimiento normativo asegurado, sin vacíos.</li>
          <li><span class="check">✓</span> Alertas y reportes listos para auditorías en cualquier momento.</li>
          <li><span class="check">✓</span> Especialistas de OIS Global revisando documentación en tiempo real.</li>
        </ul>
      </div>
      <div class="diff-visual supplied-visual" data-reveal="right"><img src="/assets/service-equipo-ois.png" alt="Equipo especializado de validación documental OIS Global"></div>
    </div>

    <div class="diff-block reverse">
      <div class="diff-content" data-reveal="left">
        <div class="diff-eyebrow">Soporte directo</div>
        <h3>Tus contratistas, acompañados — no tu equipo saturado</h3>
        <p class="desc">Ponemos a disposición una central de atención directa para contratistas y empresas proveedoras, resolviendo dudas sobre el sistema y el estado de su habilitación.</p>
        <ul class="diff-benefits">
          <li><span class="check">✓</span> Acompañamiento directo a contratistas: no saturan a tu equipo.</li>
          <li><span class="check">✓</span> Atención rápida para resolver bloqueos o incidencias.</li>
          <li><span class="check">✓</span> Tranquilidad de que tus contratistas siempre saben qué hacer.</li>
        </ul>
      </div>
      <div class="diff-visual supplied-visual" data-reveal="right"><img src="/assets/service-atencion-ois.png" alt="Central de atención directa para contratistas"></div>
    </div>

    <div class="diff-block">
      <div class="diff-content" data-reveal="left">
        <div class="diff-eyebrow">Nuevo · Validación con Inteligencia Artificial</div>
        <h3>IA que valida documentos en segundos, no en horas</h3>
        <p class="desc">Sumamos un motor de validación documental con Inteligencia Artificial que analiza SCTR, certificados médicos y capacitaciones al momento de la carga, detectando vencimientos, inconsistencias o documentos ilegibles antes de que lleguen a revisión humana.</p>
        <ul class="diff-benefits">
          <li><span class="check">✓</span> Lectura y verificación automática de datos clave (vigencia, RUC, nombre, tipo de documento).</li>
          <li><span class="check">✓</span> Detección instantánea de documentos vencidos, adulterados o incompletos.</li>
          <li><span class="check">✓</span> Reduce el tiempo de validación de horas a minutos, con doble revisión del equipo OIS Global.</li>
          <li><span class="check">✓</span> Menos errores humanos y mayor trazabilidad en cada expediente.</li>
        </ul>
      </div>
      <div class="diff-visual ai-visual supplied-visual" data-reveal="right"><img src="/assets/service-ia.png" alt="Inteligencia artificial de ARGOS validando documentos"></div>
    </div>
  </div>
</section>

<!-- ================= PROOF ================= -->
<section class="proof">
  <div class="wrap">
    <div class="section-head" style="margin-bottom:0;">
      <div class="eyebrow-line">Confianza</div>
      <h2>Empresas que ya controlan su acceso con ARGOS</h2>
    </div>
    <div class="logo-row" aria-label="Empresas que confían en ARGOS">
      <div class="client-logo-card" data-reveal><img src="/assets/logo-tasa.png" alt="TASA" loading="lazy"></div>
      <div class="client-logo-card" data-reveal><img src="/assets/logo-diamante.png" alt="Pesquera Diamante" loading="lazy"></div>
      <div class="client-logo-card" data-reveal><img src="/assets/logo-medifarma.png" alt="Medifarma" loading="lazy"></div>
      <div class="client-logo-card" data-reveal><img src="/assets/logo-olympic.png" alt="Olympic Energía del Norte del Perú" loading="lazy"></div>
    </div>
  </div>
</section>

<!-- ================= FAQ ================= -->
<section class="faq" id="faq">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <div class="eyebrow-line">Preguntas frecuentes</div>
      <h2>Todo lo que necesitas saber antes de empezar</h2>
    </div>
    <div class="faq-list">

      <div class="faq-item" data-reveal>
        <button class="faq-q">¿ARGOS se adapta al tamaño de mi empresa? <span class="plus">+</span></button>
        <div class="faq-a"><div>Sí. ARGOS es modular: puedes activar solo lo que necesitas hoy (por ejemplo, gestión documental y control de acceso) y sumar módulos como reportería, KPIs o reconocimiento facial cuando tu operación lo requiera.</div></div>
      </div>

      <div class="faq-item" data-reveal>
        <button class="faq-q">¿Cuánto tiempo toma la implementación? <span class="plus">+</span></button>
        <div class="faq-a"><div>El tiempo depende del número de sedes y contratistas a migrar. En una sesión de demo personalizada te damos un cronograma estimado según tu caso, con acompañamiento de nuestro equipo durante toda la puesta en marcha.</div></div>
      </div>

      <div class="faq-item" data-reveal>
        <button class="faq-q">¿Qué pasa con los documentos que ya tenemos en Excel o físicos? <span class="plus">+</span></button>
        <div class="faq-a"><div>Nuestro equipo de validación te ayuda a migrar y digitalizar la información existente, para que arranques con tu base de contratistas ya organizada dentro de ARGOS.</div></div>
      </div>

      <div class="faq-item" data-reveal>
        <button class="faq-q">¿El control de acceso funciona sin internet en planta? <span class="plus">+</span></button>
        <div class="faq-a"><div>El módulo de acceso biométrico/QR puede operar de forma local en garita y sincronizar la información cuando hay conexión disponible, asegurando continuidad operativa.</div></div>
      </div>

      <div class="faq-item" data-reveal>
        <button class="faq-q">¿Cómo se cotiza ARGOS Centinela? <span class="plus">+</span></button>
        <div class="faq-a"><div>El precio depende de los módulos activados, el número de contratistas a gestionar y si incluyes el servicio de validación documental con nuestro equipo. Agenda una sesión y te preparamos una propuesta a medida.</div></div>
      </div>

    </div>
  </div>
</section>

<!-- ================= FINAL CTA / DEMO ================= -->
<section class="final-cta" id="demo">
  <div class="wrap">
    <h2>Conoce ARGOS Centinela en una sesión personalizada</h2>
    <p>Agenda una demo gratuita y te mostramos cómo automatizar el control de tus contratistas en tu operación específica.</p>
    <form class="final-form" id="demo-form" novalidate>
      <div class="form-grid">
        <input type="text" name="firstName" autocomplete="given-name" placeholder="Nombre *" required>
        <input type="text" name="lastName" autocomplete="family-name" placeholder="Apellido *" required>
      </div>
      <div class="form-grid form-contact-row">
        <input type="email" name="email" autocomplete="email" placeholder="Email *" required>
        <div class="phone-country-group">
          <div class="country-compact" data-flag="">
            <div class="country-select-face" aria-hidden="true">
              <span class="country-flag-visual"></span>
              <span class="country-chevron">⌄</span>
            </div>
            <select name="country" aria-label="Seleccionar país" required>
              <option value="" data-flag="" disabled selected>Seleccionar país</option>
              <option value="Perú" data-flag="pe" data-dial="+51">Perú (+51)</option>
              <option value="Colombia" data-flag="co" data-dial="+57">Colombia (+57)</option>
              <option value="Chile" data-flag="cl" data-dial="+56">Chile (+56)</option>
              <option value="México" data-flag="mx" data-dial="+52">México (+52)</option>
              <option value="Otro" data-flag="other" data-dial="">Otro país</option>
            </select>
          </div>
          <input type="tel" name="phone" autocomplete="tel" inputmode="tel" placeholder="Celular *" required>
        </div>
      </div>
      <div class="form-grid">
        <input type="text" name="role" autocomplete="organization-title" placeholder="Cargo en la empresa *" required>
        <input type="text" name="company" autocomplete="organization" placeholder="Nombre de la empresa *" required>
      </div>
      <button type="submit" class="btn btn-primary">Solicitar mi demo gratuita →</button>
      <div class="final-note" id="form-status" role="status" aria-live="polite">Respondemos en menos de 24 horas hábiles. Sin compromiso.</div>
    </form>
  </div>
</section>

<!-- ================= FOOTER ================= -->
<footer>
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-col">
        <img class="footer-logo" src="/assets/argos-logo.png" alt="ARGOS Centinela">
        <p>Un producto de Organización Iberoamericana de Seguridad (OIS Global).</p>
      </div>
      <div class="footer-col">
        <h4>Contacto</h4>
        <p>Calle Manuel Gonzales Olaechea 333, San Isidro, Lima - Perú</p>
        <p>Central OIS: (01) 7410163</p>
        <a href="mailto:informes@oisglobal.org">informes@oisglobal.org</a>
      </div>
      <div class="footer-col">
        <h4>Horario</h4>
        <p>Lunes a Viernes: 8:00 - 17:00</p>
        <p>Sábado: 8:00 - 12:00</p>
      </div>
    </div>
    <div class="footer-bottom">© 2026 Organización Iberoamericana de Seguridad — ARGOS Centinela</div>
  </div>
</footer>`;