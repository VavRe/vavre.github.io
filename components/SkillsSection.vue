<template>
  <section id="skills" class="profile-panel" tabindex="-1">
    <ProfileSectionTitle section-id="skills" />
    <dl class="skill-areas">
      <div v-for="area in areas" :key="area.title" :class="{ retired: area.retired }">
        <dt class="entry-title">{{ area.title }} <span v-if="area.retired" class="status-tag">Obsolete</span></dt>
        <dd>
          <p>{{ area.note }}</p>
          <ul class="tags">
            <li v-for="tag in area.tags" :key="tag"><span aria-hidden="true">#</span>{{ tag }}</li>
          </ul>
        </dd>
      </div>
    </dl>
  </section>
</template>

<script setup>
const areas = [
  {
    title: 'Making sense of big data in text and graph form',
    note: 'For ModAI, I built semantic search across millions of Instagram fashion pages using their images and text. In my research, I map which ideas show up together in social media posts and track how the conversation changes over time.',
    tags: ['NATS', 'Kafka', 'PostgreSQL', 'Redis', 'DuckDB', 'Python', 'NetworkX', 'Gephi', 'Elasticsearch', 'Milvus']
  },
  {
    title: 'Tweaking and evaluating LLMs',
    note: 'I build the tools and harnesses around models, including RamonAI’s agentic assistant for businesses. I co-founded QorfeChi, where we automate business workflows with AI. The platform now hosts 100+ active businesses. In my research, I build benchmarks to test what LLMs can do and how they behave. For safety and interpretability research, I steer internal activations and see what changes in the answer.',
    tags: ['LangGraph', 'PyTorch', 'HarnessEngineering', 'Benchmarking', 'Safety', 'ActivationSteering', 'Interpretability']
  },
  { title: 'Working in non-conventional situations', note: 'Big teams across social science, policy, management, and engineering have taught me to ask what “simple” means in each field. I’m usually the optimist who thinks we can still make Friday.', tags: ['AcrossCultures', 'TightDeadlines', 'StayCurious'] },
  { title: 'Web design & development', retired: true, note: 'I only come out of retirement when something on this page is two pixels off. (Of course Codex and Claude do the job.)', tags: ['JavaScript', 'Alpine.js', 'PHP', 'Python', 'Laravel', 'Vue', 'CSS'] }
]
</script>

<style scoped>
.skill-areas { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr)); gap: 20px 32px; }
.skill-areas > div { padding-top: 12px; border-top: 1px solid var(--line); }
.skill-areas dd { margin-top: 5px; font-size: .95rem; }
.tags { display: flex; flex-wrap: wrap; gap: .25rem .7rem; margin-top: .5rem; color: var(--glaze); font-size: .8rem; }
.tags span { color: var(--muted); }
.retired { color: #60605e; }
.retired .tags { color: inherit; }
.status-tag { margin-inline-start: .4em; padding: .12em .55em; border: 1px solid #d5d5d2; border-radius: 3px; background: #efefed; color: #545452; font: 500 .72rem/1.35 var(--body-font); }
</style>
