<template>
  <section id="skills" class="profile-panel" tabindex="-1">
    <ProfileSectionTitle section-id="skills" />
    <dl class="skill-areas">
      <div>
        <dt>Computational social science</dt>
        <dd>
          I combine human annotation with automated analysis of social media posts.
          In our <a class="insist" href="/p/upai/">Reddit study</a>, we measured how sentiment
          and discussion topics changed around model releases.
        </dd>
      </div>
      <div>
        <dt>Model training and evaluation</dt>
        <dd>
          I use Python and PyTorch to fine-tune language and vision-language models.
          For <a class="insist" href="https://aclanthology.org/2025.naacl-long.631/">PerCul</a>,
          we tested how well models interpret cultural cues in Persian stories.
        </dd>
      </div>
      <div>
        <dt>Information retrieval</dt>
        <dd>
          I build keyword and embedding search with Elasticsearch and Milvus.
          I’ve also taught students how to evaluate retrieval methods in a conversational
          question-answering system.
        </dd>
      </div>
      <div>
        <dt>Production engineering</dt>
        <dd>
          At RamonAI, I deployed models with vLLM and TGI, monitored services with
          Prometheus and Grafana, and maintained the engineering team’s GitLab repository.
        </dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.skill-areas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 20px 32px;
}
.skill-areas > div { padding-top: 12px; border-top: 1px solid var(--line); }
.skill-areas dt { color: var(--ink); font: 600 1.15rem/1.3 var(--serif); }
.skill-areas dd { margin-top: 6px; font-size: .95rem; line-height: 1.6; }
</style>
