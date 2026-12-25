<template>
  <section id="services" class="profile-panel" tabindex="-1">
    <ProfileSectionTitle section-id="services" />
    <dl class="service-list">
      <div><dt>Chairing</dt><dd>Area chair at EMNLP 2026 · Session chair at ACL 2026</dd></div>
      <div><dt>Peer review</dt><dd>ICWSM 2027 · NeurIPS 2026 · ACL 2025 · AAAI 2025</dd></div>
      <div><dt>Program committee</dt><dd>ECIR 2025–2026</dd></div>
      <div><dt>Organizing volunteer</dt><dd>CCS 2026 · ECIR 2025–2026</dd></div>
    </dl>
  </section>
</template>

<style scoped>
.service-list > div { display: grid; grid-template-columns: minmax(9rem, 1fr) 3fr; gap: 4px 20px; padding: 10px 0; border-top: 1px solid var(--line); }
.service-list dt { font-weight: 600; }
@media (max-width: 520px) { .service-list > div { grid-template-columns: 1fr; } }
</style>
