<script setup lang="ts">
defineProps<{ name: string }>()
</script>

<template>
  <svg
    v-if="name === 'farm'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M12 21V9" />
    <path d="M12 13c-2.4 0-4.2-1.5-4.6-3.8 2.5-.2 4.3 1.1 4.6 3.8Z" />
    <path d="M12 11c2.4 0 4.2-1.5 4.6-3.8-2.5-.2-4.3 1.1-4.6 3.8Z" />
    <path d="M12 8c-1.9 0-3.4-1.1-3.8-3 2-.2 3.5.8 3.8 3Z" />
    <path d="M12 6.5C13.7 6.5 15 5.5 15.4 4c-1.8-.2-3.1.7-3.4 2.5Z" />
    <path d="M4 21h16" />
  </svg>
  <svg
    v-else-if="name === 'fishing'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M3.5 12c2.6-3.6 6.2-5 9.8-5 2.8 0 5.2 1.1 7.2 3.2-2 2.6-4.5 4.2-7.4 4.8-3.3.7-6.5-.4-9.6-3Z" />
    <path d="M17.5 11.2 21 8.2v7.6l-3.4-3" />
    <circle cx="8.3" cy="11.2" r=".8" fill="currentColor" stroke="none" />
    <path d="M5.5 6.8c1.4-1.4 3.2-2 5.2-1.8" />
  </svg>
  <svg
    v-else-if="name === 'cooking'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M4 11.5h16c0 4.4-3.1 7.5-8 7.5s-8-3.1-8-7.5Z" />
    <path d="M9 21h6" />
    <path d="M9 8.5c0-1.4 1.3-1.7 1.3-3" />
    <path d="M13.2 8.5c0-1.4 1.3-1.7 1.3-3" />
    <path d="M6.8 8.5c0-1 .9-1.3.9-2.2" />
  </svg>
  <svg
    v-else-if="name === 'brewing'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M8 3h8" />
    <path d="M10 3v4.2L6.4 14a4.4 4.4 0 0 0 3.9 6.5h3.4a4.4 4.4 0 0 0 3.9-6.5L14 7.2V3" />
    <path d="M7.2 14.5h9.6" />
    <circle cx="10.5" cy="17" r=".7" fill="currentColor" stroke="none" />
    <circle cx="13.4" cy="16.4" r=".6" fill="currentColor" stroke="none" />
  </svg>
  <svg
    v-else-if="name === 'workshop'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M4 20 13 11" />
    <path d="m11.5 6.5 6 6-2.2 2.2-6-6 2.2-2.2Z" />
    <path d="m14.5 3.8 2.2-1 4.5 4.5-1 2.2-2.2-2.2-2.2-1" />
    <path d="M3.5 20.5h7" />
    <path d="M17 15.5 20.5 19" />
  </svg>
  <svg
    v-else
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="8.5" />
    <path d="M8 12h8M12 8v8" />
  </svg>
</template>
