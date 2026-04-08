<template>
  <div class="outer">
    <div class="layout">
      <header>
        <span class="header-actions" style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <span style="font-weight: bold; margin-right: 1rem;">Yazs Powered</span>
            <button>btn1</button>
            <button>btn2</button>
            <button>btn3</button>
            <button>btn4</button>
            <span style="margin-left: 1rem;">
              Console Input: <input type="text" />
            </span>
          </div>
          <div>
            <span><button>Login</button></span>
          </div>
        </span>
      </header>

      <main class="container">
        <aside class="file-manager">
          <h2>File System</h2>
          <ul>
            <li 
              v-for="(file, index) in fileManagement" 
              :key="index" 
              @click="previewFile(index)"
              :class="['file-name-li', { selected: fileIdx === index }]"
            >
              > {{ file }}
            </li>
          </ul>
        </aside>

        <article class="article">
          <h2>{{ singleFileTitle }}</h2>
          <div v-if="!isEditing" v-html="leftPassage" style="flex: 1;"></div>
          <div v-else style="flex: 1;">
            <textarea 
              v-model="leftPassage" 
              style="width: 100%; height: 100%; padding: 8px; border: 1px solid var(--hui); border-radius: 4px;"
            ></textarea>
          </div>
          <div class="toolbar">
            <button @click="toggleEdit">{{ isEditing ? 'Cancel' : 'Edit' }}</button>
            <button @click="saveFile">Save</button>
          </div>
        </article>

        <section class="workspace">
          <div class="mode-switch">
            <select v-model="mode">
              <option value="JS">JS</option>
              <option value="HTML">HTML</option>
            </select>
          </div>
          <textarea class="code-editor" v-model="editorContent" placeholder="Type your code..."></textarea>
          <div class="preview" v-if="mode === 'HTML'">
            <div v-if="renderedHtml" v-html="renderedHtml"></div>
            <p v-else class="preview-placeholder">Enter HTML content to preview~</p>
          </div>
        </section>
      </main>

      <footer>© 2025 Yazs Lab. All Rights Reserved.</footer>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const fileManagement = ref(['file1.js', 'index.html', 'style.css'])
const fileIdx = ref(0)
const isEditing = ref(false)
const leftPassage = ref('<p>Select a file to preview or edit.</p>')
const mode = ref('HTML')
const editorContent = ref('')

const singleFileTitle = computed(() => fileManagement.value[fileIdx.value] || 'File Details')
const renderedHtml = computed(() => editorContent.value)

function previewFile(index) {
  fileIdx.value = index
  leftPassage.value = `<p>Content of ${fileManagement.value[index]}</p>`
  isEditing.value = false
}

function toggleEdit() {
  isEditing.value = !isEditing.value
}

function saveFile() {
  isEditing.value = false
  console.log('Saved!')
}
</script>

<style>
:root {
  --hui: #ccc;
  --danhui: #f0f0f0;
  --bai: #fff;
}

html, body, #app {
  margin: 0;
  padding: 0;
  height: 100vh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f7f7f7;
}

.outer {
  width: 99vw;
  height: 99vh;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

button {
  padding: 4px 8px;
  border-radius: 4px;
  background: var(--danhui);
  border: 1px solid var(--hui);
  cursor: pointer;
}

.file-name-li {
  padding: 5px;
  cursor: pointer;
}

.file-name-li:hover:not(.selected) {
  background-color: #eee;
}

.file-name-li.selected {
  background-color: #ddd;
}

.article .toolbar {
  display: flex;
  gap: 8px;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  justify-content: flex-end;
  border-top: 1px solid var(--hui);
}

.layout {
  display: grid;
  grid-template-rows: 10vh 1fr 10vh;
  height: 100%;
  width: 100%;
}

.container {
  display: grid;
  grid-template-columns: 200px 1fr 1fr;
  gap: 1rem;
  padding: 1rem;
  overflow: hidden;
}

footer, header {
  width: 100%;
  border: 1px solid var(--hui);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

header .header-actions {
  display: flex;
  width: 100%;
  padding: 0 1rem;
}

header .header-actions button {
  margin: 0 0.5rem;
}

.file-manager {
  border: 1px solid var(--hui);
  padding: 1rem;
}

li {
  list-style: none;
}

textarea {
  border: none;
  outline: none;
  resize: none;
  box-shadow: none;
}

textarea:hover {
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.4);
}

.article {
  border: 1px solid var(--hui);
  padding: 1rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.workspace {
  display: grid;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid var(--hui);
  grid-template-rows: auto 1fr auto;
}

.mode-switch {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.mode-switch select {
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  border: 1px solid var(--hui);
  background-color: var(--bai);
  font-weight: 600;
  cursor: pointer;
}

.mode-switch select:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(86, 156, 214, 0.3);
}

.code-editor, .preview {
  padding: 1rem;
  border-radius: 6px;
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.1);
  width: 100%;
  height: 100%;
}
</style>