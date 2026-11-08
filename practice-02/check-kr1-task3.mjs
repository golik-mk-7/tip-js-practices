"use strict";

import { demoTasks } from "./src/data.js";
import { setTaskCompleted } from "./src/task-service.js";

console.log(" Успех: setTaskCompleted(demoTasks, 4, true) ");
const r1 = setTaskCompleted(demoTasks, 4, true);
console.log("ok:", r1.ok);
console.log("Новая id=4 completed:", r1.tasks.find((t) => t.id === 4).completed);
console.log("Исходная id=4 completed:", demoTasks.find((t) => t.id === 4).completed);

console.log("\n Отказ: setTaskCompleted(demoTasks, 777, true) ");
const r2 = setTaskCompleted(demoTasks, 777, true);
console.log("ok:", r2.ok);
console.log("error:", r2.error);
console.log("demoTasks не изменился:", demoTasks.map((t) => t.id).join(", "));