<script setup>
import { computed, ref, watch } from 'vue'
import { company, devProjects, portfolio } from './content'

// This page lives one folder below the site root.
const ROOT = '../'

const projects = devProjects.map((project, id) => ({ ...project, id }))

// Most used first; ties keep the order in which they appear in devProjects.
const counts = new Map()
projects.forEach((p) => p.technology.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)))
const technologies = [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count)

// The filter is kept in the address (?tech=Golang) so a filtered view can be shared.
const requested = new URLSearchParams(location.search).get('tech')?.toLowerCase()
const selected = ref(technologies.find((t) => t.name.toLowerCase() === requested)?.name ?? null)
watch(selected, (tech) => {
  const url = new URL(location.href)
  if (tech) url.searchParams.set('tech', tech)
  else url.searchParams.delete('tech')
  history.replaceState(history.state, '', url)
})

const toggle = (name) => (selected.value = selected.value === name ? null : name)

const matching = computed(() =>
  selected.value ? projects.filter((p) => p.technology.includes(selected.value)) : projects,
)
// Projects with a link have something to show, so they lead the page.
const featured = computed(() => matching.value.filter((p) => p.link))
// Last entry in devProjects comes first.
const others = computed(() => matching.value.filter((p) => !p.link).reverse())

const status = computed(() => {
  const n = matching.value.length
  const noun = n === 1 ? 'project' : 'projects'
  return selected.value ? `${n} ${noun} using ${selected.value}` : `All ${n} ${noun}`
})

const linkLabel = (url) => (new URL(url).hostname.endsWith('loom.com') ? 'Watch the demo on Loom' : 'View the project')
</script>

<template>
  <a class="skip" href="#projects">Skip to projects</a>

  <div class="field">
    <header class="wrap intro">
      <a class="home" :href="ROOT">Portfolio</a>
      <h1>{{ portfolio.name }}</h1>
      <div v-if="portfolio.photo" class="photo">
        <img :src="ROOT + portfolio.photo.src" :alt="portfolio.photo.alt" width="621" height="614" />
      </div>
      <div class="about">
        <p class="role">{{ portfolio.role }}</p>
        <div class="bio">
          <p v-for="text in portfolio.bio" :key="text">{{ text }}</p>
          <ul v-if="portfolio.links.length" class="links">
            <li v-for="link in portfolio.links" :key="link.url">
              <a :href="link.url" target="_New">{{ link.label }}</a>
            </li>
          </ul>
        </div>
      </div>
    </header>

    <div id="projects" class="wrap filter" role="group" aria-labelledby="filter-title" tabindex="-1">
      <div class="filter-head">
        <h2 id="filter-title">Filter projects by technology</h2>
        <p role="status">{{ status }}</p>
      </div>
      <div class="options">
        <button type="button" :aria-pressed="!selected" @click="selected = null">All</button>
        <button
          v-for="tech in technologies"
          :key="tech.name"
          type="button"
          :aria-pressed="selected === tech.name"
          @click="toggle(tech.name)"
        >
          {{ tech.name }} <span class="count">{{ tech.count }}</span>
        </button>
      </div>
    </div>

    <section v-if="featured.length" class="wrap featured" aria-labelledby="featured-title">
      <h2 id="featured-title">Projects with a demo</h2>
      <ul>
        <li v-for="project in featured" :key="project.id">
          <span class="logo"><img :src="ROOT + project.logo" alt="" width="180" height="180" /></span>
          <div class="body">
            <h3>{{ project.name }}</h3>
            <p>{{ project.client }}</p>
            <p>{{ project.technology.join(', ') }}</p>
            <a class="demo" :href="project.link" target="_blank" rel="noopener">
              {{ linkLabel(project.link) }}
              <span class="sr-only">: {{ project.name }} (opens in a new tab)</span>
            </a>
          </div>
        </li>
      </ul>
    </section>
  </div>

  <main>
    <section v-if="others.length" class="wrap work" aria-labelledby="work-title">
      <h2 id="work-title">Client work</h2>
      <TransitionGroup tag="ul" name="row">
        <li v-for="project in others" :key="project.id">
          <span class="logo"><img :src="ROOT + project.logo" alt="" width="112" height="112" loading="lazy" /></span>
          <div class="what">
            <h3>{{ project.name }}</h3>
            <p>{{ project.client }}</p>
          </div>
          <p class="stack">
            <span v-for="tech in project.technology" :key="tech" :class="{ hit: tech === selected }">{{ tech }}</span>
          </p>
        </li>
      </TransitionGroup>
    </section>
  </main>

  <!-- 
  <footer>
    <div class="wrap">
      <p>{{ portfolio.name }} is part of the team at {{ company.name }}.</p>
      <a :href="`${ROOT}#contact`">Contact {{ company.name }}</a>
    </div>
  </footer>
  -->

</template>
