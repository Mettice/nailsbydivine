const config = window.salon;
const byId = id => document.getElementById(id);
const create = (tag, content, className) => {
  const element = document.createElement(tag);
  if (content) element.textContent = content;
  if (className) element.className = className;
  return element;
};

for (const field of ["address", "city", "instagram", "tiktok", "maps"]) {
  document.querySelectorAll(`[data-${field}]`).forEach(element => {
    if (element instanceof HTMLAnchorElement) element.href = config[field];
    else element.textContent = config[field];
  });
}
byId("opening").textContent = config.announcement;
byId("opening").hidden = !config.announcement;
byId("opening-footer").hidden = !config.announcement;
byId("year").textContent = new Date().getFullYear();
document.querySelectorAll("[data-phone]").forEach(link => {
  link.href = `tel:${config.phone}`;
  const text = link.querySelector("[data-phone-text]");
  if (text) text.textContent = config.phoneDisplay || config.phone;
});
const contact = byId("contact-details");
for (const [value, scheme] of [[config.phone, "tel"], [config.email, "mailto"], [config.hours, ""]]) {
  if (!value) continue;
  const element = create(scheme ? "a" : "span", scheme === "tel" ? config.phoneDisplay || value : value);
  if (scheme) element.href = `${scheme}:${value}`;
  contact.append(element, create("br"));
  contact.hidden = false;
}

const menu = document.querySelector(".menu-toggle");
const navigation = byId("navlinks");
function setMenu(open) {
  navigation.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  menu.textContent = open ? "✕" : "☰";
}
menu.addEventListener("click", () => setMenu(!navigation.classList.contains("open")));
navigation.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});

function mountCollection(filterId, listId, items, renderCard) {
  const filters = byId(filterId);
  const list = byId(listId);
  const cards = items.map(item => ({ element: renderCard(item), group: item.group }));
  list.append(...cards.map(card => card.element));
  if (!items.length) return;
  for (const group of ["Tous", ...new Set(items.map(item => item.group))]) {
    const button = create("button", group, "filter-btn");
    button.type = "button";
    button.setAttribute("aria-pressed", String(group === "Tous"));
    button.addEventListener("click", () => {
      for (const control of filters.children) control.setAttribute("aria-pressed", String(control === button));
      for (const card of cards) card.element.hidden = group !== "Tous" && card.group !== group;
    });
    filters.append(button);
  }
}

function googleUrl(value, embed = false) {
  if (!value) return "";
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.port || url.username || url.password) return "";
    if (url.hostname === "calendar.google.com" && url.pathname.startsWith("/calendar/appointments/")) return url.href;
    if (!embed && url.hostname === "calendar.app.google" && url.pathname.length > 1) return url.href;
  } catch {
    return "";
  }
  return "";
}

const live = byId("booking-live");
const bookingLink = byId("booking-link");
const showEmbed = byId("booking-embed");
const frameArea = byId("booking-frame");
const status = byId("booking-status");
const defaultEmbed = googleUrl(config.booking.embedUrl, true);
const defaultLink = googleUrl(config.booking.url) || defaultEmbed;
let activeEmbed = "";
let frameTimeout;
function displayBooking(service) {
  const serviceEmbed = googleUrl(service?.embedUrl, true);
  const serviceLink = googleUrl(service?.bookingUrl) || serviceEmbed;
  const url = config.booking.enabled ? serviceLink || defaultLink : "";
  activeEmbed = serviceLink ? serviceEmbed : defaultEmbed;
  clearTimeout(frameTimeout);
  frameArea.replaceChildren();
  status.textContent = "";
  showEmbed.hidden = !activeEmbed;
  showEmbed.disabled = false;
  live.hidden = !url;
  byId("booking-closed").hidden = Boolean(url);
  bookingLink.href = url || "#reservation";
  const selected = byId("selected-service");
  selected.hidden = !service;
  selected.textContent = service ? `${service.name} · ${service.price}${service.minutes ? ` · durée estimée ${service.minutes} min` : ""}.` : "";
  byId("booking-instructions").textContent = "Choisissez un créneau sur Google Agenda. Google vous enverra la confirmation." +
    (service && !serviceLink ? " Le salon vous précisera la prestation et sa durée." : "");
}
displayBooking();
if (config.booking.enabled && (defaultLink || config.services.some(service => googleUrl(service.bookingUrl) || googleUrl(service.embedUrl, true)))) {
  byId("faq-booking").textContent = "Accédez à la section Réservation ou choisissez une prestation dans le catalogue pour consulter les créneaux disponibles.";
}
if (config.booking.cancellation) byId("faq-cancellation").textContent = config.booking.cancellation;
showEmbed.addEventListener("click", () => {
  if (!activeEmbed) return;
  const frame = create("iframe");
  frame.title = "Créneaux de réservation Google Agenda";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  const showFallback = () => {
    status.textContent = "Utilisez le lien Google Agenda si les créneaux ne s’affichent pas.";
  };
  frame.addEventListener("load", () => {
    clearTimeout(frameTimeout);
    showFallback();
  });
  frame.addEventListener("error", showFallback);
  status.textContent = "Chargement des créneaux…";
  showEmbed.disabled = true;
  frame.src = activeEmbed;
  frameTimeout = setTimeout(showFallback, 8000);
  frameArea.append(frame);
});
document.querySelectorAll('a[href="#reservation"]').forEach(link => {
  link.addEventListener("click", () => displayBooking());
});

// Carte des prestations : une liste par catégorie, chaque ligne mène à la réservation.
const serviceList = byId("service-list");
for (const group of new Set(config.services.map(service => service.group))) {
  const list = create("ul", "", "menu");
  for (const service of config.services.filter(item => item.group === group)) {
    const row = create("a", "", "menu-row");
    row.href = "#reservation";
    row.dataset.name = service.name;
    row.setAttribute("aria-label", `Réserver : ${service.name}, ${service.price}`);
    row.addEventListener("click", () => displayBooking(service));
    row.append(create("span", service.name, "menu-name"), create("strong", service.price, "menu-price"),
      create("span", service.minutes ? `${service.description} Environ ${service.minutes} min.` : service.description, "menu-desc"));
    const item = create("li");
    item.append(row);
    list.append(item);
  }
  serviceList.append(create("h3", group, "menu-group"), list);
}

const photos = config.gallery.filter(photo => photo.published !== false);
if (config.interiorPhoto) {
  const figure = byId("salon-photo");
  figure.querySelector("img").src = config.interiorPhoto;
  figure.querySelector("img").alt = "Intérieur du salon Nails by Divine";
  figure.querySelector("figcaption").textContent = "Le salon à La Madeleine";
  figure.classList.add("is-interior");
  photos.unshift({ src: config.interiorPhoto, alt: "Intérieur de Nails by Divine", group: "Le salon", credit: "Photographie du salon" });
}
const lightbox = byId("lightbox");
let galleryTrigger;
lightbox.addEventListener("close", () => galleryTrigger?.focus());
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) lightbox.close();
});
mountCollection("gallery-filters", "gallery-list", photos, photo => {
  const figure = create("figure", "", "studio-photo");
  const button = create("button");
  button.type = "button";
  button.setAttribute("aria-label", `Agrandir : ${photo.alt}`);
  const image = create("img");
  image.src = photo.src;
  image.alt = photo.alt;
  image.loading = "lazy";
  button.append(image);
  button.addEventListener("click", () => {
    galleryTrigger = button;
    const enlarged = lightbox.querySelector("img");
    enlarged.src = photo.src;
    enlarged.alt = photo.alt;
    byId("lightbox-caption").textContent = `${photo.alt} · ${photo.credit}`;
    lightbox.showModal();
  });
  figure.append(button, create("figcaption", `${photo.group} · ${photo.credit}`));
  return figure;
});

const business = create("script");
business.type = "application/ld+json";
const siteUrl = (config.siteUrl || "").replace(/\/$/, "");
const euros = price => (price.match(/\d+(?:[.,]\d+)?/) || [""])[0].replace(",", ".");
const businessData = {
  "@context": "https://schema.org",
  "@type": "NailSalon",
  name: "Nails by Divine",
  description: document.querySelector('meta[name="description"]').content,
  address: { "@type": "PostalAddress", streetAddress: config.address, addressCountry: "FR",
    addressLocality: "La Madeleine", postalCode: "59110", addressRegion: "Hauts-de-France" },
  areaServed: ["La Madeleine", "Lille", "Marcq-en-Barœul", "Saint-André-lez-Lille"],
  priceRange: "€€",
  currenciesAccepted: "EUR",
  sameAs: [config.instagram, config.tiktok].filter(Boolean),
  hasMap: config.maps,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Prestations",
    // Une prestation « sur devis » n'a pas de prix fixe : on la déclare sans prix.
    itemListElement: config.services.map(service => ({
      "@type": "Offer",
      ...(euros(service.price) ? { price: euros(service.price), priceCurrency: "EUR" } : {}),
      itemOffered: { "@type": "Service", name: service.name, description: service.description }
    }))
  }
};
if (config.phone) businessData.telephone = config.phone;
if (config.geo) businessData.geo = { "@type": "GeoCoordinates", ...config.geo };
if (config.email) businessData.email = config.email;
if (config.openingHours?.length) {
  businessData.openingHoursSpecification = config.openingHours.map(slot => ({
    "@type": "OpeningHoursSpecification", dayOfWeek: slot.days, opens: slot.opens, closes: slot.closes
  }));
}
if (siteUrl) {
  businessData["@id"] = `${siteUrl}/#salon`;
  businessData.url = `${siteUrl}/`;
  businessData.image = `${siteUrl}/assets/hero_nails.webp`;
}
business.textContent = JSON.stringify(businessData);
document.head.append(business);

// Observe the finished catalogue and gallery, including photos shown later by filters.
if ("IntersectionObserver" in window) {
  const entrances = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("entered");
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll("[data-reveal], .service, .studio-photo").forEach(element => {
    entrances.observe(element);
  });
}

const stickyHeader = document.querySelector(".sticky-header");
const mainSections = [...document.querySelectorAll("main > section[id]")];
const sectionLinks = [...stickyHeader.querySelectorAll('a[href^="#"]')];
let currentSection;
let scrollFrame = 0;

function updateScrollPosition() {
  scrollFrame = 0;
  const viewport = document.documentElement;
  const distance = viewport.scrollHeight - viewport.clientHeight;
  const progress = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
  const marker = stickyHeader.offsetHeight + 32;
  let sectionId;
  for (const section of mainSections) {
    if (section.hidden) continue;
    const bounds = section.getBoundingClientRect();
    if (bounds.top > marker) break;
    if (bounds.bottom > marker) sectionId = section.id;
  }

  stickyHeader.style.setProperty("--page-progress", progress);
  stickyHeader.classList.toggle("is-scrolled", window.scrollY > 32);
  if (sectionId === currentSection) return;
  currentSection = sectionId;
  for (const link of sectionLinks) {
    if (link.hash.slice(1) === sectionId) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
function scheduleScrollUpdate() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollPosition);
}
window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
window.addEventListener("resize", scheduleScrollUpdate);
if ("ResizeObserver" in window) {
  new ResizeObserver(scheduleScrollUpdate).observe(document.body);
}
updateScrollPosition();

// Statut d'ouverture en direct, à l'heure de Paris.
(() => {
  const pill = byId("open-status");
  const slots = config.openingHours || [];
  if (!pill || !slots.length) return;
  const english = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const french = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .formatToParts(new Date()).map(part => [part.type, part.value]));
  const today = english.indexOf(parts.weekday);
  const now = `${parts.hour}:${parts.minute}`;
  const slotFor = day => slots.find(slot => slot.days.includes(english[day]));
  const hour = time => time.replace(/^0/, "").replace(":00", "h").replace(":", "h");
  const current = slotFor(today);
  let message;
  if (current && now >= current.opens && now < current.closes) message = `Ouvert · jusqu’à ${hour(current.closes)}`;
  else if (current && now < current.opens) message = `Ouvre aujourd’hui à ${hour(current.opens)}`;
  else {
    for (let ahead = 1; ahead <= 7 && !message; ahead++) {
      const next = slotFor((today + ahead) % 7);
      if (next) message = `Fermé · réouvre ${ahead === 1 ? "demain" : french[(today + ahead) % 7]} à ${hour(next.opens)}`;
    }
  }
  if (!message) return;
  pill.classList.toggle("is-closed", !message.startsWith("Ouvert"));
  pill.querySelector("span").textContent = message;
  pill.hidden = false;
})();
