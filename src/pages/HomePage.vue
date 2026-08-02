<template>
  <DefaultLayout>
    <div class="studio">
      <TabGroup as="div" :selectedIndex="selectedIndex" @change="selectedIndex = $event">
        <TabList class="tab-list">
          <Tab class="tab" :disabled="false"> Input </Tab>

          <Tab class="tab" :disabled="!prompt"> Prompt </Tab>

          <Tab class="tab" :disabled="!image"> Image </Tab>
        </TabList>

        <TabPanels class="panels">
          <TabPanel>
            <div class="panel">
              <h2>Step 1 — Input</h2>

              <input v-model="form.theme" placeholder="Theme" />
              <input v-model="form.subject" placeholder="Subject" />
              <input v-model="form.style" placeholder="Style" />

              <button @click="generatePrompt">Generate Prompt</button>
            </div>
          </TabPanel>

          <TabPanel>
            <div class="panel">
              <h2>Step 2 — Prompt</h2>

              <pre class="box">{{ prompt }}</pre>

              <button @click="generateImage">Generate Image</button>

              <button @click="copyPrompt">Copy</button>
            </div>
          </TabPanel>

          <TabPanel>
            <div class="panel">
              <h2>Step 3 — Image</h2>

              <div v-if="loading">Generating image...</div>

              <img v-if="image" :src="image" />

              <button v-if="image" @click="downloadImage">Download</button>
            </div>
          </TabPanel>
        </TabPanels>
      </TabGroup>
    </div>
  </DefaultLayout>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { TabGroup, TabList, Tab, TabPanels, TabPanel } from '@headlessui/vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

/* =========================
   STATE
========================= */

const selectedIndex = ref(0)

const form = reactive({
  theme: '',
  subject: '',
  style: 'cinematic',
})

const prompt = ref('')
const image = ref('')
const loading = ref(false)

/* =========================
   STEP 1 → PROMPT
========================= */

function generatePrompt() {
  prompt.value = `A ${form.style} scene of ${form.subject} in ${form.theme}, cinematic lighting, ultra detailed`

  // move to step 2
  selectedIndex.value = 1
}

/* =========================
   STEP 2 → IMAGE (MOCK пока)
========================= */

async function generateImage() {
  loading.value = true

  try {
    // MOCK (потом заменишь на Netlify + API)
    await new Promise((r) => setTimeout(r, 1500))

    image.value = 'https://images.unsplash.com/photo-1520975928316-4d2a2b5f4c8a'

    selectedIndex.value = 2
  } finally {
    loading.value = false
  }
}

/* =========================
   UTILS
========================= */

function copyPrompt() {
  navigator.clipboard.writeText(prompt.value)
}

function downloadImage() {
  const a = document.createElement('a')
  a.href = image.value
  a.download = 'generated-image.jpg'
  a.click()
}
</script>
