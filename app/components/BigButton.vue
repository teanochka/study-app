<template>
  <NuxtLink
    :to="href"
    class="bg-cyan-600 hover:bg-cyan-700 transition-all duration-200 shadow-md rounded-2xl px-6 py-5 text-2xl text-white font-bold"
  >
    {{ text }}
  </NuxtLink>
</template>

<script lang="ts">
export default {
  props: {
    href: {
      type: String,
      required: true
    },
    text: {
      type: String,
      required: true
    }
  }
}
</script>
