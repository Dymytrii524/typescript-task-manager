
type Task = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
};

let tasks: Task[] = [];

let taskIdCounter = 1;

const addTask = (title: string, description: string): void => {
  const newTask: Task = {
    id: taskIdCounter++,
    title,
    description,
    completed: false
  };
  tasks.push(newTask);
  console.log(` Задача "${title}" добавлена с ID: ${newTask.id}`);
};

const removeTask = (id: number): void => {
  const taskIndex = tasks.findIndex(task => task.id === id);
  
  if (taskIndex !== -1) {
    const removedTask = tasks.splice(taskIndex, 1)[0];
    console.log(` Задача "${removedTask.title}" удалена`);
  } else {
    console.log(` Задача с ID ${id} не найдена`);
  }
};

const markTaskAsCompleted = (id: number): void => {
  const task = tasks.find(task => task.id === id);
  
  if (task) {
    if (!task.completed) {
      task.completed = true;
      console.log(` Задача "${task.title}" отмечена как выполненная`);
    } else {
      console.log(`ℹ Задача "${task.title}" уже выполнена`);
    }
  } else {
    console.log(` Задача с ID ${id} не найдена`);
  }
};

const listTasks = (): void => {
  console.log("\n Все задачи:");
  console.log("=".repeat(60));
  
  if (tasks.length === 0) {
    console.log("Список задач пуст");
    return;
  }
  
  tasks.forEach(task => {
    const status = task.completed ? " Выполнена" : " В процессе";
    console.log(`ID: ${task.id} | ${status}`);
    console.log(`Название: ${task.title}`);
    console.log(`Описание: ${task.description}`);
    console.log("-".repeat(60));
  });
};

const listCompletedTasks = (): void => {
  console.log("\n Выполненные задачи:");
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
const listPendingTasks = (): void => {
  console.log("\n Невыполненные задачи:");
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

// ТЕСТИРОВАНИЕ ПРИЛОЖЕНИЯ


console.log(" Начало тестирования приложения управления задачами\n");

console.log(" Шаг 1: Добавление задач");
addTask("Изучить TypeScript", "Пройти курс по основам TypeScript");
addTask("Написать код", "Реализовать приложение для управления задачами");
addTask("Протестировать приложение", "Проверить все функции на корректность");
addTask("Подготовить отчет", "Написать документацию по проекту");
addTask("Сделать презентацию", "Подготовить слайды для защиты");

listTasks();
console.log("\nШаг 2: Отметка задач как выполненных");
markTaskAsCompleted(1);
markTaskAsCompleted(2);
markTaskAsCompleted(5);

console.log("\nШаг 3: Удаление задачи");
removeTask(3);

listTasks();

listCompletedTasks();

listPendingTasks();

console.log("\n Шаг 4: Проверка обработки ошибок");
removeTask(999); 
markTaskAsCompleted(999); 
console.log("\n Тестирование завершено!");