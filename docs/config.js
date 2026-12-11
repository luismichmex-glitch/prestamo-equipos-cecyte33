// Configuración de conexión a Google Apps Script — CECyTE 33 Capula
window.APP_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbzrCKM1qvQQIR4DGLFmYEbIIfJFs__yMYKJajylDPs7mto0BIqVUbdZoRMHbq-0glTY/exec",
  API_TOKEN: "CECYTE33_PRESTAMOS_2026"
};

window.ApiClient = {
  async init() {
    const url = `${window.APP_CONFIG.API_URL}?action=init&token=${encodeURIComponent(window.APP_CONFIG.API_TOKEN)}`;
    const res = await fetch(url, { method: "GET", redirect: "follow" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Error al inicializar datos");
    return data;
  },

  async post(action, payload = {}) {
    const body = JSON.stringify({
      token: window.APP_CONFIG.API_TOKEN,
      action,
      ...payload
    });
    const res = await fetch(window.APP_CONFIG.API_URL, {
      method: "POST",
      redirect: "follow",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || `Error en acción ${action}`);
    return data;
  }
};
