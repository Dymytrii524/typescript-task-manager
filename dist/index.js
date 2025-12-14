"use strict";
// Массив для хранения задач
let tasks = [];
// Счетчик для генерации уникальных ID
let taskIdCounter = 1;
// Функция для добавления новой задачи
const addTask = (title, description) => {
    const newTask = {
        id: taskIdCounter++,
        title,
        description,
        completed: false
    };
    tasks.push(newTask);
    console.log(`✅ Задача "${title}" добавлена с ID: ${newTask.id}`);
};
// Функция для удаления задачи по ID
const removeTask = (id) => {
    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex !== -1) {
        const removedTask = tasks.splice(taskIndex, 1)[0];
        console.log(`🗑️ Задача "${removedTask.title}" удалена`);
    }
    else {
        console.log(`❌ Задача с ID ${id} не найдена`);
    }
};
// Функция для пометки задачи как выполненной
const markTaskAsCompleted = (id) => {
    const task = tasks.find(task => task.id === id);
    if (task) {
        if (!task.completed) {
            task.completed = true;
            console.log(`✔️ Задача "${task.title}" отмечена как выполненная`);
        }
        else {
            console.log(`ℹ️ Задача "${task.title}" уже выполнена`);
        }
    }
    else {
        console.log(`❌ Задача с ID ${id} не найдена`);
    }
};
// Функция для вывода всех задач
const listTasks = () => {
    console.log("\n📋 Все задачи:");
    console.log("=".repeat(60));
    if (tasks.length === 0) {
        console.log("Список задач пуст");
        return;
    }
    tasks.forEach(task => {
        const status = task.completed ? "✅ Выполнена" : "⏳ В процессе";
        console.log(`ID: ${task.id} | ${status}`);
        console.log(`Название: ${task.title}`);
        console.log(`Описание: ${task.description}`);
        console.log("-".repeat(60));
    });
};
// Функция для вывода только выполненных задач
const listCompletedTasks = () => {
    console.log("\n✅ Выполненные задачи:");
    console.log("=".repeat(60));
    const completedTasks = tasks.filter(task => task.completed);
    if (completedTasks.length === 0) {
        console.log("Нет выполненных задач");
        return;
    }
    for (let i = 0; i < completedTasks.length; i++) {
        const task = completedTasks[i];
        console.log(`ID: ${task.id} | Название: ${task.title}`);
        console.log(`Описание: ${task.description}`);
        console.log("-".repeat(60));
    }
};
// Функция для вывода только невыполненных задач
const listPendingTasks = () => {
    console.log("\n⏳ Невыполненные задачи:");
    console.log("=".repeat(60));
    const pendingTasks = tasks.filter(task => !task.completed);
    if (pendingTasks.length === 0) {
        console.log("Нет невыполненных задач");
        return;
    }
    for (const task of pendingTasks) {
        console.log(`ID: ${task.id} | Название: ${task.title}`);
        console.log(`Описание: ${task.description}`);
        console.log("-".repeat(60));
    }
};
// ============================================
// ТЕСТИРОВАНИЕ ПРИЛОЖЕНИЯ
// ============================================
console.log("🚀 Начало тестирования приложения управления задачами\n");
// 1. Добавление нескольких задач
console.log("📝 Шаг 1: Добавление задач");
addTask("Изучить TypeScript", "Пройти курс по основам TypeScript");
addTask("Написать код", "Реализовать приложение для управления задачами");
addTask("Протестировать приложение", "Проверить все функции на корректность");
addTask("Подготовить отчет", "Написать документацию по проекту");
addTask("Сделать презентацию", "Подготовить слайды для защиты");
// 2. Вывод всех задач
listTasks();
// 3. Отметка нескольких задач как выполненных
console.log("\n✔️ Шаг 2: Отметка задач как выполненных");
markTaskAsCompleted(1);
markTaskAsCompleted(2);
markTaskAsCompleted(5);
// 4. Удаление одной задачи
console.log("\n🗑️ Шаг 3: Удаление задачи");
removeTask(3);
// 5. Вывод списка всех задач после изменений
listTasks();
// 6. Вывод только выполненных задач
listCompletedTasks();
// 7. Вывод только невыполненных задач
listPendingTasks();
// 8. Проверка обработки ошибок
console.log("\n⚠️ Шаг 4: Проверка обработки ошибок");
removeTask(999); // Попытка удалить несуществующую задачу
markTaskAsCompleted(999); // Попытка отметить несуществующую задачу
console.log("\n✨ Тестирование завершено!");
