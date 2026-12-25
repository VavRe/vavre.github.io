<template>
  <section id="interests" class="profile-panel" tabindex="-1">
    <ProfileSectionTitle section-id="interests" />

    <h3 class="corner-heading">On my bookshelf</h3>
    <dl class="corner-list">
      <div v-for="group in writers" :key="group.label">
        <dt>{{ group.label }}<template v-if="group.persian"> / <bdi lang="fa" dir="rtl">{{ group.persian }}</bdi></template></dt>
        <dd>
          <ul class="inline-list">
            <li v-for="writer in group.names" :key="writer">{{ writer }}</li>
          </ul>
        </dd>
      </div>
      <div>
        <dt>Favorite books</dt>
        <dd>
          <ul class="inline-list">
            <li v-for="book in books" :key="book"><cite>{{ book }}</cite></li>
            <li><cite>Childhood</cite> by Maxim Gorky</li>
          </ul>
        </dd>
      </div>
    </dl>
    <p class="shelf-links">
      I’m always happy to <a class="insist" href="mailto:vahyd@live.com">trade book recommendations</a>.
      <a class="insist goodreads-link" href="https://www.goodreads.com/user/show/158695195">My bookshelf on Goodreads <span aria-hidden="true">↗</span></a>
    </p>

    <h3 class="corner-heading">Away from the bookshelf</h3>
    <dl class="corner-list">
      <div>
        <dt>Podcasts</dt>
        <dd>Andrew Huberman and Lex Fridman</dd>
      </div>
      <div>
        <dt>Dota 2</dt>
        <dd>I was once a Dota 2 Immortal. I’m the guy spamming Pudge hooks out of the fog, just in case someone needed a butcher xd</dd>
      </div>
      <div>
        <dt>GTA VI</dt>
        <dd>Finished it. My save file is under peer review.</dd>
      </div>
      <div>
        <dt>3D printing</dt>
        <dd>I’m trying to get my prints good enough to be a public embarrassment. So far, they’re a private one.</dd>
      </div>
    </dl>
  </section>
</template>

<script setup>
const writers = [
  { label: 'Persian Literature', persian: 'ادبیات فارسی', names: ['Sadegh Hedayat', "Sa'di", 'Khayyam', 'Ferdowsi', 'Hafez'] },
  { label: 'Russian literature', names: ['Fyodor Dostoevsky', 'Leo Tolstoy', 'Maxim Gorky', 'Mikhail Bulgakov', 'Anton Chekhov'] },
  { label: 'Other fiction and essays', names: ['Albert Camus', 'Cormac McCarthy', 'Milan Kundera', 'Charles Bukowski', 'Franz Kafka', 'Gabriel García Márquez', 'Émile Zola'] },
  { label: 'Philosophy and psychology', names: ['Friedrich Nietzsche', 'Jordan Peterson'] }
]
const books = ['Crime and Punishment', 'The Brothers Karamazov', 'The Death of Ivan Ilyich', 'Germinal', 'The Road']
</script>

<style scoped>
.corner-heading { color: var(--ink); font: 600 var(--entry-size)/1.4 var(--heading-font); }
.shelf-links + .corner-heading { margin-top: 24px; }
.corner-list > div {
  display: grid;
  grid-template-columns: minmax(9rem, .45fr) minmax(0, 1fr);
  gap: 6px 24px;
  padding: 10px 0;
  border-bottom: 1px solid var(--line);
}
.corner-list dt { color: var(--muted); font-size: .87rem; font-weight: 600; }
.corner-list dd { color: var(--ink); font: 400 1.05rem/1.5 var(--serif); }
.inline-list li { display: inline; }
.inline-list li + li::before { content: ' · '; color: var(--muted); }
.shelf-links { margin-top: 12px; font-size: .92rem; }
.goodreads-link { display: inline-block; font-weight: 600; }
@media (max-width: 550px) {
  .corner-list > div { grid-template-columns: 1fr; gap: 2px; }
}
</style>
