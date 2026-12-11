(function () {
  "use strict";

  const state = {
    alumnos: [],
    equipos: [],
    activos: [],
    grupos: [],
    activeTab: "prestar",
    selectedEquipo: null,
    credencial: false,
    newItemUnique: true,
    pendingControl: "",
    isLoading: false,
    scannerInstance: null,
    scannerRunning: false,
    scanHandling: false,
    replacingLoan: null,
    replaceSelectedEquipo: null,
    manageMode: false,
    pendingDeleteEquipo: null
  };

  // DOM References
  const el = {
    headerTitle: document.getElementById("header-title"),
    headerSubtitle: document.getElementById("header-subtitle"),
    statusPill: document.getElementById("status-pill"),
    statusText: document.getElementById("status-text"),
    btnSync: document.getElementById("btn-sync"),
    toastContainer: document.getElementById("toast-container"),

    viewPrestar: document.getElementById("view-prestar"),
    viewActivos: document.getElementById("view-activos"),
    prestarCtaBar: document.getElementById("prestar-cta-bar"),
    tabPrestar: document.getElementById("tab-prestar"),
    tabActivos: document.getElementById("tab-activos"),
    navBadge: document.getElementById("nav-badge"),

    btnScan: document.getElementById("btn-scan"),
    studentSearch: document.getElementById("student-search"),
    btnClearStudent: document.getElementById("btn-clear-student"),
    autocompleteList: document.getElementById("autocomplete-list"),
    studentGroup: document.getElementById("student-group"),
    gruposDatalist: document.getElementById("grupos-datalist"),
    toggleCredential: document.getElementById("toggle-credential"),
    toggleCredentialLabel: document.getElementById("toggle-credential-label"),

    equipmentGrid: document.getElementById("equipment-grid"),
    selectedCounter: document.getElementById("selected-counter"),
    btnManageItems: document.getElementById("btn-manage-items"),
    btnManageItemsLabel: document.getElementById("btn-manage-items-label"),
    btnRegisterLoan: document.getElementById("btn-register-loan"),

    loanFilter: document.getElementById("loan-filter"),
    loansList: document.getElementById("loans-list"),

    modalNewItem: document.getElementById("modal-new-item"),
    btnCloseNewItem: document.getElementById("btn-close-new-item"),
    formNewItem: document.getElementById("form-new-item"),
    newItemName: document.getElementById("new-item-name"),
    toggleUnique: document.getElementById("toggle-unique"),
    toggleUniqueLabel: document.getElementById("toggle-unique-label"),
    btnSaveNewItem: document.getElementById("btn-save-new-item"),

    modalScanner: document.getElementById("modal-scanner"),
    btnCloseScanner: document.getElementById("btn-close-scanner"),
    btnCancelScanner: document.getElementById("btn-cancel-scanner"),
    scannerStatus: document.getElementById("scanner-status"),

    modalNewStudent: document.getElementById("modal-new-student"),
    btnCloseNewStudent: document.getElementById("btn-close-new-student"),
    formNewStudent: document.getElementById("form-new-student"),
    newStudentControlDisplay: document.getElementById("new-student-control-display"),
    newStudentName: document.getElementById("new-student-name"),
    newStudentGroup: document.getElementById("new-student-group"),
    btnSaveNewStudent: document.getElementById("btn-save-new-student"),

    modalReplaceItem: document.getElementById("modal-replace-item"),
    btnCloseReplace: document.getElementById("btn-close-replace"),
    formReplaceItem: document.getElementById("form-replace-item"),
    replaceStudentMeta: document.getElementById("replace-student-meta"),
    replaceOldItem: document.getElementById("replace-old-item"),
    replaceNewItem: document.getElementById("replace-new-item"),
    replaceEquipmentGrid: document.getElementById("replace-equipment-grid"),
    replaceReasonChips: document.getElementById("replace-reason-chips"),
    replaceMotivo: document.getElementById("replace-motivo"),
    btnConfirmReplace: document.getElementById("btn-confirm-replace"),

    modalDeleteItem: document.getElementById("modal-delete-item"),
    btnCloseDelete: document.getElementById("btn-close-delete"),
    btnCancelDelete: document.getElementById("btn-cancel-delete"),
    btnConfirmDelete: document.getElementById("btn-confirm-delete"),
    deleteItemName: document.getElementById("delete-item-name")
  };

  // Icons SVG helpers
  const ICONS = {
    laptop: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
    tool: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    lock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    checkCircle: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>`,
    plus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    badge: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h2"/><path d="M15 12h2"/><path d="M7 16h10"/></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    swap: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 8 16 13"/><line x1="21" y1="8" x2="9" y2="8"/><polyline points="8 21 3 16 8 11"/><line x1="3" y1="16" x2="15" y2="16"/></svg>`,
    closeSm: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`
  };

  // Utilities
  function normalize(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message, type = "info") {
    const node = document.createElement("div");
    node.className = `toast ${type === "success" ? "toast-success" : type === "error" ? "toast-error" : type === "warning" ? "toast-warning" : ""}`;
    node.textContent = message;
    el.toastContainer.appendChild(node);
    setTimeout(() => {
      node.style.opacity = "0";
      node.style.transition = "opacity 180ms ease-out";
      setTimeout(() => node.remove(), 200);
    }, 2800);
  }

  function setStatus(mode, text) {
    el.statusPill.classList.remove("is-offline", "is-syncing");
    if (mode === "offline") el.statusPill.classList.add("is-offline");
    if (mode === "syncing") el.statusPill.classList.add("is-syncing");
    el.statusText.textContent = text;
  }

  function setCredentialToggle(checked) {
    state.credencial = Boolean(checked);
    el.toggleCredential.setAttribute("aria-checked", String(state.credencial));
    el.toggleCredentialLabel.textContent = state.credencial ? "Sí" : "No";
    el.toggleCredentialLabel.classList.toggle("is-on", state.credencial);
  }

  function setUniqueToggle(checked) {
    state.newItemUnique = Boolean(checked);
    el.toggleUnique.setAttribute("aria-checked", String(state.newItemUnique));
    el.toggleUniqueLabel.textContent = state.newItemUnique ? "Sí" : "No";
    el.toggleUniqueLabel.classList.toggle("is-on", state.newItemUnique);
  }

  function isEquipoInActiveLoans(nombre) {
    const target = normalize(nombre);
    return state.activos.some((a) => normalize(a.articulo) === target);
  }

  function isEquipoLocked(equipo) {
    if (!equipo || !equipo.unico) return false;
    return isEquipoInActiveLoans(equipo.nombre);
  }

  function isCredentialLeft(val) {
    const n = normalize(val);
    return n === "si" || n === "true" || n === "1";
  }

  // Header & Navigation
  function updateHeaderAndBadge() {
    const count = state.activos.length;
    el.navBadge.textContent = String(count);

    if (state.activeTab === "prestar") {
      el.headerTitle.textContent = "Control de Préstamos";
      el.headerSubtitle.textContent = "Laboratorio de Cómputo";
    } else {
      el.headerTitle.textContent = "En Préstamo";
      el.headerSubtitle.textContent = count === 1 ? "1 equipo activo" : `${count} equipos activos`;
    }
  }

  function switchTab(tab) {
    state.activeTab = tab;
    const isPrestar = tab === "prestar";

    el.viewPrestar.classList.toggle("hidden", !isPrestar);
    el.prestarCtaBar.classList.toggle("hidden", !isPrestar);
    el.viewActivos.classList.toggle("hidden", isPrestar);

    el.tabPrestar.classList.toggle("is-active", isPrestar);
    el.tabActivos.classList.toggle("is-active", !isPrestar);

    if (isPrestar) {
      el.tabPrestar.setAttribute("aria-current", "page");
      el.tabActivos.removeAttribute("aria-current");
    } else {
      el.tabActivos.setAttribute("aria-current", "page");
      el.tabPrestar.removeAttribute("aria-current");
    }

    updateHeaderAndBadge();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // Render Grupos Datalist
  function renderGrupos() {
    el.gruposDatalist.innerHTML = (state.grupos || [])
      .map((g) => `<option value="${escapeHtml(g)}"></option>`)
      .join("");
  }

  // Render Equipment Grid
  function renderEquipmentGrid() {
    if (state.selectedEquipo) {
      const currentObj = state.equipos.find((e) => e.nombre === state.selectedEquipo);
      if (!currentObj || isEquipoLocked(currentObj)) {
        state.selectedEquipo = null;
      }
    }

    el.selectedCounter.textContent = state.manageMode
      ? "Toca un artículo para borrar"
      : state.selectedEquipo
        ? `1 seleccionado (${state.selectedEquipo})`
        : "Sin seleccionar";
    el.selectedCounter.classList.toggle("is-empty", !state.selectedEquipo && !state.manageMode);

    el.btnManageItems.classList.toggle("is-active", state.manageMode);
    el.btnManageItems.setAttribute("aria-pressed", String(state.manageMode));
    el.btnManageItemsLabel.textContent = state.manageMode ? "Listo" : "Eliminar";

    const tilesHtml = state.equipos.map((eq) => {
      const inUse = isEquipoInActiveLoans(eq.nombre);
      const locked = state.manageMode ? inUse : isEquipoLocked(eq);
      const selected = !state.manageMode && !locked && state.selectedEquipo === eq.nombre;
      const deletable = state.manageMode && !inUse;

      const cls = locked
        ? "equipment-tile is-locked"
        : deletable
          ? "equipment-tile is-deletable"
          : selected
            ? "equipment-tile is-selected"
            : "equipment-tile";
      const icon = locked
        ? ICONS.lock
        : selected
          ? ICONS.checkCircle
          : eq.unico
            ? ICONS.laptop
            : ICONS.tool;
      const subLabel = state.manageMode && inUse
        ? `<span class="tile-sub">En préstamo</span>`
        : !eq.unico && !locked
          ? `<span class="tile-sub">Múltiple</span>`
          : "";
      const deleteBadge = deletable
        ? `<span class="tile-delete-badge" aria-hidden="true">${ICONS.closeSm}</span>`
        : "";

      return `
        <button
          type="button"
          class="${cls}"
          data-equipo="${escapeHtml(eq.nombre)}"
          ${locked ? 'disabled aria-disabled="true"' : `aria-pressed="${selected}"`}
        >
          ${deleteBadge}
          <span class="tile-icon" aria-hidden="true">${icon}</span>
          <span class="tile-label">${escapeHtml(eq.nombre)}</span>
          ${subLabel}
        </button>
      `;
    }).join("");

    const newTileHtml = state.manageMode
      ? ""
      : `
      <button id="btn-new-item" type="button" class="equipment-tile is-new">
        <span class="tile-icon" aria-hidden="true">${ICONS.plus}</span>
        <span class="tile-label">+ Nuevo</span>
      </button>
    `;

    el.equipmentGrid.innerHTML = tilesHtml + newTileHtml;
  }

  // Render Active Loans
  function renderActivos() {
    const q = normalize(el.loanFilter.value);
    const filtered = state.activos.filter((item) => {
      if (!q) return true;
      const hay = normalize(`${item.articulo} ${item.alumno} ${item.grupo}`);
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      el.loansList.innerHTML = `
        <div class="empty-state">
          <p class="empty-state-title">${q ? "Sin resultados" : "No hay préstamos activos"}</p>
          <p class="empty-state-desc">${q ? "Intenta con otro nombre, grupo o artículo." : "Todos los equipos están disponibles en el laboratorio."}</p>
        </div>
      `;
      return;
    }

    el.loansList.innerHTML = filtered.map((item) => {
      const showCred = isCredentialLeft(item.credencial);
      const timeLabel = item.hora || item.fecha || "";
      const credHtml = showCred
        ? `<span class="credential-badge">${ICONS.badge}<span>Devolver Credencial</span></span>`
        : "";

      return `
        <article class="loan-card" data-row="${escapeHtml(item.row)}">
          <header class="loan-card-header">
            <h2 class="loan-item-name">${escapeHtml(item.articulo)}</h2>
            <time class="loan-time">${escapeHtml(timeLabel)}</time>
          </header>

          <div class="loan-student-row">
            <p class="loan-student-name">${escapeHtml(item.alumno)}</p>
            <span class="loan-group-badge">Grupo ${escapeHtml(item.grupo || "S/G")}</span>
          </div>

          <footer class="loan-card-footer">
            ${credHtml}
            <div class="loan-actions-row">
              <button type="button" class="btn-replace" data-replace-row="${escapeHtml(item.row)}">
                ${ICONS.swap}
                <span>Sustituir</span>
              </button>
              <button type="button" class="btn-return" data-return-row="${escapeHtml(item.row)}">
                ${ICONS.check}
                <span>Marcar Entregado</span>
              </button>
            </div>
          </footer>
        </article>
      `;
    }).join("");
  }

  // Autocomplete
  function renderAutocomplete(query) {
    const q = normalize(query);
    if (!q) {
      el.autocompleteList.classList.add("hidden");
      el.autocompleteList.innerHTML = "";
      return;
    }

    const matches = state.alumnos
      .filter((a) => normalize(a.nombre).includes(q) || normalize(a.noControl).includes(q))
      .slice(0, 8);

    if (matches.length === 0) {
      el.autocompleteList.classList.add("hidden");
      el.autocompleteList.innerHTML = "";
      return;
    }

    el.autocompleteList.innerHTML = matches.map((a, idx) => `
      <button type="button" class="autocomplete-item" data-ac-idx="${idx}" data-nombre="${escapeHtml(a.nombre)}" data-grupo="${escapeHtml(a.grupo)}">
        <span class="ac-main">
          <span class="ac-name">${escapeHtml(a.nombre)}</span>
          <span class="ac-control">${escapeHtml(a.noControl)}</span>
        </span>
        <span class="ac-group">${escapeHtml(a.grupo)}</span>
      </button>
    `).join("");

    el.autocompleteList.classList.remove("hidden");
  }

  function updateClearButton() {
    el.btnClearStudent.classList.toggle("hidden", el.studentSearch.value.trim() === "");
  }

  // Sync Data
  async function syncData(silent = false) {
    if (state.isLoading) return;
    state.isLoading = true;
    el.btnSync.classList.add("spinning");
    setStatus("syncing", "Sincronizando");

    try {
      const data = await window.ApiClient.init();
      state.alumnos = Array.isArray(data.alumnos) ? data.alumnos : [];
      state.equipos = Array.isArray(data.equipos) ? data.equipos : [];
      state.activos = Array.isArray(data.activos) ? data.activos : [];
      state.grupos = Array.isArray(data.grupos) ? data.grupos : [];

      renderGrupos();
      renderEquipmentGrid();
      renderActivos();
      updateHeaderAndBadge();
      setStatus("online", "En línea");
      if (!silent) showToast("Datos sincronizados", "success");
    } catch (err) {
      console.error("Sync error:", err);
      setStatus("offline", "Sin conexión");
      showToast("Error al sincronizar con el servidor", "error");
      renderEquipmentGrid();
      renderActivos();
    } finally {
      state.isLoading = false;
      el.btnSync.classList.remove("spinning");
    }
  }

  // Scanner (html5-qrcode)
  async function stopScanner() {
    if (state.scannerInstance && state.scannerRunning) {
      try {
        await state.scannerInstance.stop();
      } catch (_) {}
      try {
        await state.scannerInstance.clear();
      } catch (_) {}
    }
    state.scannerRunning = false;
    el.modalScanner.classList.add("hidden");
  }

  async function openScanner() {
    if (typeof window.Html5Qrcode === "undefined") {
      showToast("Escáner no disponible", "error");
      return;
    }

    state.scanHandling = false;
    el.modalScanner.classList.remove("hidden");
    el.scannerStatus.textContent = "Iniciando cámara trasera...";

    try {
      if (!state.scannerInstance) {
        state.scannerInstance = new window.Html5Qrcode("qr-reader", { verbose: false });
      }

      const formats = typeof window.Html5QrcodeSupportedFormats !== "undefined"
        ? [
            window.Html5QrcodeSupportedFormats.QR_CODE,
            window.Html5QrcodeSupportedFormats.CODE_128,
            window.Html5QrcodeSupportedFormats.CODE_39,
            window.Html5QrcodeSupportedFormats.EAN_13,
            window.Html5QrcodeSupportedFormats.EAN_8,
            window.Html5QrcodeSupportedFormats.ITF,
            window.Html5QrcodeSupportedFormats.CODABAR
          ]
        : undefined;

      const config = {
        fps: 10,
        qrbox: { width: 240, height: 140 },
        aspectRatio: 1.333,
        formatsToSupport: formats
      };

      await state.scannerInstance.start(
        { facingMode: "environment" },
        config,
        (decodedText) => handleScannedCode(decodedText),
        () => {}
      );
      state.scannerRunning = true;
      el.scannerStatus.textContent = "Enfoca el código de barras o QR de la credencial";
    } catch (err) {
      console.error("Scanner error:", err);
      el.scannerStatus.textContent = "No se pudo abrir la cámara. Verifica el permiso de cámara.";
      showToast("Permiso de cámara denegado o cámara no disponible", "error");
    }
  }

  async function handleScannedCode(rawCode) {
    if (state.scanHandling) return;
    const code = String(rawCode || "").trim();
    if (!code) return;
    state.scanHandling = true;

    await stopScanner();

    const found = state.alumnos.find((a) => normalize(a.noControl) === normalize(code));
    if (found) {
      el.studentSearch.value = found.nombre;
      el.studentGroup.value = found.grupo || "";
      setCredentialToggle(true);
      updateClearButton();
      el.autocompleteList.classList.add("hidden");
      showToast(`Alumno identificado: ${found.nombre}`, "success");
    } else {
      openNewStudentModal(code);
    }
  }

  // Modal: New Student
  function openNewStudentModal(noControl) {
    state.pendingControl = noControl;
    el.newStudentControlDisplay.textContent = noControl;
    el.newStudentName.value = "";
    el.newStudentGroup.value = "";
    el.modalNewStudent.classList.remove("hidden");
    setTimeout(() => el.newStudentName.focus(), 80);
  }

  function closeNewStudentModal() {
    el.modalNewStudent.classList.add("hidden");
    state.pendingControl = "";
  }

  async function handleSaveNewStudent(evt) {
    evt.preventDefault();
    const noControl = state.pendingControl.trim();
    const nombre = el.newStudentName.value.trim();
    const grupo = el.newStudentGroup.value.trim();

    if (!noControl || !nombre || !grupo) {
      showToast("Completa nombre y grupo", "warning");
      return;
    }

    el.btnSaveNewStudent.disabled = true;
    el.btnSaveNewStudent.textContent = "Guardando...";

    try {
      const res = await window.ApiClient.post("nuevo_alumno", { noControl, nombre, grupo });
      const alumno = res.alumno || { noControl, nombre, grupo };
      state.alumnos.push(alumno);

      el.studentSearch.value = alumno.nombre;
      el.studentGroup.value = alumno.grupo;
      setCredentialToggle(true);
      updateClearButton();
      closeNewStudentModal();
      showToast("Alumno registrado y cargado", "success");
    } catch (err) {
      console.error(err);
      showToast("No se pudo registrar el alumno", "error");
    } finally {
      el.btnSaveNewStudent.disabled = false;
      el.btnSaveNewStudent.textContent = "Guardar y Usar";
    }
  }

  // Modal: New Equipment
  function openNewItemModal() {
    el.newItemName.value = "";
    setUniqueToggle(true);
    el.modalNewItem.classList.remove("hidden");
    setTimeout(() => el.newItemName.focus(), 80);
  }

  function closeNewItemModal() {
    el.modalNewItem.classList.add("hidden");
  }

  async function handleSaveNewItem(evt) {
    evt.preventDefault();
    const nombre = el.newItemName.value.trim();
    const unico = state.newItemUnique;

    if (!nombre) {
      showToast("Escribe el nombre del artículo", "warning");
      return;
    }

    el.btnSaveNewItem.disabled = true;
    el.btnSaveNewItem.textContent = "Guardando...";

    try {
      const res = await window.ApiClient.post("nuevo_equipo", { nombre, unico });
      const equipo = res.equipo || { nombre, unico };
      const exists = state.equipos.some((e) => normalize(e.nombre) === normalize(equipo.nombre));
      if (!exists) {
        state.equipos.push(equipo);
      }
      state.selectedEquipo = equipo.nombre;
      renderEquipmentGrid();
      closeNewItemModal();
      showToast(`"${equipo.nombre}" agregado y seleccionado`, "success");
    } catch (err) {
      console.error(err);
      showToast("Error al guardar el artículo", "error");
    } finally {
      el.btnSaveNewItem.disabled = false;
      el.btnSaveNewItem.textContent = "Guardar";
    }
  }

  // Register Loan
  async function handleRegisterLoan() {
    const alumno = el.studentSearch.value.trim();
    const grupo = el.studentGroup.value.trim();
    const articulo = state.selectedEquipo;
    const credencial = state.credencial ? "Si" : "No";

    if (!alumno) {
      showToast("Ingresa o escanea un alumno", "warning");
      el.studentSearch.focus();
      return;
    }
    if (!grupo) {
      showToast("Ingresa el grupo del alumno", "warning");
      el.studentGroup.focus();
      return;
    }
    if (!articulo) {
      showToast("Selecciona un artículo de la cuadrícula", "warning");
      return;
    }

    el.btnRegisterLoan.disabled = true;
    el.btnRegisterLoan.textContent = "Registrando...";

    try {
      const res = await window.ApiClient.post("prestar", {
        alumno,
        grupo,
        articulo,
        credencial
      });

      if (res.prestamo) {
        state.activos.unshift(res.prestamo);
      } else {
        await syncData(true);
      }

      // Reset form cleanly
      el.studentSearch.value = "";
      el.studentGroup.value = "";
      setCredentialToggle(false);
      state.selectedEquipo = null;
      updateClearButton();

      renderEquipmentGrid();
      renderActivos();
      updateHeaderAndBadge();
      showToast(`Préstamo registrado: ${articulo}`, "success");
    } catch (err) {
      console.error(err);
      showToast("No se pudo registrar el préstamo", "error");
    } finally {
      el.btnRegisterLoan.disabled = false;
      el.btnRegisterLoan.textContent = "Registrar Préstamo";
    }
  }

  // Return Loan (1-tap)
  async function handleReturnLoan(row, btn) {
    const card = btn.closest(".loan-card");
    btn.disabled = true;
    const span = btn.querySelector("span");
    if (span) span.textContent = "Procesando...";
    if (card) card.style.opacity = "0.6";

    try {
      await window.ApiClient.post("devolver", { row: Number(row) || row });
      state.activos = state.activos.filter((a) => String(a.row) !== String(row));
      renderActivos();
      renderEquipmentGrid();
      updateHeaderAndBadge();
      showToast("Equipo marcado como entregado", "success");
    } catch (err) {
      console.error(err);
      if (card) card.style.opacity = "1";
      btn.disabled = false;
      if (span) span.textContent = "Marcar Entregado";
      showToast("Error al marcar devolución", "error");
    }
  }

  // Replace Equipment Modal
  function openReplaceModal(row) {
    const loan = state.activos.find((a) => String(a.row) === String(row));
    if (!loan) return;

    state.replacingLoan = loan;
    state.replaceSelectedEquipo = null;
    el.replaceStudentMeta.textContent = `${loan.alumno} · Grupo ${loan.grupo || "S/G"}`;
    el.replaceOldItem.textContent = loan.articulo;
    el.replaceMotivo.value = "";
    el.replaceReasonChips.querySelectorAll(".reason-chip").forEach((c) => c.classList.remove("is-active"));

    updateReplaceSelectionUI();
    renderReplaceGrid();
    el.modalReplaceItem.classList.remove("hidden");
  }

  function closeReplaceModal() {
    el.modalReplaceItem.classList.add("hidden");
    state.replacingLoan = null;
    state.replaceSelectedEquipo = null;
  }

  function updateReplaceSelectionUI() {
    const picked = state.replaceSelectedEquipo;
    el.replaceNewItem.textContent = picked || "Elige equipo";
    el.replaceNewItem.classList.toggle("is-new", Boolean(picked));
    el.replaceNewItem.classList.toggle("is-new-empty", !picked);
    el.btnConfirmReplace.disabled = !picked;
  }

  function renderReplaceGrid() {
    if (!state.replacingLoan) return;
    const currentNorm = normalize(state.replacingLoan.articulo);

    el.replaceEquipmentGrid.innerHTML = state.equipos.map((eq) => {
      const isCurrent = normalize(eq.nombre) === currentNorm;
      const locked = isCurrent || isEquipoLocked(eq);
      const selected = !locked && state.replaceSelectedEquipo === eq.nombre;
      const cls = locked
        ? "equipment-tile is-locked"
        : selected
          ? "equipment-tile is-selected"
          : "equipment-tile";
      const icon = locked
        ? ICONS.lock
        : selected
          ? ICONS.checkCircle
          : eq.unico
            ? ICONS.laptop
            : ICONS.tool;

      return `
        <button
          type="button"
          class="${cls}"
          data-replace-equipo="${escapeHtml(eq.nombre)}"
          ${locked ? 'disabled aria-disabled="true"' : `aria-pressed="${selected}"`}
        >
          <span class="tile-icon" aria-hidden="true">${icon}</span>
          <span class="tile-label">${escapeHtml(eq.nombre)}</span>
        </button>
      `;
    }).join("");
  }

  async function handleConfirmReplace(evt) {
    evt.preventDefault();
    const loan = state.replacingLoan;
    const nuevoArticulo = state.replaceSelectedEquipo;
    const motivo = el.replaceMotivo.value.trim();

    if (!loan || !nuevoArticulo) return;

    el.btnConfirmReplace.disabled = true;
    el.btnConfirmReplace.textContent = "Cambiando...";

    try {
      const res = await window.ApiClient.post("sustituir", {
        row: Number(loan.row) || loan.row,
        nuevoArticulo,
        motivo
      });

      const oldName = loan.articulo;
      if (res.prestamo) {
        state.activos = state.activos.filter((a) => String(a.row) !== String(loan.row));
        state.activos.unshift(res.prestamo);
      } else {
        await syncData(true);
      }

      closeReplaceModal();
      renderActivos();
      renderEquipmentGrid();
      updateHeaderAndBadge();
      showToast(`Cambio realizado: ${oldName} → ${nuevoArticulo}`, "success");
    } catch (err) {
      console.error(err);
      showToast(err.message || "Error al sustituir equipo", "error");
      el.btnConfirmReplace.disabled = !state.replaceSelectedEquipo;
    } finally {
      el.btnConfirmReplace.textContent = "Confirmar Cambio";
    }
  }

  // Delete Equipment Modal
  function openDeleteItemModal(nombre) {
    if (isEquipoInActiveLoans(nombre)) {
      showToast("No puedes eliminar un artículo con préstamo activo", "warning");
      return;
    }
    state.pendingDeleteEquipo = nombre;
    el.deleteItemName.textContent = `"${nombre}"`;
    el.modalDeleteItem.classList.remove("hidden");
  }

  function closeDeleteItemModal() {
    el.modalDeleteItem.classList.add("hidden");
    state.pendingDeleteEquipo = null;
  }

  async function handleConfirmDeleteItem() {
    const nombre = state.pendingDeleteEquipo;
    if (!nombre) return;

    el.btnConfirmDelete.disabled = true;
    el.btnConfirmDelete.textContent = "Eliminando...";

    try {
      await window.ApiClient.post("eliminar_equipo", { nombre });
      state.equipos = state.equipos.filter((e) => normalize(e.nombre) !== normalize(nombre));
      if (state.selectedEquipo && normalize(state.selectedEquipo) === normalize(nombre)) {
        state.selectedEquipo = null;
      }
      closeDeleteItemModal();
      renderEquipmentGrid();
      showToast(`Artículo eliminado: ${nombre}`, "success");
    } catch (err) {
      console.error(err);
      showToast(err.message || "Error al eliminar artículo", "error");
    } finally {
      el.btnConfirmDelete.disabled = false;
      el.btnConfirmDelete.textContent = "Eliminar";
    }
  }

  // Event Listeners
  function bindEvents() {
    el.tabPrestar.addEventListener("click", () => switchTab("prestar"));
    el.tabActivos.addEventListener("click", () => switchTab("activos"));
    el.btnSync.addEventListener("click", () => syncData(false));

    // Toggle switches
    el.toggleCredential.addEventListener("click", () => setCredentialToggle(!state.credencial));
    el.toggleUnique.addEventListener("click", () => setUniqueToggle(!state.newItemUnique));

    // Student manual search & autocomplete
    el.studentSearch.addEventListener("input", () => {
      updateClearButton();
      renderAutocomplete(el.studentSearch.value);
    });

    el.studentSearch.addEventListener("focus", () => {
      if (el.studentSearch.value.trim()) {
        renderAutocomplete(el.studentSearch.value);
      }
    });

    el.btnClearStudent.addEventListener("click", () => {
      el.studentSearch.value = "";
      el.studentGroup.value = "";
      setCredentialToggle(false);
      updateClearButton();
      el.autocompleteList.classList.add("hidden");
      el.studentSearch.focus();
    });

    el.autocompleteList.addEventListener("click", (evt) => {
      const item = evt.target.closest(".autocomplete-item");
      if (!item) return;
      el.studentSearch.value = item.dataset.nombre || "";
      el.studentGroup.value = item.dataset.grupo || "";
      setCredentialToggle(false);
      updateClearButton();
      el.autocompleteList.classList.add("hidden");
    });

    document.addEventListener("click", (evt) => {
      if (!evt.target.closest(".search-wrapper")) {
        el.autocompleteList.classList.add("hidden");
      }
    });

    // Equipment grid delegation
    el.btnManageItems.addEventListener("click", () => {
      state.manageMode = !state.manageMode;
      renderEquipmentGrid();
    });

    el.equipmentGrid.addEventListener("click", (evt) => {
      const newBtn = evt.target.closest("#btn-new-item");
      if (newBtn) {
        openNewItemModal();
        return;
      }

      const tile = evt.target.closest(".equipment-tile[data-equipo]");
      if (!tile || tile.disabled) return;

      const name = tile.dataset.equipo;
      if (state.manageMode) {
        openDeleteItemModal(name);
        return;
      }
      state.selectedEquipo = state.selectedEquipo === name ? null : name;
      renderEquipmentGrid();
    });

    // Delete equipment modal
    el.btnCloseDelete.addEventListener("click", closeDeleteItemModal);
    el.btnCancelDelete.addEventListener("click", closeDeleteItemModal);
    el.btnConfirmDelete.addEventListener("click", handleConfirmDeleteItem);
    el.modalDeleteItem.addEventListener("click", (evt) => {
      if (evt.target === el.modalDeleteItem) closeDeleteItemModal();
    });

    // Loan registration & return
    el.btnRegisterLoan.addEventListener("click", handleRegisterLoan);

    el.loanFilter.addEventListener("input", renderActivos);

    el.loansList.addEventListener("click", (evt) => {
      const replaceBtn = evt.target.closest(".btn-replace[data-replace-row]");
      if (replaceBtn && !replaceBtn.disabled) {
        openReplaceModal(replaceBtn.dataset.replaceRow);
        return;
      }
      const btn = evt.target.closest(".btn-return[data-return-row]");
      if (!btn || btn.disabled) return;
      handleReturnLoan(btn.dataset.returnRow, btn);
    });

    // Replace equipment modal
    el.btnCloseReplace.addEventListener("click", closeReplaceModal);
    el.formReplaceItem.addEventListener("submit", handleConfirmReplace);
    el.modalReplaceItem.addEventListener("click", (evt) => {
      if (evt.target === el.modalReplaceItem) closeReplaceModal();
    });
    el.replaceEquipmentGrid.addEventListener("click", (evt) => {
      const tile = evt.target.closest(".equipment-tile[data-replace-equipo]");
      if (!tile || tile.disabled) return;
      const name = tile.dataset.replaceEquipo;
      state.replaceSelectedEquipo = state.replaceSelectedEquipo === name ? null : name;
      updateReplaceSelectionUI();
      renderReplaceGrid();
    });
    el.replaceReasonChips.addEventListener("click", (evt) => {
      const chip = evt.target.closest(".reason-chip[data-reason]");
      if (!chip) return;
      const wasActive = chip.classList.contains("is-active");
      el.replaceReasonChips.querySelectorAll(".reason-chip").forEach((c) => c.classList.remove("is-active"));
      if (wasActive) {
        el.replaceMotivo.value = "";
      } else {
        chip.classList.add("is-active");
        el.replaceMotivo.value = chip.dataset.reason || "";
      }
    });

    // Scanner modal
    el.btnScan.addEventListener("click", openScanner);
    el.btnCloseScanner.addEventListener("click", stopScanner);
    el.btnCancelScanner.addEventListener("click", stopScanner);

    // New item modal
    el.btnCloseNewItem.addEventListener("click", closeNewItemModal);
    el.formNewItem.addEventListener("submit", handleSaveNewItem);
    el.modalNewItem.addEventListener("click", (evt) => {
      if (evt.target === el.modalNewItem) closeNewItemModal();
    });

    // New student modal
    el.btnCloseNewStudent.addEventListener("click", closeNewStudentModal);
    el.formNewStudent.addEventListener("submit", handleSaveNewStudent);
    el.modalNewStudent.addEventListener("click", (evt) => {
      if (evt.target === el.modalNewStudent) closeNewStudentModal();
    });

    // Network status listeners
    window.addEventListener("online", () => setStatus("online", "En línea"));
    window.addEventListener("offline", () => setStatus("offline", "Sin conexión"));
  }

  // Bootstrap
  bindEvents();
  setCredentialToggle(false);
  updateHeaderAndBadge();
  syncData(true);
})();
