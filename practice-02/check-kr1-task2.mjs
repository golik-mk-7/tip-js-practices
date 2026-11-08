"use strict";

import { demoTasks } from "./src/data.js";
import { getPendingTasks } from "./src/task-service.js";

console.log("demoTasks →", getPendingTasks(demoTasks).map((t) => t.id));
console.log("[]       →", getPendingTasks([]).map((t) => t.id));