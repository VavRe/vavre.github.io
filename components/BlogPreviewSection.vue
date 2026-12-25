<template>
  <section id="blog" class="profile-panel" tabindex="-1">
    <div>
      <div class="flex items-center justify-between mb-6">
        <ProfileSectionTitle section-id="blog" class="flex-1 !mb-0 mr-4" />
        <NuxtLink to="/blog" class="text-sm font-medium text-primary-600 hover:text-primary-800 transition-colors">
          View all <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
      
      <div v-if="posts && posts.length" class="blog-preview-grid">
        <article 
          v-for="post in posts.slice(0, 3)" 
          :key="post._path"
          class="p-4 border rounded-lg bg-white/80 border-primary-100 hover:shadow-md transition-all flex flex-col"
        >
          <NuxtLink :to="post._path" class="flex flex-col h-full">
            <div>
              <h3 class="text-lg font-semibold text-primary-800 mb-2 hover:text-primary-600 transition-colors">
                {{ post.title }}
              </h3>
              <p v-if="post.demo" class="mb-1 text-xs text-gray-600">AI-generated example</p>
              <p class="text-sm text-gray-600 mb-3 line-clamp-2">
                {{ post.description }}
              </p>
            </div>
            
            <div class="flex-grow"></div>
            
            <div class="flex items-center justify-between text-xs text-gray-500">
              <span>{{ formatDate(post.date) }}</span>
              <span class="text-primary-600 font-medium">Read more →</span>
            </div>
          </NuxtLink>
        </article>
      </div>
      
      <div v-else class="text-center py-8 text-gray-500">
        <p>No blog posts yet. Check back soon!</p>
      </div>
    </div>
  </section>
</template>

<script setup>
const { data: posts } = await useAsyncData('blog-preview', () => 
  queryContent('/blog')
    .sort({ date: -1 })
    .limit(3)
    .find()
)

const formatDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
