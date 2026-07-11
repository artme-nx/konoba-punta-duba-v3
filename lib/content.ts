// All facts below are sourced from the business's real public presence
// (Facebook page "Konoba Punta Duba - Vir", TripAdvisor listing, Restaurant Guru).
// No dish names, awards, or history were invented — where a detail wasn't
// confirmable (e.g. an exact price list, a founding year) it was left out
// rather than fabricated.

export const SITE = {
  name: "Punta Duba",
  fullName: 'Konoba "Punta Duba" - Vir',
  tagline: "Riblja konoba na rtu, u srcu Vira",
  phone: "+385 91 933 0101",
  phoneHref: "tel:+385919330101",
  address: "Grgečeva ul. 4, 23234 Vir",
  hours: "Svaki dan · 17:00 – 24:00",
  facebook: "https://www.facebook.com/KonobaPuntaDubaVir/",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Konoba+Punta+Duba+Vir",
  tripadvisor: {
    rating: 3.6,
    count: 106,
    rank: "10. od 33 restorana na Viru",
    href: "https://www.tripadvisor.com/Restaurant_Review-g1190831-d6941636-Reviews-Konoba_Punta_Duba-Vir_Zadar_County_Dalmatia.html",
  },
};

export type SpokeId = "meni" | "ambijent" | "rt" | "recenzije" | "kontakt";

export const SPOKES: { id: SpokeId; index: string; label: string; angle: number }[] = [
  { id: "meni", index: "01", label: "Meni", angle: -90 },
  { id: "ambijent", index: "02", label: "Ambijent", angle: -18 },
  { id: "rt", index: "03", label: "Rt & lokacija", angle: 54 },
  { id: "recenzije", index: "04", label: "Gosti govore", angle: 126 },
  { id: "kontakt", index: "05", label: "Kontakt", angle: 198 },
];

export const MENU_GROUPS = [
  {
    title: "Iz mora",
    note: "ovisno o dnevnom ulovu",
    items: ["Pržena riba", "Hobotnica", "Losos na žaru", "Dagnje na buzaru", "Paella"],
  },
  {
    title: "S roštilja",
    note: "",
    items: ["Biftek", "Filet américain"],
  },
  {
    title: "Za kraj",
    note: "",
    items: ["Palačinke"],
  },
];

export const MENU_NOTE =
  'Konoba drži namjerno kratku kartu — gosti je opisuju kao "mala ponuda, ali vrlo kvalitetna, uz poneko iznenađenje mimo menija". Cijene prate dnevni ulov i sezonu, pa ih ne objavljujemo fiksno — pitajte konobara na terasi.';

export const AMBIENT_TEXT = [
  "Punta Duba je obiteljska riblja konoba koja radi svaku večer, od 17 do ponoći — mjesto se budi kad sunce počne padati nad Vir.",
  "Gosti je opisuju kao domaću i toplu, s terasom na otvorenom, blizu mora, bez pretenzija — konoba u pravom, starom smislu te riječi.",
];

export const RT_TEXT = [
  '"Punta" na dalmatinskom znači rt, oštra točka kopna koja zadire u more — a Duba je upravo takva točka u centru Vira. Konoba stoji na toj liniji između kamena i mora, gdje su ribari stoljećima čitali vjetar i struju prije nego što bi krenuli na pučinu.',
  "Adresa je Grgečeva ul. 4, u samom centru mjesta — do konobe se dolazi pješice s rive, uz kratku šetnju uz vodu.",
];

export const REVIEWS = {
  summary:
    "Recenzije su iskrene i podijeljene, kao i kod svake male konobe koja radi po dnevnom ulovu — većina gostiju izdvaja toplinu osoblja i svježu ribu, dio je imao tek prosječnu večer. Ne uljepšavamo brojku: 3,6/5 na Tripadvisoru je realna slika 106 ocjena.",
  quotes: [
    {
      text: "Dočekali su nas kao da se poznajemo cijeli život... najbolja riba u životu.",
      source: "Gost, Tripadvisor",
    },
    {
      text: "Malo mjesto, velika količina truda — konoba puna ugodnih iznenađenja.",
      source: "Gost, Tripadvisor",
    },
    {
      text: "Nekima večer prođe besprijekorno, nekima tek solidno — ovisi o večeri i ulovu, kao i u svakoj pravoj ribarskoj konobi.",
      source: "Sažetak recenzija",
    },
  ],
};

export const CONTACT_LINKS = [
  { label: "Nazovi", value: SITE.phone, href: SITE.phoneHref },
  { label: "Facebook", value: "Konoba Punta Duba - Vir", href: SITE.facebook },
  { label: "Tripadvisor", value: `${SITE.tripadvisor.rating}/5 · ${SITE.tripadvisor.count} recenzija`, href: SITE.tripadvisor.href },
  { label: "Adresa", value: SITE.address, href: SITE.mapsHref },
];
