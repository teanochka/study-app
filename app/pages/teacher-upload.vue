<script setup lang="ts">
definePageMeta({ middleware: "teacher" });

// список вопросов
const questions = reactive<
  { text: string; options: { id: number; text: string; correct: boolean }[] }[]
>([]);

function addQuestion() {
  questions.push({
    text: "",
    options: [
      { id: Date.now(), text: "", correct: false },
      { id: Date.now() + 1, text: "", correct: false },
    ],
  });
}

function addOption(qIndex: number) {
  questions[qIndex].options.push({ id: Date.now(), text: "", correct: false });
}

async function submitAssignment() {
  const type = (document.getElementById("type") as HTMLSelectElement).value;
  const subject = (document.getElementById("subject") as HTMLSelectElement)
    .value;
  const fileInput = document.getElementById(
    "fileInput"
  ) as HTMLInputElement | null;
  const maxScore = (document.getElementById("maxScore") as HTMLInputElement)
    .value;
  const groups = (document.getElementById("groups") as HTMLInputElement).value;
  const dueDate = (document.getElementById("dueDate") as HTMLInputElement)
    .value;

  if (!type || !subject || !maxScore || !groups || !dueDate) {
    alert("Пожалуйста, заполните все обязательные поля!");
    return;
  }
  if (!fileInput?.files?.length && !questions.length) {
    alert("Задание должно содержать тест или материал");
    return;
  }
  const formData = new FormData();

  if (fileInput.files) {
    Array.from(fileInput.files).forEach((file) =>
      formData.append("files", file)
    );
  }

  formData.append("type", type);
  formData.append("subject", subject);
  formData.append("maxScore", maxScore);
  formData.append("groups", groups);
  formData.append("dueDate", dueDate);

  if (questions.length > 0) {
    formData.append("questions", JSON.stringify(questions));
  }

  const response = await fetch("/api/teacher-upload", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();
  console.log(data);
}
</script>

<template>
  <section class="p-8 max-w-5xl mx-auto min-h-screen">
    <div class="flex gap-8 items-start">
      <ReturnButton />

      <form
        class="flex flex-col gap-6 w-full"
        @submit.prevent="submitAssignment"
      >
        <!-- Тип материала -->
        <h2 class="text-3xl font-semibold text-gray-800">
          Выберите тип материала
        </h2>
        <select
          name="type"
          id="type"
          class="text-lg border-2 border-cyan-400 rounded-xl px-3 py-2 shadow-sm focus:ring-2 focus:ring-cyan-500 text-gray-500"
        >
          <option value="lection">Лекция</option>
          <option value="laboratory">Лабораторная работа</option>
          <option value="practice">Практическая</option>
        </select>
        <!-- Выбор предмета -->
        <h2 class="text-3xl font-semibold text-gray-800 mt-4">
          Выберите предмет
        </h2>
        <select
          name="subject"
          id="subject"
          class="text-lg border-2 border-cyan-400 rounded-xl px-3 py-2 shadow-sm focus:ring-2 focus:ring-cyan-500 text-gray-500"
        >
          <option>Математика</option>
          <option>Физика</option>
          <option>Информатика</option>
        </select>

        <!-- Прикрепление файла -->
        <h2 class="text-3xl font-semibold text-gray-800 mt-4">
          Прикрепите файл
        </h2>
        <input
          type="file"
          id="fileInput"
          multiple
          class="text-lg border-2 border-cyan-400 rounded-xl px-3 py-2 shadow-sm focus:ring-2 text-gray-300 focus:ring-cyan-500"
        />

        <!-- Вопросы -->
        <h2 class="text-3xl font-semibold text-gray-800 mt-4">
          Добавьте вопросы
        </h2>

        <div
          v-for="(q, qIndex) in questions"
          :key="qIndex"
          class="flex flex-col gap-4 text-gray-500 border border-gray-200 rounded-xl p-4"
        >
          <!-- Текст вопроса -->
          <input
            v-model="q.text"
            type="text"
            :placeholder="`${qIndex + 1}. Текст вопроса`"
            required
            class="w-full text-xl border border-gray-300 rounded-xl px-3 py-2 shadow-sm focus:ring-2 focus:ring-cyan-500"
          />

          <!-- Варианты ответа -->
          <div
            class="flex items-center gap-2"
            v-for="(opt, oIndex) in q.options"
            :key="opt.id"
          >
            <input
              v-model="opt.text"
              type="text"
              placeholder="Вариант ответа"
              required
              class="flex-1 text-lg border border-gray-300 rounded-lg px-2 py-1 shadow-sm"
            />

            <!-- Кнопки ✓ ✗ -->
            <div class="flex gap-1">
              <button
                type="button"
                :class="[
                  'border rounded px-2 py-1 transition',
                  opt.correct === true
                    ? 'bg-green-300 border-green-500'
                    : 'bg-green-100 border-green-400 hover:bg-green-200',
                ]"
                @click="opt.correct = true"
              >
                ✓
              </button>
              <button
                type="button"
                :class="[
                  'border rounded px-2 py-1 transition',
                  opt.correct === false
                    ? 'bg-red-300 border-red-500'
                    : 'bg-red-100 border-red-400 hover:bg-red-200',
                ]"
                @click="opt.correct = false"
              >
                ✗
              </button>
            </div>
          </div>

          <!-- Добавить вариант -->
          <button
            type="button"
            class="bg-gray-100 border border-gray-300 text-gray-700 rounded-xl text-lg px-3 py-1 hover:bg-gray-200 transition w-fit"
            @click="addOption(qIndex)"
          >
            + Добавить вариант
          </button>
        </div>

        <!-- Добавить вопрос -->
        <button
          type="button"
          class="bg-cyan-100 border border-cyan-400 text-cyan-700 font-semibold rounded-xl text-lg px-4 py-2 hover:bg-cyan-200 transition w-fit self-center"
          @click="addQuestion"
        >
          + Добавить вопрос
        </button>

        <!-- Остальные поля -->
        <h2 class="text-3xl font-semibold text-gray-800 mt-4">
          Максимальный балл
        </h2>
        <input
          type="text"
          placeholder="10"
          id="maxScore"
          class="text-lg border-2 border-cyan-400 rounded-xl px-3 py-2 shadow-sm focus:ring-2 text-gray-500 focus:ring-cyan-500"
        />

        <h2 class="text-3xl font-semibold text-gray-800 mt-4">
          Группы (через запятую)
        </h2>
        <input
          type="text"
          id="groups"
          placeholder="221121"
          class="text-lg border-2 border-cyan-400 rounded-xl text-gray-500 px-3 py-2 shadow-sm focus:ring-2 focus:ring-cyan-500"
        />

        <h2 class="text-3xl font-semibold text-gray-800 mt-4">Сдать до</h2>
        <input
          type="date"
          id="dueDate"
          class="text-lg text-gray-500 border-2 border-cyan-400 rounded-xl px-3 py-2 shadow-sm focus:ring-2 focus:ring-cyan-500"
        />
        <button
          type="submit"
          class="w-full py-3 bg-cyan-600 text-white text-lg font-semibold rounded-xl shadow-md hover:bg-cyan-700 transition"
        >
          Загрузить
        </button>
      </form>
    </div>
  </section>
</template>
