<script setup lang="ts">
const { user, loggedIn, fetch } = useUserSession()
await fetch()
</script>

<template>
  <section class="p-8 mx-auto">
    <div class="flex justify-center gap-8" v-if="loggedIn && user?.role === 'teacher'">
      <BigButton href="/teacher-upload" text="Выложить материал" />
      <BigButton href="/" text="Проверка работ" />
    </div>
    <div v-else class="flex justify-center gap-8">
      <BigButton href="/" text="Задания" />
      <BigButton href="subjects" text="Предметы" />
    </div>
  </section>
</template>
