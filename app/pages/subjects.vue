<script setup lang="ts">
import { onMounted, ref } from "vue";
const { user, loggedIn, fetch } = useUserSession()
await fetch()

const subjects = ref<string[]>([])

onMounted(async () => {
  console.log("onMounted: loggedIn =", loggedIn.value, "user =", user.value)
  if (loggedIn.value && user.value?.role === "student" && user.value?.group) {
    console.log("Запрос к API для группы:", user.value.group)
    subjects.value = await $fetch("/api/group-subjects", {
      params: { group: user.value.group }
    })
    console.log("Полученные предметы:", subjects.value)
  }
})
</script>

<template>
  <section class="p-8 mx-auto min-h-screen">
    <div class="flex gap-8 items-start">
      <ReturnButton></ReturnButton>
      <div class="flex flex-col gap-4 w-full">
        <!-- Заголовок блока -->
        <div
          class="bg-cyan-600 text-2xl p-5 rounded-3xl flex justify-between items-center text-white shadow-md"
        >
          <button
            class="hover:bg-white/20 rounded-full p-2 transition-all duration-200"
          >
            <img src="/svg/arrow.svg" class="h-6 -rotate-90" />
          </button>
          <h3 class="font-semibold">Осень 2025-2026</h3>
          <button
            class="hover:bg-white/20 rounded-full p-2 transition-all duration-200"
          >
            <img src="/svg/arrow.svg" class="rotate-90 h-6" />
          </button>
        </div>

        <!-- Курсы для студента -->
        <div v-if="loggedIn && user?.role === 'student'" class="flex flex-col gap-2">
          <div
            v-for="subject in subjects"
            :key="subject"
            class="text-black py-4 px-5 border-2 rounded-2xl border-cyan-400 text-2xl font-bold shadow-sm hover:shadow-md transition cursor-pointer"
            @click="navigateTo(`/assignments?subject=${encodeURIComponent(subject)}`)"
          >
            {{ subject }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
