<script setup>
useSeitenMeta({
  title: "Zeitplan",
  description: "Wann es losgeht, wann ihr oben seid und alles dazwischen.",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Das Zeitliche" />

      <div class="notification is-info is-light">
        <p>
          <strong>Hat erstaunlich gut funktioniert.</strong> Der Zeitplan für
          2027 folgt. Erfahrungsgemäß rechtzeitig.
        </p>
      </div>

      <!-- Zeitplan 2026, vorbei und deshalb blass -->
      <div class="content has-text-grey-light">
        <h3 class="has-text-inherit">Samstag</h3>

        <ul>
          <li>
            <span class="tag">05:30-06:00</span> Ausgabe der
            Startnummern
          </li>
          <li>
            <span class="tag">06:30</span> Startschuss erstes Team
            (Anschließend ein Team alle 30 Sekunden)
          </li>
          <li>
            <span class="tag">~07:30</span> Siegerehrung (Abhängig von
            der Anzahl der gemeldeten Teams)
          </li>
        </ul>

        <p>
          Im Ziel gibt es ein bisschen Sportler-Verpflegung, anschließend euer
          Weißwurst-Frühstück (sofern ihr dieses bei der Anmeldung vorbestellt
          habt).
        </p>

        <p>
          Ziel-Einlauf, Frühstück & Siegerehrung finden im 32. Stockwerk der
          Highlight Towers statt.
        </p>
      </div>
    </div>
  </section>
</template>
