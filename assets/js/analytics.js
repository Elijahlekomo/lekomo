/* The original repository contained only this placeholder, not a live GA ID. */
window.portfolioAnalyticsId = "GA_MEASUREMENT_ID";
window.dataLayer = window.dataLayer || [];
window.gtag =
  window.gtag ||
  function () {
    window.dataLayer.push(arguments);
  };
if (/^G-[A-Z0-9]+$/.test(window.portfolioAnalyticsId)) {
  const script = document.createElement("script");
  script.async = true;
  script.src =
    "https://www.googletagmanager.com/gtag/js?id=" +
    window.portfolioAnalyticsId;
  document.head.appendChild(script);
  window.gtag("js", new Date());
  window.gtag("config", window.portfolioAnalyticsId);
}
