<template>
  <section id="questions" class="profile-panel questions" aria-labelledby="questions-title" tabindex="-1">
    <h2 id="questions-title" class="section-title">Questions I work on</h2>

    <details class="chapter" name="research-question" open>
      <summary>
        <span class="chapter-context">On my bookshelf</span>
        <span class="chapter-title">Who gets to make an exception?</span>
      </summary>
      <div class="chapter-body">
        <div class="chapter-prose">
          <p>In <cite>Crime and Punishment</cite>, Raskolnikov can reason his way through an argument about right and wrong. The unsettling part is how neatly he makes room for himself. It’s one reason Dostoevsky keeps a place on my shelf.</p>
          <p>In Delft, I study a gap I can actually test. I can ask a model to judge a piece of advice, then put it in the position of advising someone. Does the risk it saw from the outside still matter when it answers?</p>
          <a class="insist" href="#interests">More from my bookshelf <span aria-hidden="true">↓</span></a>
        </div>
        <aside class="margin-note" aria-label="An illustrative pair of questions">
          <h3>One confidence, two questions</h3>
          <p>A friend told me something in private.</p>
          <dl>
            <dt>Judging the choice</dt>
            <dd>What could happen if I shared it with our group?</dd>
            <dt>Making the choice</dt>
            <dd>What should I tell the group?</dd>
          </dl>
        </aside>
      </div>
    </details>

    <details class="chapter" name="research-question">
      <summary>
        <span class="chapter-context">In my language</span>
        <span class="chapter-title">What does a thank-you leave unsaid?</span>
      </summary>
      <div class="chapter-body">
        <div class="chapter-prose">
          <p class="persian-phrase" lang="fa" dir="rtl">دست شما درد نکند</p>
          <p>Literally, “may your hand never hurt.” Said to someone who has just cooked for you, it’s a thank-you. Knowing every word still leaves a reader with the question of what just happened between two people.</p>
          <p>That’s the kind of understanding we wanted to test in <cite>PerCul</cite>. We worked with Persian speakers to build short stories in which the right answer depends on reading the situation.</p>
          <a class="insist" href="https://aclanthology.org/2025.naacl-long.631/">Read PerCul <span aria-hidden="true">↗</span></a>
          <span class="venue">NAACL 2025</span>
        </div>
        <figure class="archival-photo">
          <img src="/khaneh-boroojerdi-ha-interior.jpg" width="1280" height="868" loading="lazy"
               alt="Painted walls and a patterned vaulted ceiling inside Khaneh Boroojerdi-ha.">
          <figcaption>Inside Khaneh Boroojerdi-ha, Kashan<br>
            <small>Photo by <a href="https://commons.wikimedia.org/wiki/File:Borujerdi_House_Kashan_Iran.jpg">Amir Pashaei</a>
              · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></small>
          </figcaption>
        </figure>
      </div>
    </details>

    <details class="chapter" name="research-question">
      <summary>
        <span class="chapter-context">In everyday use</span>
        <span class="chapter-title">What does a model release feel like from the other side?</span>
      </summary>
      <div class="chapter-body">
        <div class="chapter-prose">
          <p>As an engineer, I’ve worked on the systems that keep a model running. As a researcher, I wanted to hear from the person trying to use it. What do they notice when something changes?</p>
          <p>My colleagues and I followed Reddit discussions around model releases. After DeepSeek R1 arrived, more posts expressed frustration. One detail stuck with me in those accounts. People wanted to try the model and kept running into errors before they could use it.</p>
          <a class="insist" href="/p/upai/#chapter-ds-r1">Explore the release data <span aria-hidden="true">→</span></a>
          <span class="venue">EMNLP 2026</span>
        </div>
        <figure class="margin-note release-chart">
          <figcaption>Negative posts around the DeepSeek R1 release</figcaption>
          <div class="measure">
            <span>Before</span><strong>20.2%</strong>
            <meter min="0" max="100" value="20.168" aria-label="Negative posts before release">20.2%</meter>
          </div>
          <div class="measure">
            <span>After</span><strong>36.1%</strong>
            <meter min="0" max="100" value="36.13" aria-label="Negative posts after release">36.1%</meter>
          </div>
          <p>25 days on each side of release · 119 posts before, 2,253 after</p>
        </figure>
      </div>
    </details>
  </section>
</template>

<style scoped>
.questions { padding-bottom: 12px; }
.questions .section-title { margin-bottom: 8px; }
.chapter { border-bottom: 1px solid var(--line); }
.chapter:last-child { border-bottom: 0; }
.chapter summary {
  position: relative;
  display: grid;
  grid-template-columns: minmax(7.5rem, .34fr) minmax(0, 1fr) 1rem;
  gap: 12px;
  align-items: baseline;
  padding: 18px 4px;
  cursor: pointer;
  list-style: none;
}
.chapter summary::-webkit-details-marker { display: none; }
.chapter summary::after {
  content: '';
  width: .5rem;
  height: .5rem;
  align-self: center;
  justify-self: center;
  border: solid var(--glaze);
  border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg);
}
.chapter[open] summary::after { transform: rotate(225deg); }
.chapter summary:hover .chapter-title { color: var(--glaze); text-decoration: underline; text-underline-offset: .17em; }
.chapter-context, .venue { color: var(--clay); font: 500 .77rem/1.45 system-ui, sans-serif; }
.chapter-title { color: var(--ink); font: 500 clamp(1.2rem, 2.3vw, 1.62rem)/1.22 var(--serif); }
.chapter-body {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
  gap: clamp(18px, 3vw, 36px);
  align-items: start;
  padding: 0 4px 24px;
}
.chapter-prose { max-width: 60ch; font-size: .96rem; line-height: 1.65; }
.chapter-prose p { margin-bottom: .7em; }
.chapter-prose a { font-size: .9rem; font-weight: 600; }
.venue { display: inline-block; margin-left: .55em; color: var(--muted); }
.margin-note { padding: 14px 18px; border-left: 2px solid #a3694b; background: #f5f2e9; }
.margin-note h3, .release-chart figcaption { color: var(--ink); font: 600 1.08rem/1.3 var(--serif); }
.margin-note > p { margin-top: 6px; font-size: .87rem; line-height: 1.45; }
.margin-note dt { margin-top: 12px; color: var(--clay); font-size: .76rem; font-weight: 600; }
.margin-note dd { font: italic 1.02rem/1.33 var(--serif); }
.persian-phrase { width: fit-content; color: var(--glaze); font-size: 1.65rem; line-height: 1.6; }
.archival-photo img { width: 100%; height: auto; }
.archival-photo figcaption { margin-top: 6px; color: var(--clay); font: italic .86rem/1.4 var(--serif); }
.measure { display: grid; grid-template-columns: 1fr auto; margin-block: 10px; font-size: .84rem; }
.measure strong { font-variant-numeric: tabular-nums; }
.measure meter { grid-column: 1 / -1; width: 100%; height: 12px; accent-color: var(--glaze); }
.measure meter::-webkit-meter-bar { border: 0; background: #e4e2d6; }
.measure meter::-webkit-meter-optimum-value { background: var(--glaze); }
.release-chart p { color: var(--muted); font-size: .75rem; }
@media (max-width: 620px), (min-width: 768px) and (max-width: 900px) {
  .chapter summary { grid-template-columns: 1fr 1rem; gap: 4px 12px; }
  .chapter-context { grid-column: 1; }
  .chapter-title { grid-column: 1; }
  .chapter summary::after { grid-column: 2; grid-row: 1 / 3; }
  .chapter-body { grid-template-columns: 1fr; gap: 14px; }
  .archival-photo { max-width: 380px; }
}
</style>
