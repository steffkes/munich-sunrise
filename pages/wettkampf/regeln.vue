<script setup>
const { event } = await useEvent();

useSeitenMeta({
  title: "Regeln",
  description:
    "Ein paar Regeln gibt es. Überraschend viele dienen dazu, dass am Ende alle wieder heil unten ankommen.",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Die Wettkampfregeln">
        <p>
          {{ event.name }} wird in den Wettbewerben
          <span class="tag is-medium">Mit PA</span> und
          <span class="tag is-medium">Ohne PA</span> durchgeführt.
        </p>
      </PageIntro>

      <div class="notification is-danger">
        Es ist verboten die Treppen nach unten zu laufen!
      </div>

      <h2 class="title is-4 mt-6">Abstand</h2>

      <div class="content">
        <p>
          Beide Läufer eines Teams dürfen nicht weiter als eine Armlänge
          voneinander entfernt sein:
        </p>
        <ul>
          <li>Beim Start</li>
          <li>Auf den letzten beiden Etagen vor dem Zieleinlauf</li>
        </ul>
        <p>Streckenposten kontrollieren dort den Abstand.</p>
      </div>

      <h2 class="title is-4 mt-6">Überholen</h2>

      <div class="content">
        <p>
          Schnellere Teams dürfen nicht behindert werden und müssen auf der
          Treppeninnenseite vorbeigelassen werden. Dies wird von den
          Streckenposten kontrolliert.
        </p>
      </div>

      <!-- gilt bei allen Wettkämpfen, Schalter in app.config.ts (bedingungen) -->
      <AllgemeineBedingungen class="mt-6" />

      <p class="has-text-grey mt-6">
        Diese Wettkampfregeln basieren auf den Regeln des
        <a href="http://www.berlin-firefighter-stairrun.de"
          >Berlin Firefighter Stairrun</a
        >
        und wurden entsprechend erweitert.
      </p>
    </div>
  </section>
</template>
