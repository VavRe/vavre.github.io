<template>
  <section id="interests" class="profile-panel" tabindex="-1">
    <h2 class="section-title">Reading &amp; interests</h2>
    <div class="bookshelf">
      <div>
        <h3>From my favorites shelf</h3>
        <ul class="book-list">
          <li><cite>The Brothers Karamazov</cite><span>Fyodor Dostoevsky</span></li>
          <li><cite>The Death of Ivan Ilyich</cite><span>Leo Tolstoy</span></li>
          <li><cite>Germinal</cite><span>Émile Zola</span></li>
          <li><cite>The Road</cite><span>Cormac McCarthy</span></li>
        </ul>
      </div>
      <figure class="shelf-print">
        <img src="/kashan-courtyard.webp" alt="A windcatcher and cypresses overlook a courtyard pool"
             width="900" height="450" loading="lazy">
        <figcaption>A Kashan courtyard <span dir="rtl" lang="fa">کاشان</span></figcaption>
      </figure>
    </div>

    <details class="other-interests">
      <summary>More writers and thinkers</summary>
      <p>Albert Camus, Milan Kundera, Maxim Gorky, Friedrich Nietzsche, Charles Bukowski,
        Franz Kafka, Gabriel García Márquez, Jordan Peterson, Andrew Huberman, Lex Fridman,
        and Sadegh Hedayat.</p>
    </details>
    <p class="personal-note">
      I’m always happy to <a class="professor" href="mailto:vahyd@live.com">trade book recommendations</a>,
      especially for Persian and Russian literature. Away from the bookshelf, I was once a
      Dota 2 Immortal—a title I wear with mixed pride.
    </p>
  </section>
</template>

<style scoped>
.bookshelf {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: clamp(18px, 3vw, 40px);
  align-items: center;
}
.bookshelf h3 { margin-bottom: 6px; color: var(--ink); font-weight: 600; }
.book-list li {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0 12px;
  padding-block: 6px;
  border-bottom: 1px solid var(--line);
}
.book-list cite { color: var(--ink); font: italic 1.05rem/1.45 var(--serif); }
.book-list span { color: var(--muted); font-size: .82rem; }
.shelf-print img { width: 100%; height: auto; border-radius: 2px; }
.shelf-print figcaption {
  display: flex;
  justify-content: space-between;
  margin-top: 4px;
  color: var(--clay);
  font: italic .82rem/1.45 var(--serif);
}
.shelf-print [lang="fa"] { font-style: normal; }
.other-interests { margin-block: 18px 10px; font-size: .9rem; }
.other-interests summary { color: var(--glaze); font-weight: 600; cursor: pointer; }
.other-interests p { max-width: 62ch; padding-top: 6px; }
.personal-note { font-size: .95rem; }
@media (max-width: 700px) {
  .bookshelf { grid-template-columns: 1fr; }
  .shelf-print { max-width: 320px; }
}
</style>
