// Ponte nativa entre Made in Brasil (HTML/Three.js) e o APK Android
(function () {
  const nativeBridge = typeof window.AndroidBridge !== "undefined" ? window.AndroidBridge : null;

  const MIB = {
    isApk: !!nativeBridge,
    haptic(type) {
      const presets = {
        shot: [22, 190],
        hit: [35, 220],
        crash: [95, 255],
        explosion: [180, 255],
        ui: [14, 110],
        siren: [30, 140],
      };
      const [ms, amp] = presets[type] || [20, 160];
      if (nativeBridge && typeof nativeBridge.vibrate === "function") {
        try { nativeBridge.vibrate(ms, amp); } catch (_) {}
      } else if (navigator.vibrate) {
        try { navigator.vibrate(ms); } catch (_) {}
      }
    },
    getDeviceInfo() {
      if (nativeBridge && typeof nativeBridge.getDeviceInfo === "function") {
        try { return JSON.parse(nativeBridge.getDeviceInfo()); } catch (_) {}
      }
      return { model: "Browser", sdk: 0, isApk: false };
    },
    exit() {
      if (nativeBridge && typeof nativeBridge.exitApp === "function") {
        nativeBridge.exitApp();
      }
    },
  };

  window.MIBAndroid = MIB;
})();
