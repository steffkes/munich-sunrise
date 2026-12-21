<script setup>
useHead({
  titleTemplate: null, // use entire title as-is
});

useSeitenMeta({
  title: "Munich Sunrise – Feuerwehr-Treppenlauf in München",
  description:
    "Feuerwehr-Treppenlauf in den Highlight Towers München. 32 Stockwerke, Sonnenaufgang und vollständige Einsatzkleidung. Aufzug gibt's auch. Der zählt allerdings nicht.",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <p class="is-size-5 mb-5">
        Feuerwehr-Treppenlauf in den Sonnenaufgang. 32 Stockwerke. Alles Glas.
        Treppenhäuser, Zielbereich – ja, auch die Toiletten. Start, Stufen,
        Ziel. Oben dann: München. Komplett. Ohne Filter.
      </p>

      <QuoteElement name="Jasmin" department="FF Seukendorf">
        <p>Danke es war Mega schön heute! Genau meine Uhrzeit.</p>
      </QuoteElement>

      <QuoteElement name="Harald" department="FF Kempten">
        <p>
          [Die Aufzugfahrt runter] war auch noch so ein Highlight zum Schluss! 👍
        </p>
      </QuoteElement>

      <QuoteElement name="Steffi" department="WF Weihenstephan">
        <p>
          Eigentlich war mir klar, dass wir dem Schwitzen eh nicht entkommen
          können, zumindest hatten wir aber dann dabei einen Ausblick 😉
        </p>
      </QuoteElement>

      <QuoteElement name="Jörg" department="FF Seukendorf">
        <p>
          Übrigens die Location, also das Treppenhaus war super - perfekt zum
          laufen. 👍🏻
        </p>
      </QuoteElement>

      <h2 class="title is-4 mt-6">Der Wettkampf</h2>

      <WettkampfIdee />
    </div>
  </section>
</template>
