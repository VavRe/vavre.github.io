<template>
  <div class="profile-page">
    <a class="skip-link" href="#content">Skip to content</a>
    <div class="profile-layout">
      <Sidebar :sections="sections" :active-section="activeSection" />

      <main id="content" class="profile-content" tabindex="-1">
        <header id="about" class="profile-panel about-panel" tabindex="-1">
          <div class="about-heading">
            <div class="research-intro">
              <p class="affiliation">
                <a href="https://cysafelab.org/">CySafe Lab</a>
                <span aria-hidden="true">/</span>
                TU Delft
              </p>
              <h2>Safety in <span class="whitespace-nowrap">human–AI</span> interaction</h2>
              <p class="supervision">
                I’m a PhD candidate supervised by
                <a class="professor" href="https://zsavvas.github.io/">Dr.&nbsp;Savvas Zannettou</a>
                and <a class="professor" href="https://zhauniarovich.com/">Dr.&nbsp;Yury Zhauniarovich</a>.
              </p>
            </div>
            <figure class="courtyard">
              <img src="/kashan-courtyard.webp" width="900" height="450"
                   alt="Ink sketch of a Kashan courtyard with a windcatcher, cypresses, and a reflecting pool">
              <figcaption>
                <span>A Kashan courtyard</span>
                <span lang="fa" dir="rtl">کاشان</span>
              </figcaption>
            </figure>
          </div>

          <div class="about-copy">
            <p>
              I study how people interact with conversational AI, how they perceive it, and how it affects
              them. I also study how these systems behave, with the goal of making those interactions
              safer. My background in engineering and my experience as an AI/software engineer shape
              how I approach these questions.
            </p>
            <p>
              My work has been published at ACL, EMNLP, NAACL, and AAAI ICWSM. I also serve as an
              area chair, session chair, and reviewer for conferences including ACL, EMNLP, NeurIPS,
              AAAI, and ECIR.
            </p>
            <p>
              I’m from Kashan, Iran. I enjoy classic literature, especially Persian and Russian literature,
              and I was once a Dota 2 Immortal—a title I wear with mixed pride. If something here
              interests you, please <a class="professor" href="mailto:vahyd@live.com">get in touch</a>.
            </p>
          </div>
          <div class="about-actions">
            <a class="cv-link" href="/CV_Vahid_Rahimzadeh_Sep_2026.pdf" download>
              Download CV <span aria-hidden="true">↓</span>
            </a>
            <a class="publications-link" href="#publications">Publications <span aria-hidden="true">↘</span></a>
          </div>
        </header>

        <NewsSection />
        <BlogPreviewSection />
        <EducationSection />
        <PublicationsSection />
        <ExperiencesSection />
        <ServicesSection />
        <HonorsSection />
        <SkillsSection />
        <LikesSection />
      </main>
    </div>
  </div>
</template>

<script setup>
useHead({
  title: 'Vahid Rahimzadeh | CySafe Lab, TU Delft',
  htmlAttrs: { lang: 'en' },
  meta: [{
    name: 'description',
    content: 'Vahid Rahimzadeh is a PhD candidate at TU Delft studying safety in human–AI interaction. Research, publications, and academic CV.'
  }]
})

const sections = [
  { id: 'about', label: 'About me' },
  { id: 'news', label: 'News' },
  { id: 'blog', label: 'Blog' },
  { id: 'education', label: 'Education' },
  { id: 'publications', label: 'Publications' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'services', label: 'Services' },
  { id: 'honors', label: 'Honors and awards' },
  { id: 'skills', label: 'Skills' },
  { id: 'interests', label: 'Interests' }
]
const activeSection = ref('about')
let sectionElements = []
let frame = 0

function updateActiveSection() {
  frame = 0
  if (!sectionElements.length) return

  const offset = parseFloat(getComputedStyle(sectionElements[0]).scrollMarginTop) + 2
  let current = sectionElements[0]
  for (const section of sectionElements) {
    if (section.getBoundingClientRect().top > offset) break
    current = section
  }
  if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) {
    // Short sections near the foot of the page can share the same final scroll position.
    const linked = sectionElements.find(section => '#' + section.id === window.location.hash)
    current = linked && linked.getBoundingClientRect().top >= offset - 2
      ? linked : sectionElements[sectionElements.length - 1]
  }
  activeSection.value = current.id
}

function scheduleUpdate() {
  if (!frame) frame = requestAnimationFrame(updateActiveSection)
}

onMounted(() => {
  sectionElements = sections.map(({ id }) => document.getElementById(id)).filter(Boolean)
  updateActiveSection()
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate)
  window.addEventListener('hashchange', scheduleUpdate)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleUpdate)
  window.removeEventListener('resize', scheduleUpdate)
  window.removeEventListener('hashchange', scheduleUpdate)
  cancelAnimationFrame(frame)
})
</script>
