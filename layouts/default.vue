<script setup>
// Gerüst, Navigation, Partner und Footer kommen aus dem Competitions-Layer
// (CompetitionsLayout). Hier steht nur, was Munich Sunrise anders macht:
// der Ergebnis-Button in der Navigation und das Web-App-Manifest.
const { event, subline } = await useEvent();

useHead({ link: [{ rel: "manifest", href: "/site.webmanifest" }] });
</script>

<template>
  <CompetitionsLayout :event="event" :subline="subline">
    <template #nav-end>
      <div class="navbar-item">
        <a href="//go.munich-sunrise.de/ergebnisse" class="button is-success"
          >Ergebnisse 2026</a
        >
      </div>
    </template>

    <slot />
  </CompetitionsLayout>
</template>
