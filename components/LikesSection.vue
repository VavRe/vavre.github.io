<template>
  <section id="interests" class="profile-panel" tabindex="-1">
    <ProfileSectionTitle section-id="interests" />
    <dl class="writer-list">
      <div v-for="group in groups" :key="group.label">
        <dt>{{ group.label }}</dt>
        <dd>{{ group.writers.join(' · ') }}</dd>
      </div>
    </dl>
    <a class="insist goodreads-link" href="https://www.goodreads.com/user/show/158695195">My bookshelf on Goodreads <span aria-hidden="true">↗</span></a>
  </section>
</template>

<script setup>
const groups = [
  { label: 'Persian literature', writers: ['Sadegh Hedayat'] },
  { label: 'Russian literature', writers: ['Fyodor Dostoevsky', 'Leo Tolstoy', 'Maxim Gorky'] },
  { label: 'Other fiction and essays', writers: ['Albert Camus', 'Cormac McCarthy', 'Milan Kundera', 'Charles Bukowski', 'Franz Kafka', 'Gabriel García Márquez'] },
  { label: 'Philosophy, science and conversation', writers: ['Friedrich Nietzsche', 'Jordan Peterson', 'Andrew Huberman', 'Lex Fridman'] }
]
</script>

<style scoped>
.writer-list > div {
  display: grid;
  grid-template-columns: minmax(9rem, .45fr) minmax(0, 1fr);
  gap: 6px 24px;
  padding: 10px 0;
  border-bottom: 1px solid var(--line);
}
.writer-list dt { color: var(--muted); font-size: .87rem; font-weight: 600; }
.writer-list dd { color: var(--ink); font: 400 1.05rem/1.5 var(--serif); }
.goodreads-link { display: inline-block; margin-top: 16px; font-size: .92rem; font-weight: 600; }
@media (max-width: 550px) {
  .writer-list > div { grid-template-columns: 1fr; gap: 2px; }
}
</style>
