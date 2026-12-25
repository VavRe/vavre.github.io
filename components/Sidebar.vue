<template>
  <aside ref="sidebar" class="profile-sidebar" @keydown.esc="closeAndFocus">
    <div class="profile-identity">
      <img class="portrait" src="/profile-portrait.webp" alt="" width="108" height="108">
      <div class="profile-name">
        <h1>Vahid Rahimzadeh</h1>
        <p lang="fa" dir="rtl">وحید رحیم‌زاده</p>
      </div>
      <div class="mobile-controls">
        <a href="/CV_Vahid_Rahimzadeh_Sep_2026.pdf" aria-label="Download CV" download>CV</a>
        <button ref="toggle" type="button" aria-controls="profile-directory"
                :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
          Menu <span class="menu-chevron" aria-hidden="true"></span>
        </button>
      </div>
    </div>

    <div id="profile-directory" class="profile-directory" :class="{ 'is-open': menuOpen }">
      <div class="profile-contact">
        <a class="profile-email" href="mailto:vahyd@live.com">vahyd@live.com</a>
        <div class="profile-networks">
          <a href="https://scholar.google.com/citations?user=CTiPTggAAAAJ&amp;hl=en">Google Scholar</a>
          <a href="https://www.linkedin.com/in/vavre/">LinkedIn</a>
          <a href="https://telegram.me/vavredev">Telegram</a>
          <a href="https://x.com/vavredev">X</a>
        </div>
      </div>

      <nav class="section-nav" aria-label="Profile sections">
        <ul>
          <li v-for="section in sections" :key="section.id">
            <a :href="'#' + section.id"
               :aria-current="activeSection === section.id ? 'location' : undefined"
               @click="menuOpen = false">
              <span>{{ section.label }}</span>
              <span class="nav-translation"><span aria-hidden="true">/</span> <bdi lang="fa" dir="rtl">{{ section.persian }}</bdi></span>
            </a>
          </li>
        </ul>
      </nav>
      <p class="profile-copyright">© {{ new Date().getFullYear() }} Vahid Rahimzadeh</p>
    </div>
  </aside>
</template>

<script setup>
defineProps({
  sections: { type: Array, required: true },
  activeSection: { type: String, required: true }
})

const menuOpen = ref(false)
const sidebar = ref(null)
const toggle = ref(null)

function closeAndFocus() {
  if (menuOpen.value) {
    menuOpen.value = false
    toggle.value?.focus()
  }
}

function handleOutside(event) {
  if (menuOpen.value && !sidebar.value?.contains(event.target)) menuOpen.value = false
}

onMounted(() => {
  document.addEventListener('pointerdown', handleOutside)
  document.addEventListener('focusin', handleOutside)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', handleOutside)
  document.removeEventListener('focusin', handleOutside)
})
</script>
