<template>
  <section class="p-8 max-w-5xl mx-auto min-h-screen flex flex-col gap-12">
    <!-- Заголовок -->
    <div class="text-center">
      <h1 class="text-4xl font-bold text-gray-800 mb-4">Добро пожаловать на Study App!</h1>
      <p class="text-lg text-gray-600">
        Этот сервис предназначен для студентов и преподавателей, чтобы удобно управлять курсами, заданиями и материалами.
      </p>
    </div>

    <!-- Основной блок -->
    <div class="flex flex-col md:flex-row gap-8">
      <div class="flex-1 bg-cyan-50 border-2 border-cyan-400 rounded-2xl p-6 shadow-md hover:shadow-lg transition">
        <h2 class="text-2xl font-semibold text-gray-800 mb-3">Для студентов</h2>
        <p class="text-gray-600">
          Просматривайте свои курсы, выполняйте задания и отслеживайте прогресс. Все материалы доступны онлайн в любое время.
        </p>
      </div>

      <div class="flex-1 bg-cyan-50 border-2 border-cyan-400 rounded-2xl p-6 shadow-md hover:shadow-lg transition">
        <h2 class="text-2xl font-semibold text-gray-800 mb-3">Для преподавателей</h2>
        <p class="text-gray-600">
          Загружайте лекции и практические задания, проверяйте работы студентов и управляйте расписанием. Всё в одном месте.
        </p>
      </div>
    </div>

    <!-- Кнопка перехода -->
    <div class="text-center">
      <a
        href="/login"
        class="bg-cyan-600 text-white text-lg font-semibold px-6 py-3 rounded-xl shadow-md hover:bg-cyan-700 transition"
      >
        Начать
      </a>
    </div>
  </section>
</template>
