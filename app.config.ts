// Was Munich Sunrise anders macht als die Vorgaben im Competitions-Layer
// (github:steffkes/competitions-layer, Branch competitions-template, app.config.ts).
export default defineAppConfig({
  competition: {
    // Der Abendhimmel ist am Desktop dunkel genug für das Logo
    hero: { verlauf: { desktop: false } },

    navigation: [
      { to: "/", label: "Startseite" },
      {
        label: "Wettkampf",
        children: [
          { to: "/wettkampf/bestzeiten", label: "Bestzeiten" },
          { to: "/wettkampf/tickets", label: "Tickets" },
          { to: "/wettkampf/zeitplan", label: "Zeitplan" },
          { to: "/wettkampf/location", label: "Location" },
          { to: "/wettkampf/konzept", label: "Konzept" },
          { to: "/wettkampf/regeln", label: "Regeln" },
        ],
      },
    ],

    bedingungen: {
      atemschutz: "beides",
      team: true,
    },

    og: {
      imageAlt: "Die Highlight Towers in München im Sonnenaufgang",
    },

    partners: [
      {
        name: "DFeuG",
        url: "//dfeug.de",
        logo: "/partner/dfeug.svg",
        size: "is-4-tablet is-6-mobile",
        class: "reduced",
      },
      {
        name: "Signal Iduna",
        url: "//signal-iduna.de",
        logo: "/partner/signal-iduna.svg",
        size: "is-4-tablet is-6-mobile",
        class: "reduced",
      },
      {
        name: "V-Markt",
        url: "//www.v-markt.de",
        logo: "/partner/v-markt.svg",
        size: "is-4-tablet is-6-mobile",
      },
      {
        name: "Highlight Towers",
        url: "//www.highlight-towers.de",
        logo: "/partner/highlight-towers.svg",
        size: "is-2-tablet is-4-mobile",
        class: "reduced",
      },
      {
        name: "MOST Wohnwert",
        url: "//www.most-wohnwert.de",
        logo: "/partner/most-wohnwert.svg",
        size: "is-2-tablet is-4-mobile",
      },
      {
        name: "SGK Kaufbeuren",
        url: "//sgk-kaufbeuren.de",
        logo: "/partner/sgk.jpg",
        size: "is-3-tablet is-4-mobile",
        class: "reduced",
      },
      {
        name: "EDEKA",
        url: "//www.edeka.de/maerkte/035846/",
        logo: "/partner/edeka.svg",
        size: "is-2-tablet is-4-mobile",
        class: "reduced",
      },
    ],
  },
});
