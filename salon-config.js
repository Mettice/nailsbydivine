/* Contenu éditable du site. Les liens de réservation doivent être publics. */
window.salon = {
  address: "88 bis rue du Président Georges Pompidou",
  city: "59110 La Madeleine, France",
  instagram: "https://www.instagram.com/nails_by_divine_/",
  tiktok: "https://www.tiktok.com/@nailsbydivine59",
  maps: "https://maps.app.goo.gl/GE5KmdCNKKdjW6Hd9",
  /* Adresse publique du site, sans barre finale, ex. "https://www.nailsbydivine.fr". Utilisée pour le référencement. */
  siteUrl: "https://nailsbydivine.fr",
  phone: "+33766786989",
  phoneDisplay: "07 66 78 69 89",
  email: "",
  hours: "Du lundi au samedi · 9h – 19h",
  /* Horaires structurés pour Google, ex. { days: ["Tuesday", "Wednesday"], opens: "09:30", closes: "19:00" } */
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "19:00" }
  ],
  geo: { latitude: 50.6550785, longitude: 3.0657513 },
  /* Identifiants publicitaires. Rien n'est chargé tant qu'ils sont vides, ni avant l'accord du visiteur. */
  tracking: {
    ga4: "",                    // ex. "G-XXXXXXXXXX"
    googleAds: "",              // ex. "AW-123456789"
    googleAdsBookingLabel: "",  // libellé de la conversion « réservation »
    metaPixel: ""               // ex. "123456789012345"
  },
  /* Nuancier de l'aperçu « Essayez votre teinte ». Remplacer par les vraies teintes du salon. */
  shades: [
    { name: "Rose poudré", color: "#e3aeb6" },
    { name: "Nude", color: "#d9b29c" },
    { name: "Lait", color: "#f4e7df" },
    { name: "Rouge Divine", color: "#b3263f" },
    { name: "Bordeaux", color: "#6d1f33" },
    { name: "Doré", color: "#c39a5b" }
  ],
  announcement: "Ouvert du lundi au samedi · 9h – 19h · Sur rendez-vous",
  interiorPhoto: "assets/salon_vue.webp",
  booking: {
    enabled: true,
    url: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1uVlVVXOC0xop3-0ALjVq6q8Z-oSFjXC-1SkdbD7gi9TAQ49-cpzwC7fKg5bzUBusFkeUZKWIW",
    embedUrl: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1uVlVVXOC0xop3-0ALjVq6q8Z-oSFjXC-1SkdbD7gi9TAQ49-cpzwC7fKg5bzUBusFkeUZKWIW?gv=true",
    cancellation: ""
  },
  /* Carte des prestations du salon. « minutes » est facultatif. VSP : vernis semi-permanent. */
  services: [
    { name: "Pose complète capsules gel + VSP", group: "Mains", price: "50 €", description: "Un allongement en capsules gel, avec une finition en vernis semi-permanent." },
    { name: "Pose complète capsules French", group: "Mains", price: "55 €", description: "Un allongement en capsules gel, avec une French." },
    { name: "Remplissage en gel", group: "Mains", price: "40 €", description: "L’entretien de votre pose au niveau de la repousse." },
    { name: "Gainage gel", group: "Mains", price: "45 €", description: "Une couche de gel sur l’ongle naturel pour le renforcer." },
    { name: "Vernis semi-permanent sur ongles naturels", group: "Mains", price: "30 €", description: "Une couleur brillante qui tient, posée sur vos ongles naturels." },
    { name: "Semi-permanent French sur ongles naturels", group: "Mains", price: "35 €", description: "L’élégance d’une French en vernis semi-permanent." },
    { name: "Nail art selon inspiration", group: "Mains", price: "Sur devis", description: "Des motifs réalisés d’après votre inspiration." },
    { name: "Dépose de faux ongles", group: "Déposes", price: "10 €", description: "Le retrait de votre pose en douceur." },
    { name: "Dépose de semi-permanent sur ongles naturels", group: "Déposes", price: "5 €", description: "Le retrait de votre vernis semi-permanent." },
    { name: "Vernis semi-permanent pieds", group: "Pieds", price: "30 €", description: "Une couleur durable pour vos pieds." },
    { name: "French pieds sur ongles naturels", group: "Pieds", price: "35 €", description: "Une French soignée sur vos ongles naturels." }
  ],
  gallery: [
    { src: "assets/salon_poste.webp", group: "Le salon", alt: "Poste de manucure de Nails by Divine devant le mur terracotta et rose", credit: "Photographie du salon" },
    { src: "assets/salon_etageres.webp", group: "Le salon", alt: "Étagères de vernis et espace d’accueil de Nails by Divine", credit: "Photographie du salon" },
    { src: "assets/hero_nails.webp", group: "Inspiration", alt: "Manucure rose poudré et reflets dorés", credit: "Illustration" },
    { src: "assets/inspiration_french.webp", group: "Inspiration", alt: "French manucure, avec un café et une madeleine", credit: "Illustration" },
    { src: "assets/inspiration_nude.webp", group: "Inspiration", alt: "Manucure nude en amande au liseré doré", credit: "Illustration" }
  ]
};
