/*
 * KONFIGURASI SIPANDAI-OPT
 * Isi hanya setelah memiliki endpoint/API dan model AI yang benar-benar siap.
 * Jangan menaruh password atau secret key di file frontend publik.
 */
window.SIPANDAI_CONFIG = {
  // Contoh URL model Teachable Machine yang sudah dilatih dan dipublikasikan:
  // "https://teachablemachine.withgoogle.com/models/ID_MODEL/"
  imageModelUrl: "",

  // Endpoint REST milik backend/perangkat IoT. Contoh respons:
  // {"temperature":29.1,"humidity":78,"soil_moisture":61,"updated_at":"2026-12-15T10:00:00Z"}
  sensorApiUrl: "",

  // Interval pengambilan data sensor (milidetik)
  sensorRefreshMs: 30000
};