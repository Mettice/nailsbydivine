/* Mesure d'audience et publicités : Google (GA4, Google Ads) et Meta.
   Aucun script tiers n'est chargé sans identifiant dans salon-config.js ni avant l'accord du visiteur (RGPD / CNIL). */
(() => {
  const ids = window.salon.tracking || {};
  const googleId = ids.ga4 || ids.googleAds;
  if (!googleId && !ids.metaPixel) return;

  const KEY = "nbd-consent";
  const SIX_MONTHS = 1000 * 60 * 60 * 24 * 182;
  let loaded = false;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" });

  function load() {
    if (loaded) return;
    loaded = true;
    if (googleId) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleId)}`;
      document.head.append(script);
      gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" });
      gtag("js", new Date());
      if (ids.ga4) gtag("config", ids.ga4);
      if (ids.googleAds) gtag("config", ids.googleAds);
    }
    if (ids.metaPixel) {
      const fbq = window.fbq = function () { fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments); };
      window._fbq = fbq; fbq.push = fbq; fbq.loaded = true; fbq.version = "2.0"; fbq.queue = [];
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/fr_FR/fbevents.js";
      document.head.append(script);
      fbq("init", ids.metaPixel);
      fbq("track", "PageView");
    }
  }

  // Événements du site → équivalents Meta. « booking_click » est la conversion principale.
  const metaEvents = { booking_click: "Schedule", service_select: "ViewContent", directions_click: "FindLocation",
    phone_click: "Contact", instagram_click: "Contact", tiktok_click: "Contact", shade_select: "CustomizeProduct" };
  window.salonTrack = (name, params = {}) => {
    if (!loaded) return;
    if (googleId) {
      gtag("event", name, params);
      if (name === "booking_click" && ids.googleAds && ids.googleAdsBookingLabel) {
        gtag("event", "conversion", { send_to: `${ids.googleAds}/${ids.googleAdsBookingLabel}` });
      }
    }
    if (ids.metaPixel && metaEvents[name]) window.fbq("track", metaEvents[name], params);
  };
  document.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link) return;
    if (link.id === "booking-link") salonTrack("booking_click");
    else if (link.classList.contains("menu-row")) salonTrack("service_select", { content_name: link.dataset.name });
    else if (link.matches("[data-maps]")) salonTrack("directions_click");
    else if (link.matches("[data-instagram]")) salonTrack("instagram_click");
    else if (link.matches("[data-tiktok]")) salonTrack("tiktok_click");
    else if (link.protocol === "tel:") salonTrack("phone_click");
  });

  const banner = document.createElement("div");
  banner.className = "consent";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-label", "Cookies");
  banner.hidden = true;
  const text = document.createElement("p");
  text.textContent = "Nous utilisons des cookies pour mesurer l’audience du site et l’efficacité de nos publicités. Vous pouvez accepter ou refuser, et changer d’avis à tout moment.";
  const actions = document.createElement("div");
  for (const [labelText, choice] of [["Refuser", "denied"], ["Accepter", "granted"]]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn";
    button.textContent = labelText;
    button.addEventListener("click", () => {
      try { localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() })); } catch {}
      banner.hidden = true;
      if (choice === "granted") load();
      else if (loaded) location.reload(); // retrait de l'accord : on repart sans traceurs
    });
    actions.append(button);
  }
  banner.append(text, actions);
  document.body.append(banner);

  const settings = document.getElementById("cookie-settings");
  if (settings) {
    settings.hidden = false;
    settings.addEventListener("click", () => { banner.hidden = false; });
  }

  let saved;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch {}
  if (saved && Date.now() - saved.at < SIX_MONTHS) {
    if (saved.choice === "granted") load();
  } else banner.hidden = false;
})();
