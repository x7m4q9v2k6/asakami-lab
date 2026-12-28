(function () {
  const consentKey = "asagami-ga4-consent-v1";
  const measurementId = window.ASAGAMI_GA_MEASUREMENT_ID || "";
  const banner = document.querySelector("#analyticsConsent");
  const acceptButton = document.querySelector("#acceptAnalytics");
  const rejectButton = document.querySelector("#rejectAnalytics");
  const settingsButton = document.querySelector("#analyticsSettingsButton");

  function hasMeasurementId() {
    return /^G-[A-Z0-9]+$/.test(measurementId);
  }

  function loadAnalytics() {
    if (!hasMeasurementId() || window.asagamiGaLoaded) return;
    window.asagamiGaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.gtag("consent", "update", { analytics_storage: "granted" });
    window.gtag("config", measurementId, {
      allow_google_signals: true,
      allow_ad_personalization_signals: false,
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  function setConsent(value) {
    localStorage.setItem(consentKey, value);
    banner.hidden = true;
    if (value === "granted") {
      if (window.asagamiGaLoaded) {
        window.gtag("consent", "update", { analytics_storage: "granted" });
      } else {
        loadAnalytics();
      }
    } else if (window.gtag) {
      window.gtag("consent", "update", { analytics_storage: "denied" });
    }
  }

  function openSettings(event) {
    if (event) event.preventDefault();
    if (hasMeasurementId()) banner.hidden = false;
  }

  window.asagamiAnalytics = {
    track(eventName, parameters = {}) {
      if (localStorage.getItem(consentKey) === "granted" && window.gtag) {
        window.gtag("event", eventName, parameters);
      }
    },
    openSettings,
  };

  document.querySelector("[data-guide-diagnosis]")?.addEventListener("click", () => {
    window.asagamiAnalytics.track("guide_diagnosis_click", { guide: "dryer-spec-check" });
  });

  acceptButton.addEventListener("click", () => setConsent("granted"));
  rejectButton.addEventListener("click", () => setConsent("denied"));
  settingsButton.addEventListener("click", openSettings);

  if (!hasMeasurementId()) return;
  const consent = localStorage.getItem(consentKey);
  if (consent === "granted") loadAnalytics();
  else if (consent !== "denied") banner.hidden = false;
})();
