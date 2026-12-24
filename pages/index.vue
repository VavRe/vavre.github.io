<template>
  <div class="profile-page">
    <a class="skip-link" href="#content">Skip to content</a>
    <div class="profile-layout">
      <Sidebar :sections="sections" :active-section="activeSection" />

      <main id="content" class="profile-content" tabindex="-1">
        <header id="about" class="profile-panel about-panel" tabindex="-1">
          <div class="about-heading">
            <div class="research-intro">
              <p class="affiliation"><a href="https://cysafelab.org/">CySafe Lab</a><span aria-hidden="true">/</span>TU Delft</p>
              <h2>When does knowing better change what we do?</h2>
              <p class="intro-bio">
                I’m Vahid, a reader from Kashan, Iran, and a PhD candidate in Delft.
                Some of my favorite novels let me see a bad decision forming long before
                a character makes it. In my research on conversational AI, I ask a related
                question. When a system can describe the harm its advice might cause,
                does that change the advice it gives?
              </p>
              <div class="about-actions">
                <a class="journey-link" href="#questions">Explore my questions <span aria-hidden="true">↓</span></a>
                <a class="publications-link" href="#publications">Publications</a>
                <a class="cv-link" href="/CV_Vahid_Rahimzadeh_Sep_2026.pdf" download>CV <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <figure class="home-place">
              <img src="/khaneh-boroojerdi-ha.jpg" width="1280" height="853"
                   alt="Across the courtyard pool at Khaneh Boroojerdi-ha, two windcatchers rise above the summer hall.">
              <figcaption>
                <span lang="fa" dir="rtl">خانهٔ بروجردی‌ها، کاشان</span>
                <span>Khaneh Boroojerdi-ha, Kashan</span>
                <small>Photo by <a href="https://commons.wikimedia.org/wiki/File:Borujerdi_House,_Kashan.jpg">reibai</a>
                  · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a></small>
              </figcaption>
            </figure>
          </div>
        </header>

        <ResearchQuestions />
        <PublicationsSection />
        <NewsSection />
        <EducationSection />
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
  { id: 'questions', label: 'Research questions' },
  { id: 'publications', label: 'Publications' },
  { id: 'news', label: 'News' },
  { id: 'education', label: 'Education' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'services', label: 'Services' },
  { id: 'honors', label: 'Honors and awards' },
  { id: 'skills', label: 'Skills' },
  { id: 'interests', label: 'Reading & interests' }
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
