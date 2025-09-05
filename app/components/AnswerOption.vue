<script setup lang="ts">
const optionState = reactive({
  correct: null as boolean | null,
});

function mark(value: boolean) {
  optionState.correct = value;
}
</script>

<template>
  <div class="flex items-center gap-2">
    <input
      type="text"
      placeholder="Вариант ответа"
      class="flex-1 text-lg border border-gray-300 rounded-lg px-2 py-1 shadow-sm"
    />

    <div class="flex gap-1">
      <button
        type="button"
        :class="[
          'border rounded px-2 py-1 transition',
          optionState.correct === true
            ? 'bg-green-300 border-green-500'
            : 'bg-green-100 border-green-400 hover:bg-green-200',
        ]"
        @click="mark(true)"
      >
        ✓
      </button>
      <button
        type="button"
        :class="[
          'border rounded px-2 py-1 transition',
          optionState.correct === false
            ? 'bg-red-300 border-red-500'
            : 'bg-red-100 border-red-400 hover:bg-red-200',
        ]"
        @click="mark(false)"
      >
        ✗
      </button>
    </div>
  </div>
</template>
