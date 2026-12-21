<script setup>
useSeitenMeta({ title: "Bestzeiten" });

const wertungen = [
  {
    name: "Männer",
    mitPA: { zeit: "00:06:07,08", team: "🇸🇮 Urban & Ion Kalar" },
    ohnePA: { zeit: "00:08:13,37", team: "🇩🇪 Christoph & Daniel" },
  },
  {
    name: "Mixed",
    mitPA: { zeit: "00:06:53,16", team: "🇵🇱 Anna & Adrian" },
  },
  {
    name: "Frauen",
    mitPA: { zeit: "00:13:00,74", team: "🇩🇪 Stefanie & Charlotte" },
  },
];
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Die Bestzeiten" />

      <div class="tabs">
        <ul>
          <li class="is-active">
            <a><span>2026</span></a>
          </li>
        </ul>
      </div>

      <div class="table-container">
        <table class="table is-fullwidth is-striped">
          <thead>
            <tr>
              <th>&nbsp;</th>
              <th>Mit PA</th>
              <th>Ohne PA</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="w in wertungen" :key="w.name">
              <th>{{ w.name }}</th>
              <td v-for="(b, i) in [w.mitPA, w.ohnePA]" :key="i">
                <template v-if="b">
                  <time>{{ b.zeit }}</time>
                  <span class="is-block has-text-grey">{{ b.team }}</span>
                </template>
                <template v-else>-</template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Bulma hat keinen Helfer für gleich breite Ziffern */
time {
  font-variant-numeric: tabular-nums;
}
</style>
