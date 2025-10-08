<script setup lang="ts">
definePageMeta({
  layout: false,
});

const { loggedIn, user, fetch: refreshSession } = useUserSession();
const registrationData = reactive({
  full_name: "",
  username: "",
  password: "",
  role: "student", // по умолчанию
  group: "",
});

async function register() {
  try {
    await $fetch("/api/registration", {
      method: "POST",
      body: registrationData,
    });

    await refreshSession();
    await navigateTo("/");
  } catch (error: any) {
    alert(error?.message || "Ошибка регистрации");
  }
}
</script>

<template>
  <section class="p-8 max-w-5xl mx-auto min-h-screen">
    <div class="flex gap-8 items-start">
      <ReturnButton />
      <form class="flex flex-col gap-6 w-full" @submit.prevent="register">
        <h2 class="text-3xl font-semibold text-gray-800">Регистрация</h2>

        <!-- ФИО -->
        <div>
          <label class="block mb-2 text-lg font-medium text-gray-700"
            >ФИО</label
          >
          <input
            type="text"
            placeholder="Иванов Иван Иванович"
            v-model="registrationData.full_name"
            required
            class="w-full text-lg border-2 border-cyan-400 rounded-xl px-3 py-2 shadow-sm focus:ring-2 text-gray-700 focus:ring-cyan-500"
          />
        </div>

        <!-- Логин -->
        <div>
          <label class="block mb-2 text-lg font-medium text-gray-700"
            >Логин</label
          >
          <input
            type="text"
            placeholder="ivanov123"
            v-model="registrationData.username"
            required
            class="w-full text-lg border-2 border-cyan-400 rounded-xl px-3 py-2 shadow-sm focus:ring-2 text-gray-700 focus:ring-cyan-500"
          />
        </div>

        <!-- Пароль -->
        <div>
          <label class="block mb-2 text-lg font-medium text-gray-700"
            >Пароль</label
          >
          <input
            type="password"
            placeholder="Введите пароль"
            v-model="registrationData.password"
            required
            class="w-full text-lg border-2 border-cyan-400 rounded-xl px-3 py-2 shadow-sm focus:ring-2 text-gray-700 focus:ring-cyan-500"
          />
        </div>

        <!-- Роль -->
        <div>
          <label class="block mb-2 text-lg font-medium text-gray-700"
            >Роль</label
          >
          <select
            required
            v-model="registrationData.role"
            class="w-full text-lg border-2 border-cyan-400 rounded-xl px-3 py-2 shadow-sm focus:ring-2 focus:ring-cyan-500 text-gray-700"
          >
            <option value="student">Студент</option>
            <option value="teacher">Преподаватель</option>
          </select>
        </div>

        <!-- Номер группы (только для студента) -->
        <div v-if="registrationData.role === 'student'">
          <label class="block mb-2 text-lg font-medium text-gray-700"
            >Номер группы</label
          >
          <input
            type="text"
            placeholder="123456"
            v-model="registrationData.group"
            required
            class="w-full text-lg border-2 border-cyan-400 rounded-xl px-3 py-2 shadow-sm focus:ring-2 text-gray-700 focus:ring-cyan-500"
          />
        </div>

        <!-- Кнопка регистрации -->
        <div class="pt-4">
          <button
            type="submit"
            class="w-full py-3 bg-cyan-600 text-white text-lg font-semibold rounded-xl shadow-md hover:bg-cyan-700 transition"
          >
            Зарегистрироваться
          </button>
        </div>

        <p class="text-gray-500 text-lg font-semibold text-center">
          Уже есть аккаунт?
          <a href="/login" class="text-cyan-500 hover:underline">Войти</a>
        </p>
      </form>
    </div>
  </section>
</template>
