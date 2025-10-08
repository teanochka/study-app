<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ref, onMounted } from 'vue'
const route = useRoute()
const subject = route.query.subject

const assignments = ref([])
const selectedAnswers = ref<{ [key: string]: number }>({})
const showResult = ref<{ [key: string]: boolean }>({})
const score = ref<{ [key: string]: number }>({})

onMounted(async () => {
  assignments.value = await $fetch('/api/assignments-by-subject', {
    params: { subject }
  })
})

// Подсчёт балла
function finishTest(assignment) {
  let correct = 0
  assignment.questions.forEach((question, qIdx) => {
    const selectedIdx = selectedAnswers.value[`${assignment._id}_${qIdx}`]
    if (
      typeof selectedIdx === 'number' &&
      question.options[selectedIdx]?.isCorrect
    ) {
      correct++
    }
  })
  score.value[assignment._id] = Math.round((correct / assignment.questions.length) * assignment.maxScore)
  showResult.value[assignment._id] = true
}
</script>

<template>
  <section class="p-8 max-w-5xl mx-auto min-h-screen">
    <div class="flex gap-8 items-start">
      <ReturnButton />
      <div class="flex flex-col gap-6 w-full">
        <h2 class="text-3xl font-semibold text-gray-800 mb-4">
          Задания по предмету: <span class="text-cyan-600">{{ subject }}</span>
        </h2>
        <div v-if="assignments.length">
          <div
            v-for="assignment in assignments"
            :key="assignment._id"
            class="border-2 border-cyan-400 rounded-2xl shadow-sm p-6 mb-6 bg-white flex flex-col gap-4"
          >
            <div class="flex flex-col justify-between md:flex-row md:gap-8 gap-2">
              <div>
                <span class="font-semibold text-gray-700">Макс. балл:</span>
                <span class="text-cyan-700 font-bold">{{ assignment.maxScore }}</span>
              </div>
              <div>
                <span class="font-semibold text-gray-700">Дедлайн:</span>
                <span class="text-cyan-700 font-bold">{{ new Date(assignment.dueDate).toLocaleDateString() }}</span>
              </div>
            </div>
            <div v-if="assignment.files.length">
              <span class="font-semibold text-gray-700">Файлы:</span>
              <ul class="list-disc ml-6 mt-2">
                <li v-for="file in assignment.files" :key="file">
                  <a :href="file" target="_blank" class="text-cyan-600 hover:underline">{{ file }}</a>
                </li>
              </ul>
            </div>
            <div v-if="assignment.questions.length">
              <span class="font-semibold text-gray-700">Вопросы теста:</span>
              <div class="flex flex-col gap-4 mt-2">
                <div
                  v-for="(question, qIdx) in assignment.questions"
                  :key="qIdx"
                  class="border border-cyan-200 rounded-xl p-4 bg-gray-50"
                >
                  <div class="font-semibold text-lg mb-2 text-gray-800">
                    {{ qIdx + 1 }}. {{ question.text }}
                  </div>
                  <ul class="ml-4">
                    <li
                      v-for="(option, oIdx) in question.options"
                      :key="oIdx"
                      class="mb-1 flex items-center"
                    >
                      <label class="flex items-center cursor-pointer w-full">
                        <input
                          type="radio"
                          :name="`answer_${assignment._id}_${qIdx}`"
                          :value="oIdx"
                          v-model="selectedAnswers[`${assignment._id}_${qIdx}`]"
                          class="mr-3 accent-cyan-600"
                          :disabled="showResult[assignment._id]"
                        />
                        <span class="text-gray-700">{{ option.text }}</span>
                      </label>
                    </li>
                  </ul>
                </div>
              </div>
              <button
                v-if="!showResult[assignment._id]"
                @click="finishTest(assignment)"
                class="w-full py-3 bg-cyan-600 text-white text-lg font-semibold rounded-xl shadow-md hover:bg-cyan-700 transition mt-6"
              >
                Завершить тест
              </button>
              <div v-if="showResult[assignment._id]" class="mt-4 text-xl font-bold text-cyan-700 text-center">
                Ваш результат: {{ score[assignment._id] }} / {{ assignment.maxScore }}
              </div>
            </div>
          </div>
        </div>
        <div v-else class="text-gray-500 text-lg font-semibold text-center">
          Нет заданий по этому предмету.
        </div>
      </div>
    </div>
  </section>
</template>