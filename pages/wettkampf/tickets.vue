<script setup>
useSeitenMeta({
  title: "Tickets & Preise",
  description:
    "Alle Ticketphasen und Preise im Überblick. Früh buchen kostet weniger. Die Stockwerke bleiben trotzdem gleich viele.",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Die Tickets" />

      <div class="notification is-info is-light">
        <p>
          <strong>War ganz ordentlich.</strong> Danke für die Premiere am
          25.07.2026 in München. 2027 machen wir das einfach nochmal. Tickets
          gibt's dann wieder hier.
        </p>
      </div>

      <!-- Preise 2026, vorbei und deshalb blass -->
      <div class="content has-text-grey-light">
        <p>Preise jeweils für euer Team à zwei Personen</p>

        <p>
          <span class="tag"><strong class="mr-1">79€</strong> Früh dran</span>
          Für alle, die nicht erst Tabellen vergleichen und Wetterberichte lesen.
          Anmelden, vorbereiten, laufen.
          <strong class="has-text-inherit"
            >Nur bis 15.03.26 – danach ist halt vorbei.</strong
          >
        </p>

        <p>
          <span class="tag"><strong class="mr-1">89€</strong> Passt scho</span>
          Für alle, die sich noch denken: „Ja, klingt gut … muss ich mir aber
          erst noch überlegen.“ München lohnt sich. Der Ausblick auch. Und die
          Stufen laufen nicht von selbst weg.
        </p>

        <p>
          <span class="tag"><strong class="mr-1">99€</strong> Spät dran</span>
          Für alle, die zu lange gezögert haben und jetzt merken, dass sie doch
          dabei sein wollen. Kurz überlegen, buchen, starten. Reicht dann auch.
          <strong class="has-text-inherit">Ab 25.06.26</strong>
        </p>
      </div>
    </div>
  </section>
</template>
