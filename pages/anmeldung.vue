<script setup>
useSeitenMeta({
  title: "Anmeldung",
  description:
    "Team anmelden und Startplatz sichern. Den Rest übernehmen eure Beine.",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Anmeldung" />

      <div class="notification is-info is-light">
        <p>
          <strong>Zu spät.</strong> Die Anmeldung für 2026 ist geschlossen. 2027
          öffnen wir sie wieder.
        </p>
      </div>

      <p class="block">
        Bitte beachtet
        <NuxtLink to="/wettkampf/tickets">die Ticket-Preise</NuxtLink>
        als auch
        <NuxtLink to="/wettkampf/regeln">die Wettkampf-Regeln</NuxtLink>.
      </p>

      <iframe
        src="https://events.raceresult.com/registrations/?event=386070&n=Einzel-Anmeldung&k=lOvTMKQARkrW"
        title="Anmeldeformular"
        width="100%"
        height="1000"
      ></iframe>
    </div>
  </section>
</template>
