<template>
    <section class="p-8 max-w-5xl mx-auto min-h-screen">
        <div class="flex gap-8 items-start">
            <ReturnButton/>

            <div class="flex flex-col gap-6 w-full">
                <h2 class="text-3xl font-semibold text-gray-800">Выберите тип материала</h2>
                <form>
                    <select name="type" id="type"
                        class="text-lg border-2 border-cyan-400 rounded-xl px-3 py-2 shadow-sm focus:ring-2 focus:ring-cyan-500 text-gray-500">
                        <option value="lection">Лекция</option>
                        <option value="laboratory">Лабораторная работа</option>
                        <option value="practice">Практическая</option>
                    </select>
                </form>

                <h2 class="text-3xl font-semibold text-gray-800">Прикрепите файл</h2>
                <input type="file"
                    class="text-lg border-2 border-cyan-400 rounded-xl px-3 py-2 shadow-sm focus:ring-2 text-gray-300 focus:ring-cyan-500"
                    placeholder="Выбрать файл" />

                <h2 class="text-3xl font-semibold text-gray-800">Добавьте вопросы</h2>
                <div class="flex flex-col gap-4 text-gray-500">
                    <input type="text" placeholder="1. Текст вопроса"
                        class="w-full text-xl border border-gray-300 rounded-xl px-3 py-2 shadow-sm focus:ring-2 focus:ring-cyan-500" />
                    <div class="flex flex-col gap-2 mb-2 pl-4">
                        <input type="text" placeholder="a. Вариант 1"
                            class="text-lg border border-gray-300 rounded-lg px-2 py-1 shadow-sm" />
                        <input type="text" placeholder="b. Вариант 2"
                            class="text-lg border border-gray-300 rounded-lg px-2 py-1 shadow-sm" />
                        <button
                            class="bg-gray-100 border border-gray-300 text-gray-700 rounded-xl text-lg px-3 py-1 hover:bg-gray-200 transition">
                            + Добавить вариант
                        </button>
                    </div>
                    <button
                        class="bg-gray-100 border border-gray-300 text-gray-700 rounded-xl text-lg px-3 py-2 hover:bg-gray-200 transition">
                        + Добавить вопрос
                    </button>
                </div>

                <h2 class="text-3xl font-semibold text-gray-800">Максимальный балл</h2>
                <input type="text" placeholder="10"
                    class="text-lg border-2 border-cyan-400 rounded-xl px-3 py-2 shadow-sm focus:ring-2 text-gray-500 focus:ring-cyan-500" />

                <h2 class="text-3xl font-semibold text-gray-800">Группы (через запятую)</h2>
                <input type="text" placeholder="221121"
                    class="text-lg border-2 border-cyan-400 rounded-xl text-gray-500 px-3 py-2 shadow-sm focus:ring-2 focus:ring-cyan-500" />

                <h2 class="text-3xl font-semibold text-gray-800">Сдать до</h2>
                <input type="date"
                    class="text-lg text-gray-500 border-2 border-cyan-400 rounded-xl px-3 py-2 shadow-sm focus:ring-2 focus:ring-cyan-500" />
            </div>
        </div>
    </section>
</template>
